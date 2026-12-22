"""Verify the three new exercise sets and preserved path picks in a mobile viewport."""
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
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url)
    page.get_by_role("button", name="Öğrenme yolunu gör", exact=True).click()
    for index in (54, 55):
        page.locator(f'[data-path-lesson="{index}"]').click()
        questions = page.evaluate(f'() => {{const d=lessonDetails["A1-{index}"];return [d.practice,...d.extra]}}')
        for i, q in enumerate(questions):
            options = page.locator(".lesson-option" if i == 0 else f'[data-additional-practice="{i-1}"] button')
            assert options.all_text_contents() == q["options"]
            chosen = (q["correct"] + 1) % 3 if i % 2 else q["correct"]
            options.nth(chosen).click()
            expect(options.nth(q["correct"])).to_have_class(re.compile(r"\bcorrect\b"))
            status = page.locator("#lessonFeedback" if i == 0 else f'[data-additional-practice="{i-1}"] [role=status]')
            expect(status).to_contain_text(q["explanation"])
        page.get_by_role("button", name="Derslere dön").click()
    unit = "A1-path-29"
    data = page.evaluate(f'EE_PATH_BANK.A1.find(u=>u.id==="{unit}")')
    activate = page.locator(f'[data-path-practice="{unit}"]')
    # Simulate a saved pick from before display order changed. Index 1 means "and".
    page.evaluate("""localStorage.setItem('ee_path_v1', JSON.stringify({
        drafts:{'A1-path-29':[1]}, best:{'A1-path-1':3},
        last:{A1:{kind:'practice', id:'A1-path-29'}}
    }))""")
    activate.click()
    expect(page.locator(".ee-path-overline")).to_contain_text("SORU 2/15")
    for i in range(1,15):
        q = data["exercises"][i]
        order = data["optionOrders"][i]
        buttons = page.locator("[data-path-option]")
        assert buttons.all_text_contents() == [q["options"][x] for x in order]
        chosen = (q["correct"] + 1) % 3 if i == 1 else q["correct"]
        buttons.nth(order.index(chosen)).click()
        expect(buttons.nth(order.index(q["correct"]))).to_have_class(re.compile(r"\bcorrect\b"))
        expect(page.locator("#pathFeedback")).to_contain_text(q["explanation"])
        if i == 1:
            expect(page.locator("#pathFeedback")).to_contain_text(q["options"][q["correct"]])
            assert page.evaluate("EEPath.current().drafts['A1-path-29']") == [1, chosen]
            page.reload()
            page.get_by_role("button", name="Öğrenme yolunu gör", exact=True).click()
            activate.click()
            expect(page.locator(".ee-path-overline")).to_contain_text("SORU 3/15")
        else:
            page.locator("#pathNextQuestion").click()
    expect(page.locator(".ee-path-question")).to_contain_text("14/15 doğru")
    assert page.evaluate("EEPath.current().best['A1-path-1']") == 3
    assert not errors, errors
    browser.close()
print("PASS: 30 lesson answers, path visual ordering, saved pick, feedback, scoring, and resume.")
