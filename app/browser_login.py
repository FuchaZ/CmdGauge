"""浏览器授权登录 (复用系统浏览器已有登录态) + 官方 CLI 凭证复用.

浏览器授权是官方 CLI 的登录流程 (与 magpie 插件实现一致):
  1. 本地 127.0.0.1 随机端口起回调服务器
  2. 系统默认浏览器打开 commandcode.ai/studio/auth/cli?callback=...&state=...&mode=redirect
     (用户通常已在该浏览器登录过 commandcode.ai —— 这正是"复用已有登录态")
  3. 用户批准后, 官网把 API Key POST 到本地回调 (form 或 JSON)
  4. 校验 state -> 校验 Key (/alpha/whoami) -> 入库为 apikey 账号
产出是 API Key (apikey 模式): 额度 + 账单周期汇总可用, 请求级明细是 /alpha/* 不提供的
(上游限制), 需要完整明细请用内置 WebView 登录 (cookie 模式)。

CLI 复用: 只读 ~/.commandcode/auth.json (官方 CLI 的登录凭证), 不修改。
"""
from __future__ import annotations

import json
import secrets
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, urlparse

STUDIO_AUTH_URL = "https://commandcode.ai/studio/auth/cli"
_ALLOWED_ORIGINS = ("https://commandcode.ai", "https://staging.commandcode.ai")
_CALLBACK_TTL_AFTER_DONE = 10.0   # 收到 key 后服务器多留 10s 给浏览器取成功页
_DEFAULT_TIMEOUT = 600.0          # 授权等待上限 (与官方 CLI 一致, 10 分钟)
_MAX_BODY = 10_000                # 与插件一致: 回调体上限

LOG_PATH_PREFIX = "browser-auth"


def _mask(value: str) -> str:
    value = (value or "").strip()
    if not value:
        return ""
    return value[:12] + "…" if len(value) > 12 else value


def _complete_page(ok: bool, text: str) -> str:
    """授权完成后浏览器里看到的页面 (与插件风格一致, 自动适配深色)."""
    esc = (lambda s: str(s).replace("&", "&amp;").replace("<", "&lt;")
           .replace(">", "&gt;").replace('"', "&quot;"))
    return (
        '<!doctype html><meta charset="utf-8"><title>CmdGauge</title>'
        "<style>body{font:15px system-ui,sans-serif;display:grid;place-items:center;"
        "min-height:90vh;margin:0;color:#222;background:#fafafa}"
        "@media (prefers-color-scheme:dark){body{color:#eee;background:#161616}}"
        "main{text-align:center;max-width:28rem;padding:1rem}"
        ".d{font-size:2rem}</style>"
        f'<main><div class="d">{chr(0x2713) if ok else chr(0x2715)}</div>'
        f"<h1>{esc('授权成功' if ok else '授权未完成')}</h1><p>{esc(text)}</p>"
        "<p>现在可以关闭这个标签页, 回到 CmdGauge。</p></main>"
    )


