"""Run the aligned reading UX in local WebKit using an iPhone 13 viewport."""
import os, threading
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright,expect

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
with sync_playwright() as p:
 browser=p.webkit.launch(headless=True,executable_path=os.getenv("EE_WEBKIT_EXECUTABLE") or None)
 context=browser.new_context(**p.devices["iPhone 13"])
 context.add_init_script("""Object.defineProperty(window,'speechSynthesis',{value:{speak:u=>window.lastRead=u.text,cancel(){}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};""")
 page=context.new_page()
 errors=[]
 page.on("pageerror",lambda e: errors.append(str(e)))
 url=f"http://127.0.0.1:{server.server_port}/mobile/"
 page.goto(url)
 page.evaluate("navigator.serviceWorker.ready")
 page.reload()
 expect(page.locator("nav")).to_be_visible()
 page.get_by_role("button",name="Okuma",exact=False).click()
 select=page.locator("#shortReadingSelect")
 expect(select.locator("option")).to_have_count(3)
 expect(page.locator("#shortReadingTitle")).to_have_text("A New Day")
 select.select_option("a1-blue-cup")
 title=page.locator("#shortReadingTitle")
 expect(title).to_have_text("The Blue Cup")
 expect(title).to_be_focused()
 row=page.locator("[data-ee-row]").first
 english=row.get_by_role("button",name="my blue cup",exact=True)
 turkish=row.locator("[lang=tr]").get_by_role("button",name="benim mavi fincanım",exact=True,include_hidden=True)
 expect(turkish).to_be_hidden()
 english.press("Enter")
 expect(english).to_be_focused()
 expect(english).to_have_attribute("aria-pressed","true")
 expect(turkish).to_have_attribute("aria-pressed","true")
 assert english.get_attribute("data-ee-tone")==turkish.get_attribute("data-ee-tone")
 assert english.evaluate("el=>getComputedStyle(el).backgroundColor")==turkish.evaluate("el=>getComputedStyle(el).backgroundColor")
 other=page.locator("[data-ee-row]").nth(1)
 expect(other.locator("[data-ee-tr]")).to_be_hidden()
 other.get_by_role("button",name="Bu kısmın Türkçesi").press("Space")
 expect(other.locator("[data-ee-tr]")).to_be_visible()
 expect(page.locator("[data-ee-status]")).to_have_text("Tam çeviri: Fincanı masanın üzerine koyarım.")
 page.locator("#readAloud").click()
 assert page.evaluate("lastRead.includes('I drink water') && !/\\[\\d+:/.test(lastRead)")
 assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
 page.get_by_role("button",name="Kitaplık",exact=False).click()
 expect(page.get_by_role("article").filter(has_text="The Blue Bag")).to_be_visible()
 page.get_by_role("article").filter(has_text="Mavi Kapılı Kütüphane").get_by_role("button",name="Kitabı aç").click()
 for index,title,en,tr,action in [
  ("40","A Date on the Calendar","On Monday morning","Pazartesi sabahı","tap"),
  ("41","The Missing Price Cards","on a long table","uzun masanın üzerine","Enter"),
 ]:
  page.locator("#bookChapterSelect").select_option(index)
  expect(page.locator("#bookChapterHeading")).to_have_text(title)
  expect(page.locator("button.ee-phrase")).to_have_count(8)
  phrase=page.get_by_role("button",name=en,exact=True)
  counterpart=page.locator("[lang=tr]").get_by_role("button",name=tr,exact=True,include_hidden=True)
  expect(counterpart).to_be_hidden()
  if action=="tap":
   phrase.tap()
  else:
   phrase.press(action)
   expect(phrase).to_be_focused()
  expect(counterpart).to_be_visible()
  expect(counterpart).to_have_attribute("aria-pressed","true")
  expect(page.locator("[data-ee-status]")).to_have_text(en+" = "+tr)
  page.locator("#bookAudio").click()
  assert en in page.evaluate("lastRead") and "[" not in page.evaluate("lastRead")
  page.locator("[data-ee-fallback]").first.click()
  expect(counterpart).to_be_hidden()
  expect(phrase).to_have_attribute("aria-pressed","false")
 page.get_by_role("button",name="Kitaplığa dön").click()
 page.get_by_role("article").filter(has_text="The Morning Bench").get_by_role("button",name="Kitabı aç").click()
 expect(page.locator("#bookChapterHeading")).to_have_text("The Little Note")
 page.locator("#bookChapterSelect").select_option("1")
 expect(page.locator("#bookChapterHeading")).to_have_text("Two Notes")
 page.locator("#bookRead").click()
 expect(page.locator("#bookRead")).to_be_disabled()
 page.get_by_role("button",name="Kitaplığa dön").click()
 expect(page.get_by_role("article").filter(has_text="The Morning Bench")).to_contain_text("Okunan bölüm: 1/3")
 page.locator("#levels").get_by_role("button",name="C2",exact=True).click()
 page.get_by_role("button",name="Kitaplık",exact=False).click()
 expect(page.get_by_role("article").filter(has_text="Light in Reserve")).to_be_visible()
 page.get_by_role("button",name="Okuma",exact=False).click()
 expect(page.locator("#shortReadingSelect option")).to_have_count(3)
 assert page.evaluate("caches.keys().then(k=>k.length===1)")
 server.shutdown()
 server.server_close()
 page.goto(url+"?offline=reading")
 page.get_by_role("button",name="Okuma",exact=False).click()
 page.locator("#shortReadingSelect").select_option("c2-the-second-margin")
 expect(page.locator("#shortReadingTitle")).to_have_text("The Second Margin")
 assert not errors, errors
 print("PASS WebKit iPhone 13: keyboard pair matching and colour, sentence fallback, decoded audio, books/progress, independent level text and offline reopen")
 browser.close()

