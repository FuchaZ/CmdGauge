"""browser_login 测试: 回调服务器协议 (state/回调/取消/完成页) + CLI 凭证读取."""
from __future__ import annotations

import json
import urllib.error
import urllib.request
from pathlib import Path

import pytest

from app import browser_login as bl


def _post(port, path, body: bytes, content_type="application/x-www-form-urlencoded", origin=None):
    url = f"http://127.0.0.1:{port}{path}"
    req = urllib.request.Request(url, data=body, method="POST",
                                 headers={"Content-Type": content_type,
                                          **({"Origin": origin} if origin else {})})
    opener = urllib.request.build_opener(NoRedirect)
    try:
        with opener.open(req, timeout=10) as resp:
            return resp.status, dict(resp.headers), resp.read().decode()
    except urllib.error.HTTPError as exc:
        return exc.code, dict(exc.headers), exc.read().decode()


class NoRedirect(urllib.request.HTTPRedirectHandler):
    """回调返回 303: 测试里不要跟随重定向."""

    def redirect_request(self, *a, **k):  # noqa: ARG002
        return None


def _get(port, path):
    with urllib.request.urlopen(f"http://127.0.0.1:{port}{path}", timeout=10) as resp:
        return resp.status, resp.read().decode(), dict(resp.headers)


@pytest.fixture()
def auth_server(monkeypatch):
    """每用例一个已启动的授权服务器 (webbrowser.open 打桩, 不真开浏览器)."""
    monkeypatch.setattr("webbrowser.open", lambda *a, **k: True)
    auth = bl.BrowserAuthServer(timeout=600)
    url = auth.start()
    yield auth, url
    auth.shutdown()


def test_authorize_url_shape(auth_server):
    auth, url = auth_server
    assert "commandcode.ai/studio/auth/cli" in url
    assert "state=" in url and "callback=http%3A%2F%2F127.0.0.1" in url and "mode=redirect" in url
    snap = auth.snapshot()
    assert snap["running"] is True and snap["status"] == "waiting"


def test_callback_form_success(auth_server):
    """form 提交: 303 到完成页; 状态机 waiting -> done, 结果带 key/身份字段."""
    auth, url = auth_server
    port = auth.port
    state = url.split("state=")[1].split("&")[0]
    body = f"state={state}&apiKey=sk-browser-1234567890&userName=alice&userId=u9&keyName=my-key".encode()
    st, headers, _ = _post(port, "/callback", body)
    assert st == 303
    assert headers["Location"].startswith("/callback/complete?state=")
    snap = auth.snapshot()
    assert snap["status"] == "done"
    assert snap["result"]["api_key"] == "sk-browser-1234567890"
    assert snap["result"]["user_name"] == "alice"
    assert snap["result"]["key_name"] == "my-key"
    st, page, _ = _get(port, "/callback/complete")
    assert st == 200 and "授权成功" in page and "alice" in page


def test_callback_json_success(auth_server):
    """JSON 提交 (旧版 Studio): 应答 JSON 而非重定向."""
    auth, url = auth_server
    port = auth.port

    state = url.split("state=")[1].split("&")[0]
    payload = json.dumps({"state": state, "apiKey": "sk-json-1", "userName": "bob"}).encode()
    st, headers, body = _post(port, "/callback", payload, content_type="application/json")
    assert st == 200
    out = json.loads(body)
    assert out["success"] is True
    assert auth.snapshot()["status"] == "done"


def test_callback_wrong_state_rejected(auth_server):
    auth, url = auth_server
    port = auth.port
    body = b"state=WRONG&apiKey=sk-x"
    st, _, page = _post(port, "/callback", body)
    assert st == 403
    assert "state 不匹配" in page
    assert auth.snapshot()["status"] == "waiting"   # 不影响本次流程


def test_callback_error_denied(auth_server):
    """官网回传 error: 流程置 failed, form 提交仍 303 到完成页显示原因."""
    auth, url = auth_server
    port = auth.port
    state = url.split("state=")[1].split("&")[0]
    body = f"state={state}&error=access_denied".encode()
    st, _, page = _post(port, "/callback", body)
    assert st == 303
    snap = auth.snapshot()
    assert snap["status"] == "failed"
    assert "拒绝" in snap["error"]
    st, page, _ = _get(port, "/callback/complete")
    assert "授权未完成" in page


