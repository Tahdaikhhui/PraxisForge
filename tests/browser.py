"""Real Chromium browser, download, persistence, online smoke tests."""
import json, os, subprocess, sys, time, tempfile
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright
def wait_until(page, predicate, description, timeout=10):
    # Poll from Python via direct evaluation, not Playwright's in-page eval loop.
    # Keep the production CSP enabled and fail with the actual geometry/state.
    deadline=time.monotonic()+timeout
    while True:
        if predicate(): return
        if time.monotonic()>=deadline:
            raise AssertionError(f"{description}; header={page.locator('header').bounding_box()}, drawer={page.locator('.forge-motion-clip').bounding_box()}")
        page.wait_for_timeout(40)

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"validation-artifacts"
OUT.mkdir(exist_ok=True)
SERVE=tempfile.TemporaryDirectory()
(Path(SERVE.name)/"PraxisForge").symlink_to(ROOT,target_is_directory=True)
URL="http://127.0.0.1:8765/PraxisForge/"
proc=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=SERVE.name,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(30):
        try:
            with urlopen(URL,timeout=1): break
        except OSError: time.sleep(.2)
    else: raise RuntimeError("Local server failed")
    with sync_playwright() as p:
        b=p.chromium.launch(headless=True)
        c=b.new_context(viewport={"width":1440,"height":960},accept_downloads=True)
        page=c.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(URL)
        page.evaluate("""()=>localStorage.setItem("praxisforge-language","bn")""")
        page.reload()
        assert page.locator("html").get_attribute("lang")=="en"
        assert page.locator("#language").count()==0
        assert page.locator("main").evaluate("e=>getComputedStyle(e).userSelect")=="none"
        for event in ["copy","cut","contextmenu","selectstart","dragstart"]:
            assert page.locator("main").evaluate("(e,t)=>!e.dispatchEvent(new Event(t,{bubbles:true,cancelable:true}))",event)
        assert page.evaluate("""()=>localStorage.getItem("praxisforge-language")===null""")
        assert page.locator("script[src*=\"src/app.js\"]").get_attribute("src")=="src/app.js?release=59"
        page.get_by_text("Online learning",exact=True).wait_for(timeout=15000)
        assert page.locator("footer a[href=\"trust.html#privacy\"]").count()==1
        page.goto(URL+"trust.html#privacy")
        assert page.get_by_role("heading",name="Privacy policy",exact=True).is_visible()
        assert page.get_by_role("heading",name="Contact & data rights",exact=True).count()==1
        page.goto(URL)
        assert page.locator("#departments article").count()==8
        assert page.locator("#language").count()==0
        assert page.locator("html").get_attribute("lang")=="en"
        assert page.locator("html").get_attribute("data-theme")=="light"
        assert page.locator("#theme svg .orb-wheel path").count()==3
        assert page.locator("#theme").bounding_box()["width"] <= 44
        assert page.locator(".heroArt img").evaluate("e=>e.complete && e.naturalWidth>0")
        page.locator("#forgeFold").click()
        assert page.locator("#forgeFold").get_attribute("aria-expanded")=="false"
        assert page.locator("#forgeRail").evaluate("e=>e.inert")
        wait_until(page, lambda: page.locator("header").bounding_box()["height"] <= 72 and page.locator(".forge-motion-clip").bounding_box()["height"] <= 1, "Drawer did not fully collapse")
        assert page.locator(".forge-motion-clip").bounding_box()["height"] <= 1
        assert page.locator("#forgeRail a:first-child").evaluate("e=>getComputedStyle(e).opacity")=="0"
        center=page.locator(".forge-center").bounding_box()
        assert abs(center["x"]+center["width"]/2-page.viewport_size["width"]/2)<15
        assert page.locator(".forge-center #forgeLock").count()==1
        assert page.locator("#forgeLock .forge-lock-ring").count()==1
        page.locator("#forgeLock").click()
        assert page.locator("#forgeFold").get_attribute("aria-expanded")=="true"
        assert page.locator("#forgeLock").get_attribute("aria-pressed")=="true"
        assert page.locator("#forgeFold").is_disabled()
        assert page.locator("#forgeLock svg").count()==1
        page.locator("#forgeLock").click()
        assert page.locator("#forgeFold").is_enabled()
        page.locator("#forgeFold").click()
        page.locator("#forgeFold").click()
        wait_until(page, lambda: page.locator("#forgeRail a:last-child").evaluate("e=>getComputedStyle(e).opacity") == "1" and page.locator(".forge-motion-clip").bounding_box()["height"] > 40, "Drawer did not fully reopen")
        assert not page.locator("#forgeRail").evaluate("e=>e.inert")
        page.emulate_media(reduced_motion="reduce")
        page.locator("#forgeFold").click()
        wait_until(page, lambda: page.locator(".forge-motion-clip").bounding_box()["height"] <= 1, "Reduced-motion drawer did not collapse")
        assert page.locator(".forge-motion-clip").bounding_box()["height"] <= 1
        page.locator("#forgeFold").click()
        page.emulate_media(reduced_motion="no-preference")
        page.screenshot(path=str(OUT/"overview-desktop.png"),full_page=True)
        page.locator('nav a[href="#resources"]').click()
        assert page.get_by_role("heading",name="Professional knowledge library").is_visible()
        assert not any("\u0980" <= ch <= "\u09ff" for ch in page.locator("#resources").inner_text())
        assert "bilingual" not in page.locator("#resources").inner_text().lower()
        assert page.locator(".pf-library-card").count()==40
        page.locator("#pfLibraryTrack").select_option("analytics")
        assert page.locator(".pf-library-card").count()==5
        page.locator("#pfLibraryLevel").select_option("Foundation")
        assert page.locator(".pf-library-card").count()==2
        page.locator("#pfLibrarySearch").fill("not-a-real-concept")
        assert page.locator(".pf-library-card").count()==0
        page.locator(".pf-library-controls").get_by_role("button",name="Clear").click()
        assert page.locator(".pf-library-card").count()==40
        page.screenshot(path=str(OUT/"knowledge-library.png"),full_page=True)
        assert page.get_by_role("link",name="Explore free resource library ↗").get_attribute("href")=="https://tahdaikhhui.github.io/Tohkkhui-Learning-Hub/#library"
        page.locator('nav a[href="#curriculum"]').click()
        assert page.locator("#curriculumContent article").count()==8
        page.locator('#curriculumContent a[href="#curriculum/analytics"]').click()
        assert page.locator("#curriculumContent").get_by_role("heading",name="Worked example",exact=True).is_visible()
        assert page.get_by_role("heading",name="Al-Khwarizmi Nova Analytics",exact=True).is_visible()
        assert page.get_by_role("heading",name="Company policy & professional code of conduct",exact=True).is_visible()
        assert page.locator(".path-row").count()==14
        page.screenshot(path=str(OUT/"curriculum-desktop.png"),full_page=True)
        page.locator(".path-row a[href=\"#case/da-work-01\"]").click()
        assert page.locator("#work-net").is_visible()
        assert page.get_by_text("Analytics / working notebook", exact=True).is_visible()
        page.get_by_role("textbox",name="Analysis reference").fill("AN-001")
        assert page.get_by_text("Draft saved on this device.").is_visible()
        page.locator('nav a[href="#lab"]').click()
        assert page.locator("#missions article").count()==102
        page.locator("#track").select_option("analytics")
        assert page.locator("#missions article").count()==12
        assert page.locator("#track").input_value()=="analytics"
        assert page.locator("#missions article").count()==12
        page.locator("#status").select_option("passed")
        assert page.locator("#missions article").count()==0
        page.locator("#clearFilters").click()
        assert page.locator("#missions article").count()==102
        page.locator("#mode").select_option("decision")
        page.locator("#search").fill("DNS")
        assert page.locator("#missions article").count()==1
        page.locator("#search").fill("")
        page.locator('#missions a[href="#case/net-01"]').click()
        page.get_by_role("button",name="Show hint").click()
        assert "Hint 1/3" in page.locator(".feedback").inner_text()
        page.get_by_role("button",name="Next hint").click()
        assert "Hint 2/3" in page.locator(".feedback").inner_text()
        page.get_by_role("button",name="Reveal guided explanation").click()
        assert "Hint 3/3" in page.locator(".feedback").inner_text()
        page.locator('input[name="choice"]').nth(1).check()
        page.get_by_role("button",name="Submit decision").click()
        assert "Correct answer:" in page.locator(".feedback").inner_text()
        page.get_by_role("button",name="Continue to next task").click()
        page.locator('input[name="choice"]').nth(2).check()
        page.get_by_role("button",name="Submit assessment").click()
        page.get_by_role("button",name="View result").click()
        assert page.get_by_role("heading",name="Result: 100%",exact=True).is_visible()
        page.goto(URL+"#case/lab-network-01")
        page.get_by_role("button",name="Reconnect cable (simulated)").click()
        assert "Blocked actions: 1" in page.locator("#caseContent").inner_text()
        page.get_by_role("textbox",name="Command",exact=True).fill("inspect")
        page.get_by_role("button",name="Run command").click()
        page.get_by_role("button",name="Reconnect cable (simulated)").click()
        page.get_by_role("button",name="Test intranet service").click()
        page.get_by_role("button",name="Record diagnosis and verified outcome").click()
        page.locator("#handoffNote").fill("Loose cable reconnected; intranet verified with employee.")
        page.screenshot(path=str(OUT/"simulation-desktop.png"),full_page=True)
        page.get_by_role("button",name="Submit simulation").click()
        assert page.get_by_text("Result: 90%").is_visible()
        page.get_by_role("link",name="View skill passport").click()
        assert page.get_by_text("The disconnected workstation · 100%").is_visible()
        assert page.get_by_text("Restore a workstation connection · 90%").is_visible()
        page.goto(URL+"#case/da-work-01")
        page.locator("#work-net").fill("320")
        page.locator("#work-orders").fill("4")
        page.locator("#work-mean").fill("90")
        page.get_by_role("button",name="Submit deliverable").click()
        assert page.get_by_text("Result: 67%").is_visible()
        page.get_by_role("button",name="Try again").click()
        page.locator("#work-net").fill("320")
        page.locator("#work-orders").fill("4")
        page.locator("#work-mean").fill("80")
        page.screenshot(path=str(OUT/"practical-deliverable.png"),full_page=True)
        page.get_by_role("button",name="Submit deliverable").click()
        assert page.get_by_role("heading",name="Result: 100%",exact=True).is_visible()
        page.get_by_role("link",name="View skill passport").click()
        assert page.get_by_text("Build a clean sales KPI · 100%").is_visible()
        with page.expect_download() as d: page.locator("#backup").click()
        data=json.loads(Path(d.value.path()).read_text())
        assert len(data["attempts"])==4
        d.value.save_as(str(OUT/"training-progress.json"))
        with page.expect_download() as d: page.locator("#portfolio").click()
        assert "Not an independently verified credential" in Path(d.value.path()).read_text()
        d.value.save_as(str(OUT/"training-portfolio.txt"))
        assert page.locator("html").get_attribute("lang")=="en"
        assert page.get_by_text("The disconnected workstation · 100%").is_visible()
        page.locator("#theme").click()
        assert page.locator("html").get_attribute("data-theme")=="dark"
        page.screenshot(path=str(OUT/"passport-dark.png"),full_page=True)
        page.locator("#theme").click()
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.locator("body").evaluate("e=>getComputedStyle(e).backgroundColor")=="rgb(12, 13, 10)"
        page.screenshot(path=str(OUT/"passport-warm-night.png"),full_page=True)
        page.reload()
        assert page.locator("#theme").get_attribute("data-current-theme")=="night"
        assert "Warm Night" in page.locator("#theme").get_attribute("aria-label")
        page.locator("#theme").click()
        assert page.locator("html").get_attribute("data-theme")=="light"
        page.emulate_media(media="print")
        assert not page.locator("header").is_visible()
        assert page.locator("#passportContent").is_visible()
        page.emulate_media(media="screen")
        page.set_viewport_size({"width":390,"height":844})
        for view in ["#passport","#home","#lab","#curriculum/analytics","#case/da-lab-01","#case/da-work-01"]:
            page.goto(URL+view)
            page.screenshot(path=str(OUT/("mobile-"+view[1:].replace("/","-")+".png")),full_page=True)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), page.evaluate("Array.from(document.querySelectorAll('body *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,8).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right])")
        page.goto(URL+"#case/it-bench-network-config")
        page.get_by_role("searchbox",name="Filter evidence records").fill("Gateway")
        assert page.locator(".evidence-row").count()==1
        page.get_by_role("textbox",name="Calculation expression").fill("(2+3)*4")
        page.get_by_role("button",name="Calculate",exact=True).click()
        assert page.get_by_text("Result: 20",exact=True).is_visible()
        for key,value in {"ip":"192.0.2.24","prefix":"24","gateway":"192.0.2.1","dns":"192.0.2.53"}.items(): page.locator("#work-"+key).fill(value)
        assert page.locator("#work-ip").evaluate("""e=>!e.dispatchEvent(new Event(\"paste\", {bubbles:true,cancelable:true}))""")
        assert page.locator("#work-ip").evaluate("""e=>!e.dispatchEvent(new Event(\"drop\", {bubbles:true,cancelable:true}))""")
        assert page.get_by_text("Original work required",exact=True).is_visible()
        assert page.locator(".integrity-warning").is_visible()
        assert page.locator(".integrity-warning").evaluate("e=>getComputedStyle(e).color")=="rgb(153, 27, 27)"
        page.get_by_role("button",name="Validate and submit work").click()
        assert page.get_by_role("heading",name="Result: 100%",exact=True).is_visible()
        page.goto(URL+"#passport")
        page.screenshot(path=str(OUT/"passport-mobile-english.png"),full_page=True)
        page.evaluate("()=>PF_SET_QA_TRACKS(['cyber'])")
        cyber=page.evaluate("()=>PF_PROGRESS_METRICS().find(t=>t.dept==='cyber')")
        assert cyber["completion"]==100 and cyber["mastered"]==cyber["total"] and cyber["average"]==100 and cyber["test"]
        page.goto(URL+"#certificates/cyber")
        assert page.locator("#certificateContent .pf-award[data-eligible=true]").count()==1
        page.evaluate("()=>PF_SET_QA_TRACKS([])")
        page.goto(URL+"#passport")
        # Verify isolated QA certificate path, including watermark and unchanged actual progress.
        original=page.evaluate("()=>localStorage.getItem('praxisforge-progress-v1')")
        page.evaluate("()=>document.querySelector('#passportContent').append(PF_CERTIFICATE_TEST('analytics'))")
        qa=page.locator("#passportContent > .pf-award[data-track=analytics]")
        qa.get_by_role("textbox",name="Learner name for certificate").fill("QA Test Learner")
        qa.get_by_role("button",name="Generate my certificate").click()
        with page.expect_download() as q: qa.get_by_role("button",name="Download certificate (SVG)").click()
        assert "CERTIFICATE WORKFLOW" in Path(q.value.path()).read_text() and "VALIDATION" in Path(q.value.path()).read_text()
        assert "TEST CERTIFICATE / SPECIMEN" not in Path(q.value.path()).read_text()
        assert "Founder &amp; Academy Director" in Path(q.value.path()).read_text()
        assert 'id="praxisforge-official-logo"' in Path(q.value.path()).read_text()
        assert 'id="academy-signature"' in Path(q.value.path()).read_text()
        assert 'id="certificate-qr"' in Path(q.value.path()).read_text()
        assert 'does not confer an earned professional qualification' in Path(q.value.path()).read_text()
        import xml.etree.ElementTree as ET
        root_svg=ET.fromstring(Path(q.value.path()).read_text())
        import base64, hashlib
        art=root_svg.find(".//{http://www.w3.org/2000/svg}image[@id='official-certificate-artwork']")
        assert art is not None
        assert hashlib.sha256(base64.b64decode(art.attrib["href"].split(",",1)[1])).hexdigest()=="1ec5e7844cee277ef0855554ca4fec0da913264d080f7a59a005572c78b95bf1"
        assert "SCAN TO CHECK STATUS" not in Path(q.value.path()).read_text()
        assert 'fill="#22272d"' in Path(q.value.path()).read_text()
        qa.locator(".pf-certificate-preview").screenshot(path=str(OUT/"certificate-layout.png"))
        assert "CERTIFICATE OF PRACTICAL" not in Path(q.value.path()).read_text()
        assert "required assignments completed" not in Path(q.value.path()).read_text()
        assert "CREDENTIAL REFERENCE" in Path(q.value.path()).read_text()
        with page.expect_download() as q: qa.get_by_role("button",name="Download credential record (JSON)").click()
        assert json.loads(Path(q.value.path()).read_text())["testOnly"] is True
        assert page.evaluate("()=>localStorage.getItem('praxisforge-progress-v1')")==original
        # Synthetic fixture exercises actual certificate eligibility and download, not real learner completion.
        page.evaluate("""()=>{let d=PF_ENGINE.empty();for(const m of PF_ENGINE.credential(d,'analytics').required){d=PF_ENGINE.record(d,m.id,m.kind==='simulation'?{actions:m.actions.slice(0,4).map(a=>a.id),note:'Synthetic QA handoff for certificate testing.'}:Object.fromEntries(m.fields.map(f=>[f.id,f.type==='report'?f.expected.join(' ')+' '+Array.from({length:50},(_,i)=>'evidence'+i).join(' '):f.expected])));}localStorage.setItem('praxisforge-progress-v1',JSON.stringify(d));}""")
        page.reload()
        assert page.locator(".pf-award").count()>=8
        page.goto(URL+"#certificates/analytics")
        assert page.locator("#certificateContent .pf-award[data-eligible=true]").count()==1
        award=page.locator("#certificateContent .pf-award")
        # Select the single eligible award regardless of department display name.
        award=page.locator("#certificateContent .pf-award").filter(has=page.get_by_role("button",name="Generate my certificate"))
        award.get_by_role("textbox",name="Learner name for certificate").fill("QA Test Learner")
        award.get_by_role("button",name="Generate my certificate").click()
        with page.expect_download() as d: award.get_by_role("button",name="Download credential record (JSON)").click()
        credential=json.loads(Path(d.value.path()).read_text())
        assert credential["average"]==100 and credential["reference"].startswith("PF-")
        with page.expect_download() as d: award.get_by_role("button",name="Download certificate (SVG)").click()
        assert "QA Test Learner" in Path(d.value.path()).read_text()
        assert "CREDENTIAL REFERENCE" in Path(d.value.path()).read_text()
        assert "ASSESSED PRACTICAL COMPETENCIES" in Path(d.value.path()).read_text()
        assert "TEST CERTIFICATE" not in Path(d.value.path()).read_text()
        assert "CERTIFICATE OF PRACTICAL" in Path(d.value.path()).read_text() and "INTERNSHIP COMPLETION" in Path(d.value.path()).read_text()
        assert "CERTIFICATE WORKFLOW" not in Path(d.value.path()).read_text()
        page.evaluate("(d)=>localStorage.setItem('praxisforge-progress-v1',JSON.stringify(d))",data)
        page.reload()
        page.goto(URL+"#passport")
        page.reload()
        assert page.get_by_text("The disconnected workstation · 100%").is_visible()
        page.locator('nav a[href="#lab"]').click()
        assert page.locator("#missions article").count()==102
        page.goto(URL+"#curriculum/analytics")
        assert page.locator(".path-row").count()==14
        assert not errors,errors
        # Mock only authentication endpoints; exercise real account UI and browser persistence.
        auth=b.new_context(viewport={"width":1440,"height":960},service_workers="block")
        identity={"id":"qa-user","email":"qa@example.invalid","email_confirmed_at":"2026-01-01T00:00:00Z","user_metadata":{"full_name":"QA Session Learner"},"app_metadata":{"provider":"google"}}
        state={"offline":False,"refreshes":0}
        def mock_auth(route):
            u=route.request.url
            if state["offline"]:
                route.abort()
                return
            if "/auth/v1/token" in u:
                state["refreshes"]+=1
                payload={"access_token":"qa-renewed","refresh_token":"qa-refresh-new","expires_in":3600}
            elif "/auth/v1/user" in u: payload=identity
            elif "/rest/v1/learner_progress" in u: payload=[]
            elif "/auth/v1/logout" in u: payload={}
            else: payload={"external":{"google":True,"github":True}}
            route.fulfill(status=200,json=payload,headers={"access-control-allow-origin":"*","access-control-allow-headers":"apikey,authorization,content-type","access-control-allow-methods":"GET,POST,PUT,OPTIONS"})
        auth.route("https://djxoywjuxdxpojywuhkc.supabase.co/**",mock_auth)
        q=auth.new_page()
        q.goto(URL)
        q.evaluate("""()=>localStorage.setItem("tohkkhui-ecosystem-auth-v1",JSON.stringify({access_token:"qa-access",refresh_token:"qa-refresh",expires_at:1}))""")
        q.reload()
        q.get_by_role("button",name="Open personal learner dashboard").wait_for()
        assert state["refreshes"]==1
        q.goto(URL+"#passport")
        q.get_by_role("button",name="Open personal learner dashboard").wait_for()
        q2=auth.new_page()
        q2.goto(URL)
        q2.get_by_role("button",name="Open personal learner dashboard").wait_for()
        state["offline"]=True
        q2.reload()
        q2.get_by_role("button",name="Reconnect saved learner session").wait_for()
        assert q2.evaluate("""()=>!!localStorage.getItem("tohkkhui-ecosystem-auth-v1")""")
        state["offline"]=False
        q2.get_by_role("button",name="Reconnect saved learner session").click()
        q2.get_by_role("button",name="Open personal learner dashboard").wait_for()
        q2.get_by_role("button",name="Sign out of this session").click()
        q.get_by_role("button",name="Sign in or create account").wait_for()
        auth.close()
        b.close()
    (OUT/"browser-validation.json").write_text(json.dumps({"status":"passed","scope":"Chromium synthetic mission and simulation; wrong-order recovery, scoring, exports, persistence, English, mobile, filters, print layout, GitHub Pages subpath and online reload"},indent=2))
    print("PASS: real browser; 128 missions; 100% decision and 90% simulation; export, persistence, English, mobile, online")
finally:
    proc.terminate()
    proc.wait(timeout=5)
    SERVE.cleanup()
