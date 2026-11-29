"""Project Studio browser acceptance checks; serves existing repository at a Pages-like subpath."""
from pathlib import Path
from tempfile import TemporaryDirectory
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
with TemporaryDirectory() as temp:
    Path(temp,"PraxisForge").symlink_to(ROOT,target_is_directory=True)
    handler=partial(SimpleHTTPRequestHandler,directory=temp)
    server=ThreadingHTTPServer(("127.0.0.1",0),handler)
    Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}/PraxisForge/src/projects.html"
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            page=browser.new_page(accept_downloads=True,viewport={"width":1440,"height":1000})
            errors=[]
            page.on("pageerror",lambda error:errors.append(str(error)))
            page.goto(url)
            assert page.locator(".project-card").count()==8
            assert page.locator("html").get_attribute("lang")=="en"
            assert not any("\u0980" <= ch <= "\u09ff" for ch in page.locator("body").inner_text())
            for domain in ["it","cyber","ops","analytics","software","comms","finance","research"]:
                page.goto(url+"#"+domain)
                page.locator("#projectBody table").wait_for(state="visible")
                assert not any("\u0980" <= ch <= "\u09ff" for ch in page.locator("#workspace").inner_text()),domain
            page.goto(url)
            page.get_by_role("link",name="Open project →").first.click()
            assert page.get_by_role("heading",name="Service desk: restore a disrupted working day").is_visible()
            assert page.get_by_label("Disposition for SD-101").is_disabled()
            page.get_by_role("button",name="Validate submission").click()
            assert "Inspect every source record" in page.locator(".status").inner_text()
            decisions={"SD-101":"infra","SD-102":"l1","SD-103":"security","SD-104":"l1","SD-105":"scheduled","SD-106":"infra"}
            for record,decision in decisions.items():
                page.get_by_role("button",name="Inspect "+record,exact=True).click()
                page.get_by_label("Disposition for "+record,exact=True).select_option(decision)
            page.locator("#metric-urgent").fill("26")
            page.locator("#metric-total").fill("32")
            for i in range(3):
                page.locator("#report-"+str(i)).fill("Synthetic browser acceptance fixture; not a real learner report.")
            page.get_by_role("button",name="Validate submission").click()
            assert page.get_by_role("heading",name="Objective result: 100%").is_visible()
            with page.expect_download() as dl:
                page.get_by_role("button",name="Export work register (CSV)").click()
            assert dl.value.suggested_filename=="it-work-register.csv"
            page.reload()
            assert page.locator("#metric-total").input_value()=="32"
            assert page.get_by_label("Disposition for SD-101").input_value()=="infra"
            page.locator("#metric-total").fill("31")
            page.get_by_role("button",name="Validate submission").click()
            assert page.get_by_role("heading",name="Objective result: 88%").is_visible()
            page.goto(url+"#software")
            page.get_by_role("button",name="Run test QA-502",exact=True).click()
            assert "Baseline $100.00 | Candidate $90.00" in page.locator(".evidence-output").nth(1).inner_text()
            page.get_by_label("Show records").select_option("uninspected")
            assert page.locator("tbody tr").count()==5
            page.set_viewport_size({"width":375,"height":812})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.get_by_role("button",name="Switch theme").click()
            assert page.locator("html").get_attribute("data-theme")=="dark"
            assert not errors,errors
            browser.close()
    finally:
        server.shutdown()
print("Project Studio browser acceptance passed.")