def test_callback_missing_key_keeps_waiting(auth_server):
    """没有 apiKey 也没有 error: 不落终态, 完成页显示未完成."""
    auth, url = auth_server
    port = auth.port
    state = url.split("state=")[1].split("&")[0]
    st, _, _ = _post(port, "/callback", f"state={state}".encode())
    assert st == 303
    assert auth.snapshot()["status"] == "waiting"


def test_callback_twice_second_conflict(auth_server):
    """同一流程只接受一次终态: 已 done 后再回调 -> 409."""
    auth, url = auth_server
    port = auth.port
    state = url.split("state=")[1].split("&")[0]
    body = f"state={state}&apiKey=sk-first&userName=alice".encode()
    _post(port, "/callback", body)
    assert auth.snapshot()["status"] == "done"
    st, _, page = _post(port, "/callback", body)
    assert st == 409
    assert "已结束" in page


def test_cancel_endpoint(auth_server):
    auth, url = auth_server
    port = auth.port
    st, _, _ = _get(port, "/cancel")
    assert st == 204
    snap = auth.snapshot()
    assert snap["status"] == "canceled" and snap["running"] is False


def test_cors_preflight_and_origin_echo(auth_server):
    """OPTIONS 预检 204 + CORS 头; Origin 白名单外回退主域名."""
    auth, url = auth_server
    port = auth.port
    req = urllib.request.Request(f"http://127.0.0.1:{port}/callback", method="OPTIONS",
                                 headers={"Origin": "https://staging.commandcode.ai",
                                          "Access-Control-Request-Method": "POST"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        assert resp.status == 204
        assert resp.headers["Access-Control-Allow-Origin"] == "https://staging.commandcode.ai"
        assert "POST" in resp.headers["Access-Control-Allow-Methods"]
    req2 = urllib.request.Request(f"http://127.0.0.1:{port}/callback", method="OPTIONS",
                                  headers={"Origin": "https://evil.example.com",
                                           "Access-Control-Request-Method": "POST"})
    with urllib.request.urlopen(req2, timeout=10) as resp:
        assert resp.headers["Access-Control-Allow-Origin"] == "https://commandcode.ai"


def test_timeout_fire_marks_failed(auth_server):
    """超时路径: 直接触发超时回调 (不真等 10 分钟)."""
    auth, _url = auth_server
    auth._timeout_fire()
    snap = auth.snapshot()
    assert snap["status"] == "failed" and "超时" in snap["error"]


# ---------------------------------------------------------------------------
# CLI 凭证读取
# ---------------------------------------------------------------------------


def test_read_cli_auth_missing(monkeypatch, tmp_path):
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))
    out = bl.read_cli_auth()
    assert out["ok"] is False and "commandcode login" in out["error"]


def test_read_cli_auth_ok(monkeypatch, tmp_path):
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))
    ccdir = tmp_path / ".commandcode"
    ccdir.mkdir()
    (ccdir / "auth.json").write_text(
        json.dumps({"apiKey": "sk-cli-abc", "userName": "carol", "keyName": "laptop"}),
        encoding="utf-8")
    out = bl.read_cli_auth()
    assert out["ok"] is True
    assert out["api_key"] == "sk-cli-abc"
    assert out["user_name"] == "carol"
    assert out["key_name"] == "laptop"


def test_read_cli_auth_no_key(monkeypatch, tmp_path):
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))
    ccdir = tmp_path / ".commandcode"
    ccdir.mkdir()
    (ccdir / "auth.json").write_text("{}", encoding="utf-8")
    out = bl.read_cli_auth()
    assert out["ok"] is False and "apiKey" in out["error"]


def test_read_cli_auth_bad_json(monkeypatch, tmp_path):
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))
    ccdir = tmp_path / ".commandcode"
    ccdir.mkdir()
    (ccdir / "auth.json").write_text("{broken", encoding="utf-8")
    out = bl.read_cli_auth()
    assert out["ok"] is False and "失败" in out["error"]
