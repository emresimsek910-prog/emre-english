"""Verify audio status from the pronunciation buttons with a synthetic engine."""
import json, os, re, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parent.parent
files={p.name:p.read_bytes() for p in root.iterdir() if p.is_file() and p.suffix in (".html",".js",".webmanifest",".png")}
class Fixture(BaseHTTPRequestHandler):
 def do_GET(self):
  path=self.path.split("?",1)[0].removeprefix("/mobile/") or "index.html"
  if path not in files:
   self.send_error(404)
   return
  self.send_response(200)
  mime="text/html; charset=utf-8" if path.endswith(".html") else "text/javascript; charset=utf-8" if path.endswith(".js") else "application/manifest+json" if path.endswith(".webmanifest") else "image/png"
  self.send_header("Content-Type",mime)
  self.end_headers()
  self.wfile.write(files[path])
server=ThreadingHTTPServer(("127.0.0.1",0),Fixture)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/mobile/"
with sync_playwright() as p:
    browser = p.webkit.launch(executable_path=os.getenv("EE_WEBKIT_EXECUTABLE") or None)
    page = browser.new_page(**p.devices["iPhone 13"])
    page.add_init_script("""window.calls=[];
        Object.defineProperty(window,'speechSynthesis',{value:{
            cancel(){calls[calls.length-1]?.onerror({error:'interrupted'})},
            speak(u){calls.push(u)}
        }});
        window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
    """)
    page.goto(url)
    page.get_by_role("button", name="🎧 Telaffuz").click()
    slow=page.get_by_role("button",name="seat yavaş dinle",exact=True)
    normal=page.get_by_role("button",name="seat dinle",exact=True)
    status=page.locator("#speechStatus")
    slow.click()
    assert page.evaluate("calls[0].lang==='en-US' && calls[0].rate===.65 && calls[0].text==='seat'")
    normal.click()
    assert page.evaluate("calls[1].rate===.88")
    page.evaluate("calls[0].onerror({error:'network'})")
    expect(status).to_be_empty()
    page.evaluate("calls[1].onerror({error:'language-unavailable'})")
    expect(status).to_contain_text("İngilizce ses çalınamadı")
    expect(status).to_be_visible()
    expect(page.locator(".study-box").first).to_contain_text("IPA")
    slow.click()
    expect(status).to_be_empty()
    page.evaluate("calls[2].onend()")
    expect(status).to_be_empty()
    browser.close()
print("PASS: mobile pronunciation controls, error, stale events and retry (synthetic engine).")