class BrowserAuthServer:
    """单次授权流程: 本地回调服务器 + 状态机 (waiting/done/failed/canceled).

    线程模型: 回调请求由 ThreadingHTTPServer 的工作线程处理; wait() 在调用方
    线程阻塞到流程结束。终态只翻转一次, 之后 10s 关闭回调服务器 (给浏览器
    取成功页的时间, 与插件一致)。
    """

    def __init__(self, timeout: float = _DEFAULT_TIMEOUT) -> None:
        self._state = secrets.token_urlsafe(24)
        self._lock = threading.Lock()
        self._event = threading.Event()
        self._status = "waiting"   # waiting | done | failed | canceled
        self._result: dict = {}
        self._error = ""
        self._httpd: ThreadingHTTPServer | None = None
        self._thread: threading.Thread | None = None
        self._timeout = max(30.0, float(timeout))
        self._close_timer: threading.Timer | None = None

    # -- 状态快照 (供 /api/login/browser/status 轮询) -------------------

    @property
    def port(self) -> int:
        """回调服务器端口 (未启动时 0)."""
        return self._httpd.server_address[1] if self._httpd else 0

    def snapshot(self) -> dict:
        with self._lock:
            return {
                "running": self._status == "waiting",
                "status": self._status,
                "error": self._error,
                "result": dict(self._result),
            }

    # -- 生命周期 --------------------------------------------------------

    def start(self) -> str:
        """启动回调服务器, 返回要在系统浏览器打开的授权 URL."""
        self._httpd = ThreadingHTTPServer(("127.0.0.1", 0), self._make_handler())
        self._thread = threading.Thread(
            target=self._httpd.serve_forever, daemon=True, name="cmdgauge-browser-auth")
        self._thread.start()
        port = self._httpd.server_address[1]
        from urllib.parse import quote

        cb = quote(f"http://127.0.0.1:{port}/callback", safe="")
        url = f"{STUDIO_AUTH_URL}?callback={cb}&state={self._state}&mode=redirect"
        timer = threading.Timer(self._timeout, self._timeout_fire)
        timer.daemon = True
        timer.start()
        self._close_timer = timer
        return url

    def wait(self, timeout: float | None = None) -> dict:
        """阻塞等待流程结束 (超时返回当前快照)."""
        self._event.wait(timeout)
        return self.snapshot()

    def cancel(self) -> None:
        """用户取消."""
        self._finish("canceled", "授权已取消")

    def shutdown(self) -> None:
        if self._httpd:
            try:
                self._httpd.shutdown()
                self._httpd.server_close()
            except Exception:  # noqa: BLE001
                pass
            self._httpd = None

    def _timeout_fire(self) -> None:
        self._finish("failed", "授权超时, 请重试")

    def _finish(self, status: str, error: str = "", result: dict | None = None) -> None:
        """终态翻转 (只一次) + 延迟关服务器."""
        with self._lock:
            if self._status != "waiting":
                return
            self._status = status
            self._error = error
            self._result = dict(result or {})
        self._event.set()
        if self._close_timer:
            self._close_timer.cancel()
            self._close_timer = None
        t = threading.Timer(_CALLBACK_TTL_AFTER_DONE, self.shutdown)
        t.daemon = True
        t.start()

    # -- 回调处理器 --------------------------------------------------------

    def _make_handler(self):
        outer = self

        class _Handler(BaseHTTPRequestHandler):
            server_version = "CmdGauge/1.0"
            protocol_version = "HTTP/1.1"

            def log_message(self, fmt, *args):  # noqa: N802
                pass

            def _cors(self) -> None:
                origin = self.headers.get("Origin") or ""
                allow = origin if origin in _ALLOWED_ORIGINS else _ALLOWED_ORIGINS[0]
                self.send_header("Access-Control-Allow-Origin", allow)
                self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
                self.send_header("Access-Control-Allow-Headers", "Content-Type")
                if self.headers.get("Access-Control-Request-Private-Network") == "true":
                    self.send_header("Access-Control-Allow-Private-Network", "true")

            def _respond(self, code: int, content_type: str, data: bytes, cors: bool = True) -> None:
                self.send_response(code)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-store")
                if cors:
                    self._cors()
                self.end_headers()
                self.wfile.write(data)

            def _html(self, code: int, body: str, cors: bool = True) -> None:
                self._respond(code, "text/html; charset=utf-8", body.encode("utf-8"), cors)

            def _json(self, code: int, payload: dict, cors: bool = True) -> None:
                self._respond(code, "application/json; charset=utf-8",
                              json.dumps(payload, ensure_ascii=False).encode("utf-8"), cors)

            def do_OPTIONS(self):  # noqa: N802
                self.send_response(204)
                self.send_header("Content-Length", "0")
                self._cors()
                self.end_headers()

            def do_GET(self):  # noqa: N802  /callback/complete 与 /cancel
                path = urlparse(self.path).path
                if path == "/callback/complete":
                    snap = outer.snapshot()
                    if snap["status"] == "done":
                        body = _complete_page(True, f"{snap['result'].get('display_name') or '你的账号'} 已登录")
                    else:
                        body = _complete_page(False, snap["error"] or "授权未完成, 请回到应用重试")
                    self._html(200, body)
                    return
                if path == "/cancel":
                    outer._finish("canceled", "授权已取消")
                    self.send_response(204)
                    self.send_header("Content-Length", "0")
                    self._cors()
                    self.end_headers()
                    return
                self.send_response(404)
                self.end_headers()

            def do_POST(self):  # noqa: N802  官网回发 key 的 /callback
                path = urlparse(self.path).path
                if path != "/callback":
                    self.send_response(404)
                    self.end_headers()
                    return
                fields, is_json = self._read_body()
                if fields.get("state") != outer._state:
                    self._html(403, _complete_page(False, "state 不匹配: 这个链接不属于本次授权, 请回应用里重新发起"))
                    return
                if outer.snapshot()["status"] != "waiting":
                    self._html(409, _complete_page(False, "本次授权已结束"))
                    return
                err = (fields.get("error") or "").strip()
                if err:
                    msg = "授权被拒绝" if err == "access_denied" else (fields.get("error_description") or err)
                    outer._finish("failed", msg)
                    self._redirect_back(fields.get("state") or "", is_json, ok=False, msg=msg)
                    return
                api_key = (fields.get("apiKey") or "").strip()
                if not api_key:
                    self._redirect_back(fields.get("state") or "", is_json, ok=False, msg="官网没有回传 key")
                    return
                result = {
                    "api_key": api_key,
                    "user_name": (fields.get("userName") or "").strip(),
                    "user_id": (fields.get("userId") or "").strip(),
                    "key_name": (fields.get("keyName") or "").strip(),
                    "display_name": (fields.get("userName") or fields.get("keyName") or "浏览器授权账号").strip(),
                }
                outer._finish("done", "", result)
                self._redirect_back(fields.get("state") or "", is_json, ok=True, msg="")

            def _redirect_back(self, state: str, is_json: bool, ok: bool, msg: str) -> None:
                """form 提交 -> 303 到成功页; JSON 提交 (旧版 Studio) -> JSON 应答."""
                if is_json:
                    self._json(200 if ok else 400, {"success": ok, "error": msg})
                else:
                    self.send_response(303)
                    self.send_header("Location", f"/callback/complete?state={quote_param(state)}")
                    self.send_header("Content-Length", "0")
                    self.send_header("Cache-Control", "no-store")
                    self._cors()
                    self.end_headers()

            def _read_body(self) -> tuple[dict, bool]:
                """读取并解析回调体, 返回 (fields, is_json)."""
                length = int(self.headers.get("Content-Length") or 0)
                if length <= 0 or length > _MAX_BODY:
                    return {}, False
                raw = self.rfile.read(length).decode("utf-8", errors="replace")
                if (self.headers.get("Content-Type") or "").lower().startswith("application/json"):
                    try:
                        data = json.loads(raw) if raw.strip() else {}
                    except ValueError:
                        return {}, True
                    return (data if isinstance(data, dict) else {}), True
                return dict(parse_qsl(raw, keep_blank_values=True)), False

        return _Handler


def quote_param(value: str) -> str:
    from urllib.parse import quote

    return quote(value, safe="")


def read_cli_auth() -> dict:
    """只读官方 CLI 的登录凭证 ~/.commandcode/auth.json.

    返回 {ok, api_key, user_name, user_id, key_name, error}。
    """
    path = Path.home() / ".commandcode" / "auth.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {"ok": False, "error": "未找到官方 CLI 凭证: 请先运行 commandcode login"}
    except (OSError, ValueError) as exc:
        return {"ok": False, "error": f"读取 {path} 失败: {exc}"}
    key = str((data or {}).get("apiKey") or "").strip()
    if not key:
        return {"ok": False, "error": "官方 CLI 凭证里没有 apiKey"}
    return {
        "ok": True,
        "api_key": key,
        "user_name": str((data or {}).get("userName") or ""),
        "user_id": str((data or {}).get("userId") or ""),
        "key_name": str((data or {}).get("keyName") or ""),
        "error": "",
    }
