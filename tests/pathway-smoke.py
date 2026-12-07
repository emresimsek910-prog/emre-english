"""Verify the iPhone-profile pathway, including existing local study progress."""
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
 browser=p.webkit.launch(headless=True,executable_path=os.getenv("EE_WEBKIT_EXECUTABLE") or None)
 context=browser.new_context(**p.devices["iPhone 13"])
 context.add_init_script("""if(!localStorage.getItem('ee_path_fixture')){localStorage.setItem('ee_path_fixture','yes');localStorage.setItem('ee_completed','["A1-0","C2-4"]')}""")
 page=context.new_page()
 errors=[]
 page.on("pageerror",lambda e: errors.append(str(e)))
 page.goto(url,timeout=15000)
 page.evaluate("navigator.serviceWorker.ready")
 page.reload()
 assert page.evaluate("navigator.serviceWorker.controller!==null")
 expect(page.get_by_role("button",name="Devam et: Kendini tanıtma",exact=True)).to_be_visible()
 page.get_by_role("button",name="Öğrenme yolunu gör",exact=True).click()
 expect(page.locator("#pathHeading")).to_be_focused()
 expect(page.locator("[data-path-unit]")).to_have_count(12)
 expect(page.locator('[data-path-unit="A1-path-1"]')).to_contain_text("1/3 adım")
 expect(page.locator("[data-path-lesson]")).to_have_count(22)
 page.locator('[data-path-lesson="21"]').click()
 expect(page.get_by_role("heading",name="Inviting a friend",exact=True)).to_be_focused()
 page.get_by_role("button",name="Derslere dön").click()
 page.locator('[data-path-lesson="17"]').click()
 expect(page.get_by_role("heading",name="What are you doing?",exact=True)).to_be_focused()
 page.get_by_role("button",name="Derslere dön").click()
 page.locator('[data-path-lesson="13"]').click()
 expect(page.get_by_role("heading",name="At the library",exact=True)).to_be_focused()
 page.get_by_role("button",name="Derslere dön").click()
 page.locator('[data-path-unit="A1-path-3"]').get_by_role("button",name="Dersi aç").click()
 expect(page.get_by_role("heading",name="Food",exact=True)).to_be_focused()
 page.get_by_role("button",name="Derslere dön").click()
 expect(page.locator("#pathResume")).to_have_text("Devam et: Yiyecekler")
 page.locator('[data-path-lesson="1"]').press("Enter")
 expect(page.get_by_role("heading",name="Introductions",exact=True)).to_be_focused()
 page.get_by_role("button",name="Dersi tamamla").click()
 expect(page.locator("#pathFlash")).to_contain_text("Ders tamamlandı")
 expect(page.locator('[data-path-unit="A1-path-1"]')).to_contain_text("2/3 adım")
 page.locator("#pathResume").press("Enter")
 answers=page.evaluate("EE_PATH_BANK.A1[0].exercises.map(q=>q.correct)")
 expect(page.locator("#pathPracticeHeading")).to_be_focused()
 page.locator("[data-path-option]").nth((answers[0]+1)%3).press("Space")
 expect(page.locator("#pathFeedback")).to_contain_text("Doğru yanıt:")
 page.reload()
 page.locator("#content").get_by_role("button",name=re.compile(r"^Devam et: ")).click()
 expect(page.locator(".ee-path-overline")).to_contain_text("SORU 2/4")
 for index in range(1,4):
  page.locator("[data-path-option]").nth(answers[index]).press("Enter")
  expect(page.locator("#pathFeedback")).to_contain_text("Doğru!")
  page.locator("#pathNextQuestion").press("Enter")
 expect(page.locator("#pathPracticeHeading")).to_have_text("Alıştırma tamamlandı")
 expect(page.locator(".ee-path-question")).to_contain_text("3/4 doğru")
 page.locator("#pathBack").press("Enter")
 expect(page.locator(".ee-path-head-progress")).to_contain_text("1/10")
 expect(page.locator('[data-path-unit="A1-path-1"]')).to_contain_text("3/3 adım")
 expect(page.locator("#pathResume")).to_have_text("Devam et: Günlük hayat")
 page.locator('[data-path-unit="A1-path-3"]').get_by_role("button",name="İsteğe bağlı bölüm sınavı").click()
 assert page.evaluate('quizRun.section.id==="a1-05"')
 page.locator("nav").get_by_role("button",name="Dersler").click()
 page.locator("#levels").get_by_role("button",name="C2",exact=True).click()
 expect(page.locator("#pathHeading")).to_have_text("C2 Dersleri")
 expect(page.locator("[data-path-unit]")).to_have_count(3)
 expect(page.locator('[data-path-unit="C2-path-3"]')).to_contain_text("Tamamlandı")
 assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
 page.locator("nav").get_by_role("button",name="İlerleme").click()
 with page.expect_download() as event:
  page.get_by_role("button",name="Yedeği indir").click()
 downloaded=event.value.path().read_bytes()
 exported=json.loads(downloaded)
 assert exported["path"]["best"]["A1-path-1"]==3
 other=browser.new_context(**p.devices["iPhone 13"])
 restore=other.new_page()
 restore.goto(url,timeout=15000)
 restore.locator("nav").get_by_role("button",name="İlerleme").click()
 restore.locator("#progressImport").set_input_files({"name":"yedek.json","mimeType":"application/json","buffer":downloaded})
 expect(restore.locator("#progressBackupStatus")).to_contain_text("Henüz hiçbir kayıt değiştirilmedi")
 restore.locator("#progressApply").click()
 expect(restore.locator("#progressBackupStatus")).to_contain_text("Yedek birleştirildi")
 restore.locator("nav").get_by_role("button",name="Dersler").click()
 expect(restore.locator('[data-path-unit="A1-path-1"]')).to_contain_text("En iyi: 3/4")
 other.close()
 server.shutdown();server.server_close()
 page.goto(url+"?offline=path",timeout=15000)
 page.locator("nav").get_by_role("button",name="Dersler").click()
 expect(page.locator("#pathHeading")).to_have_text("C2 Dersleri")
 expect(page.locator("[data-path-unit]")).to_have_count(3)
 assert not errors,errors
 print("PASS WebKit iPhone 13: unlocked units, legacy progress, lesson and keyboard, practice resume and milestones, related exams, levels, backup transfer and offline path.")
 browser.close()
