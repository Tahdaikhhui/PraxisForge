"""Isolated Chromium coverage of every published mission and its submission controls.
Fixtures exercise the UI and deterministic scoring, not human educational competence.
No real learner accounts or credentials are used.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from urllib.parse import quote
from playwright.sync_api import sync_playwright, expect
import json

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"validation-artifacts"
OUT.mkdir(exist_ok=True)
with TemporaryDirectory() as temp:
    Path(temp,"PraxisForge").symlink_to(ROOT,target_is_directory=True)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=temp))
    Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}/PraxisForge/"
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            context=browser.new_context(viewport={"width":1440,"height":1000})
            context.route("https://**/*",lambda route: route.abort())
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            page.goto(url)
            missions=page.evaluate("PF.missions.map(m=>({id:m.id,department:m.department,kind:m.kind,title:m.title.en,fields:m.fields||[],steps:m.steps||[],actions:m.actions||[],subdomain:m.subdomain||PF.skills[m.skill].en}))")
            assert len(missions)==128
            evidence=[]
            for domain in sorted({m["department"] for m in missions}):
                page.goto(url+"#curriculum/"+domain)
                page.locator(".specialization-directory").wait_for(state="visible")
                links=page.locator(".specialization-link").evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
                assert links,domain
                for href in links:
                    page.goto(url+href)
                    expect(page.locator("#missionDashboard")).to_be_visible()
                    expect(page.locator("#subdomain")).not_to_have_value("")
                    assert page.locator("#missions article").count()>0,(domain,href)
            for m in missions:
                page.goto(url+"#case/"+m["id"])
                expect(page.locator("#caseContent h1")).to_have_text(m["title"])
                assert not any("\u0980" <= ch <= "\u09ff" for ch in page.locator("#caseContent").inner_text()),m["id"]
                if m["kind"]=="decision":
                    for i,s in enumerate(m["steps"]):
                        page.locator('#caseContent input[name="choice"]').nth(s["correct"]).check()
                        page.get_by_role("button",name="Submit assessment" if i==len(m["steps"])-1 else "Submit decision",exact=True).click()
                        page.get_by_role("button",name="View result" if i==len(m["steps"])-1 else "Continue to next task",exact=True).click()
                elif m["kind"]=="simulation":
                    for a in m["actions"][:4]:
                        page.locator(".actionList").get_by_role("button",name=a["label"]["en"],exact=True).click()
                    page.locator("#handoffNote").fill("Synthetic browser test handoff; not actual learner evidence.")
                    page.get_by_role("button",name="Submit simulation",exact=True).click()
                else:
                    for f in m["fields"]:
                        control=page.locator("#work-"+f["id"])
                        assert control.is_visible(),(m["id"],f["id"])
                        if f["type"]=="choice":
                            control.select_option(f["expected"])
                        elif f["type"]=="report":
                            control.fill(" ".join(f["expected"])+" "+" ".join("evidence"+str(i) for i in range(50)))
                        else:
                            control.fill(str(f["expected"]))
                    page.get_by_role("button",name="Validate and submit work" if page.get_by_role("button",name="Validate and submit work",exact=True).count() else "Submit deliverable",exact=True).click()
                assert page.get_by_role("heading",name="Result: 100%",exact=True).is_visible(),m["id"]
                evidence.append({"id":m["id"],"domain":m["department"],"kind":m["kind"],"synthetic_ui_submission":"passed"})
            assert not errors,errors
            (OUT/"all-mission-browser-audit.json").write_text(json.dumps({"scope":"Isolated browser fixtures; not expert content verification","missions":evidence},indent=2))
            browser.close()
    finally:
        server.shutdown()
print("All 128 existing mission routes and synthetic UI submissions passed.")
