"""Exercise lesson and study entrypoints with simulated iPhone Safari."""
import os, pathlib, re, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright, expect

app = pathlib.Path(__file__).resolve().parent.parent
server = ThreadingHTTPServer(("127.0.0.1",0), partial(SimpleHTTPRequestHandler, directory=app))
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
 with sync_playwright() as p:
  browser = p.webkit.launch(executable_path=os.getenv("EE_WEBKIT_EXECUTABLE") or None, headless=True)
  ctx = browser.new_context(**p.devices["iPhone 13"])
  ctx.add_init_script("""Object.defineProperty(window,'speechSynthesis',{value:{speak:u=>window.lastSpoken={text:u.text,lang:u.lang,rate:u.rate},cancel(){}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};""")
  page = ctx.new_page()
  errors = []
  page.on("pageerror", lambda e: errors.append(str(e)))
  page.goto(f"http://127.0.0.1:{server.server_port}/")
  page.get_by_role("button",name="Kelimeler").click()
  page.get_by_role("searchbox").fill("teacup")
  card=page.locator(".dictionary-entry").filter(has_text="teacup")
  expect(card.get_by_text("Masanın üstünde bir çay fincanı var.")).to_be_visible()
  card.get_by_role("button",name="teacup örnek cümleyi dinle").click()
  assert page.evaluate("lastSpoken.text==='There is a teacup on the table.' && lastSpoken.lang==='en-US'")
  for index, level in enumerate(("A1","A2","B1","B2","C1","C2")):
   page.locator("#levels").get_by_role("button",name=level,exact=True).click()
   page.locator("nav").get_by_role("button",name="Dersler").click()
   for i in range(5):
    page.get_by_role("button",name="Dersi aç",exact=True).nth(i).click()
    expect(page.get_by_role("heading",name="Bu derste öğreneceklerin")).to_be_visible()
    expect(page.get_by_role("heading",name="Günlük konuşma · Türkçe çevirili")).to_be_visible()
    assert page.locator(".lesson-option").count()==3
    expect(page.get_by_role("heading",name="Kelime ve örnek cümleler")).to_be_visible()
    assert page.evaluate(f"lessonDetails['{level}-{i}'].vocabulary.length>=2")
    if level!="A1":
     assert page.evaluate(f"lessonDetails['{level}-{i}'].grammar!==lessonDetails['{level}-{i}'].explanation")
    page.get_by_role("button",name="Diyaloğu yavaş dinle").click()
    assert page.evaluate("lastSpoken.rate===0.65 && lastSpoken.text.length>15")
    correct=page.evaluate(f"lessonDetails['{level}-{i}'].practice.correct")
    page.locator(".lesson-option").nth(correct).click()
    expect(page.locator("#lessonFeedback")).to_contain_text("Doğru")
    page.get_by_role("button",name="Derslere dön",exact=True).click()
   page.get_by_role("button",name="Sıfatlar ve zamirler").click()
   expect(page.get_by_role("heading",name="Sıfatlar ve zamirler")).to_be_visible()
   assert page.locator(".study-form").count()==2
   first=page.locator(".study-form").first
   good=(index+1)%3
   first.locator(".answer").nth((good+1)%3).click()
   expect(first.get_by_role("status")).to_contain_text("Bir daha dene")
   first.locator(".answer").nth(good).click()
   expect(first.get_by_role("status")).to_contain_text("Doğru!")
   expect(first.locator(".answer").nth(good)).to_have_attribute("aria-pressed","true")
   page.get_by_text("Bu seviyedeki eski dil bilgisi notları",exact=True).click()
   assert page.locator("details[open] .item").count()>=3
   page.get_by_role("button",name="Telaffuz").click()
   expect(page.get_by_role("heading",name="Dinle ve tekrar et")).to_be_visible()
   assert page.locator(".study-pair").count()==3
   pair=page.locator(".study-pair").first
   has=str(pair.locator(".study-ipa").first.text_content())
   assert re.match(r"IPA: /.+/",has)
   pair.locator('[data-rate=".65"]').first.click()
   assert page.evaluate("lastSpoken.rate===0.65 && lastSpoken.lang==='en-US'")
   pair.locator('[data-rate=".88"]').first.click()
   assert page.evaluate("lastSpoken.rate===0.88")
   assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
  assert not errors, errors
  browser.close()
finally:
 server.shutdown()
print("PASS: 30 guided lessons, 12 adjective/pronoun cards, 18 pronunciation contrast exercises, dictionary example and rates in iPhone 13 WebKit; TTS stubbed.")
