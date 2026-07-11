"""
HCPS GAI Prototype - full interactive E2E scenario (Playwright).
Targets http://localhost:5173 and walks all 12 demo steps.
Screenshots -> screenshots/e2e-run/
"""

from __future__ import annotations

import json
import re
import sys
import traceback
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:5173"
ROOT = Path(__file__).resolve().parent.parent
SHOT_DIR = ROOT / "screenshots" / "e2e-run"
REPORT_PATH = SHOT_DIR / "report.json"


@dataclass
class StepResult:
    step: int
    name: str
    status: str  # PASS | FAIL
    detail: str = ""
    screenshot: str = ""
    console_errors: list[str] = field(default_factory=list)


results: list[StepResult] = []
console_errors: list[str] = []


def shot(page, name: str) -> str:
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    path = SHOT_DIR / f"{name}.png"
    page.screenshot(path=str(path), full_page=True)
    return str(path.relative_to(ROOT))


def record(step: int, name: str, ok: bool, detail: str = "", screenshot: str = "", errs: list[str] | None = None):
    results.append(
        StepResult(
            step=step,
            name=name,
            status="PASS" if ok else "FAIL",
            detail=detail,
            screenshot=screenshot,
            console_errors=list(errs or []),
        )
    )
    mark = "PASS" if ok else "FAIL"
    line = f"[{mark}] Step {step}: {name}"
    if detail:
        line += f" -- {detail[:120]}"
    print(line)


def dismiss_overlays(page):
    """Close escalation modal / Responsible AI panel if they block clicks."""
    overlay = page.locator(".esc-overlay")
    if overlay.count() and overlay.first.is_visible():
        continue_btn = page.locator(".esc-modal").get_by_role("button", name="Continue chatting")
        if continue_btn.count():
            continue_btn.click(force=True)
        else:
            page.keyboard.press("Escape")
        page.wait_for_timeout(200)

    rai = page.locator(".rai-overlay")
    if rai.count() and rai.first.is_visible():
        page.keyboard.press("Escape")
        page.wait_for_timeout(200)


def pick_role(page, label: str):
    """Click a role tile. Tiles include label + description in accessible name."""
    dismiss_overlays(page)
    if "/$" not in page.url and not page.url.rstrip("/").endswith(":5173"):
        # Ensure we are on the landing role picker
        if page.locator(".role-tile").count() == 0:
            page.goto(BASE + "/", wait_until="networkidle")
    tile = page.locator(".role-tile").filter(has_text=re.compile(rf"^{re.escape(label)}$|^{re.escape(label)}\s", re.I))
    if tile.count() == 0:
        tile = page.locator("button.role-tile", has_text=label)
    tile.first.click()
    page.wait_for_load_state("networkidle")


def open_feature(page, title_pattern: str):
    """Open a feature from the hub when a role has multiple features."""
    page.wait_for_timeout(350)
    if "/hub" in page.url:
        card = page.locator("a.feature-card").filter(has_text=re.compile(title_pattern, re.I))
        card.first.click()
        page.wait_for_load_state("networkidle")


def switch_role(page):
    dismiss_overlays(page)
    link = page.get_by_role("link", name="Switch Role")
    if link.count() and link.first.is_visible():
        try:
            link.first.click(timeout=5000)
            page.wait_for_url(re.compile(r"/$"), timeout=5000)
        except Exception:
            page.goto(BASE + "/", wait_until="networkidle")
    else:
        page.goto(BASE + "/", wait_until="networkidle")
    page.wait_for_load_state("networkidle")
    page.locator(".role-tile").first.wait_for(timeout=8000)


def html5_drag(page, source_selector: str, target_selector: str):
    page.evaluate(
        """([srcSel, tgtSel]) => {
          const src = document.querySelector(srcSel);
          const tgt = document.querySelector(tgtSel);
          if (!src || !tgt) throw new Error('drag source/target not found: ' + srcSel + ' / ' + tgtSel);
          const sectionId = src.getAttribute('data-section-id') || '';
          const dt = new DataTransfer();
          dt.setData('text/plain', sectionId);
          const fire = (el, type) => {
            el.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }));
          };
          fire(src, 'dragstart');
          fire(tgt, 'dragenter');
          fire(tgt, 'dragover');
          fire(tgt, 'drop');
          fire(src, 'dragend');
        }""",
        [source_selector, target_selector],
    )


def run():
    global console_errors
    SHOT_DIR.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1400, "height": 900})
        page = context.new_page()
        page.set_default_timeout(15000)

        def on_console(msg):
            if msg.type == "error":
                console_errors.append(msg.text)

        def on_page_error(err):
            console_errors.append(f"PAGE_ERROR: {err}")

        page.on("console", on_console)
        page.on("pageerror", on_page_error)

        # Step 1
        try:
            console_errors = []
            page.goto(BASE + "/", wait_until="networkidle")
            pick_role(page, "Community Member")
            page.wait_for_url(re.compile(r"/homepage"), timeout=8000)
            assert "/homepage" in page.url, f"expected /homepage, got {page.url}"
            page.get_by_role("button", name=re.compile(r"Ask HCPS", re.I)).click()
            page.get_by_role("dialog", name=re.compile(r"HCPS chatbot", re.I)).wait_for()
            path = shot(page, "01-community-chat-open")
            record(1, "Community -> homepage -> open chat", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "01-FAIL")
            record(1, "Community -> homepage -> open chat", False, str(e), path, console_errors)

        # Step 2
        try:
            console_errors = []
            page.get_by_role("button", name="What's the dress code policy?").click()
            page.locator(".chat-bubble.ai").filter(has_text=re.compile(r"dress code", re.I)).wait_for(timeout=5000)
            page.get_by_role("button", name="How was this generated?").first.click()
            page.locator(".source-body").first.wait_for()
            assert page.locator(".src-chip").first.is_visible()
            assert page.locator(".src-excerpt").first.is_visible()
            path = shot(page, "02-dress-code-source")
            record(2, "Dress code Q&A + source panel", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "02-FAIL")
            record(2, "Dress code Q&A + source panel", False, str(e), path, console_errors)

        # Step 3
        try:
            console_errors = []
            page.get_by_label("Select language").select_option("es")
            page.wait_for_timeout(250)
            spanish = page.locator(".chat-bubble.ai").last.inner_text()
            assert "vestimenta" in spanish.lower(), spanish
            path = shot(page, "03-spanish-rerender")
            record(3, "Language switch -> Spanish", True, detail=spanish[:80], screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "03-FAIL")
            record(3, "Language switch -> Spanish", False, str(e), path, console_errors)

        # Step 4
        try:
            console_errors = []
            page.get_by_label("Select language").select_option("en")
            page.wait_for_timeout(150)
            page.get_by_role("button", name="Thumbs down").first.click()
            modal = page.locator(".esc-modal")
            modal.wait_for()
            assert modal.get_by_text(re.compile(r"speak with someone", re.I)).is_visible()
            # Scope to modal to avoid chat form Send button
            modal.get_by_role("button", name="Send", exact=True).click()
            page.locator(".toast").filter(has_text=re.compile(r"helpdesk@henrico|Sent to HCPS", re.I)).wait_for(timeout=4000)
            page.locator(".esc-overlay").wait_for(state="hidden", timeout=3000)
            # Close chat widget so it doesn't interfere with later navigation
            close_chat = page.get_by_role("button", name="Close chat")
            if close_chat.count() and close_chat.is_visible():
                close_chat.click()
            path = shot(page, "04-escalation-sent")
            record(4, "Thumbs-down -> escalation -> send", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "04-FAIL")
            record(4, "Thumbs-down -> escalation -> send", False, str(e), path, console_errors)
            dismiss_overlays(page)

        # Step 5
        try:
            console_errors = []
            switch_role(page)
            pick_role(page, "Student")
            open_feature(page, r"GAI Tutor")
            assert "/tutor" in page.url
            page.get_by_role("button", name="Solve 2x + 5 = 15").click()
            bubble = page.locator(".chat-bubble.ai").filter(has_text=re.compile(r"first step|isolate", re.I))
            bubble.wait_for(timeout=5000)
            text = bubble.inner_text().lower()
            assert "first step" in text or "isolate" in text
            # Socratic opener should not only state the final answer
            assert not (text.strip().startswith("x = 5") or text.strip() == "x = 5")
            # Tutor i18n: switch to Spanish mid-conversation
            page.get_by_label("Select language").select_option("es")
            page.wait_for_timeout(300)
            tutor_ai_es = page.locator(".chat-bubble.ai").filter(
                has_text=re.compile(r"primer paso|aislar", re.I)
            ).last.inner_text().lower()
            assert "primer paso" in tutor_ai_es or "aislar" in tutor_ai_es, tutor_ai_es
            assert "translation not available" not in tutor_ai_es
            page.get_by_role("button", name=re.compile(r"Restar 5|restar 5", re.I)).wait_for(timeout=3000)
            path = shot(page, "05-tutor-socratic")
            record(
                5,
                "Student tutor Socratic flow + Spanish chips",
                True,
                detail=tutor_ai_es[:80],
                screenshot=path,
                errs=console_errors,
            )
        except Exception as e:
            path = shot(page, "05-FAIL")
            record(5, "Student tutor Socratic flow", False, str(e), path, console_errors)

        # Step 6
        try:
            console_errors = []
            dismiss_overlays(page)
            page.get_by_role("link", name=re.compile(r"All features", re.I)).click()
            page.wait_for_url(re.compile(r"/hub"))
            open_feature(page, r"Academic.*Planner|Career Planner")
            page.wait_for_url(re.compile(r"/planner"))
            page.get_by_role("button", name="Science").click()
            page.get_by_role("button", name="Math").click()
            page.get_by_role("button", name="4-year college").click()
            page.get_by_role("button", name="Health").click()
            page.get_by_role("button", name="See my plan").click()
            page.get_by_role("heading", name="My Plan").wait_for()
            assert page.get_by_text(re.compile(r"Health Sciences|Career cluster|Recommended courses", re.I)).count() >= 1
            path = shot(page, "06-planner-summary")
            record(6, "Planner -> My Plan summary", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "06-FAIL")
            record(6, "Planner -> My Plan summary", False, str(e), path, console_errors)

        # Step 7
        try:
            console_errors = []
            switch_role(page)
            pick_role(page, "Teacher / Staff")
            page.wait_for_url(re.compile(r"/staff/insights"), timeout=8000)
            assert "/staff/insights" in page.url
            page.get_by_placeholder(re.compile(r"Alex Rivera", re.I)).fill("Alex")
            page.get_by_role("button", name=re.compile(r"Alex Rivera", re.I)).click()
            page.get_by_text(re.compile(r"Early-warning", re.I)).wait_for()
            page.get_by_role("button", name=re.compile(r"Generate Suggested Intervention", re.I)).click()
            page.locator("h3").filter(has_text=re.compile(r"Suggested intervention plan", re.I)).wait_for()
            assert page.locator(".intervention-list li").count() >= 2
            assert page.locator(".intervention-citation").count() >= 1
            path = shot(page, "07-staff-intervention")
            record(7, "Teacher search -> intervention plan", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "07-FAIL")
            record(7, "Teacher search -> intervention plan", False, str(e), path, console_errors)

        # Step 8
        try:
            console_errors = []
            switch_role(page)
            pick_role(page, "Parent / Guardian")
            open_feature(page, r"Family Support")
            assert "/family/support" in page.url
            page.get_by_role("button", name=re.compile(r"Tieng Viet|Tiếng Việt", re.I)).click()
            page.get_by_role("heading", name=re.compile(r"Hỗ trợ gia đình|Ho tro gia dinh", re.I)).wait_for()
            page.get_by_role("button", name="Academic").click()
            page.get_by_role("button", name="Homework help").click()
            page.get_by_role("button", name=re.compile(r"Xem tài nguyên|See resources", re.I)).click()
            page.get_by_role("heading", name=re.compile(r"Tài nguyên|Suggested resources", re.I)).wait_for()
            assert page.locator(".resource-card").count() >= 2
            path = shot(page, "08-family-vietnamese")
            record(8, "Parent family intake (Vietnamese)", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "08-FAIL")
            record(8, "Parent family intake (Vietnamese)", False, str(e), path, console_errors)

        # Step 9
        try:
            console_errors = []
            switch_role(page)
            pick_role(page, "Building Administrator")
            open_feature(page, r"Master Schedule")
            assert "/schedule" in page.url
            page.get_by_role("button", name=re.compile(r"Auto-Generate Draft Schedule", re.I)).click()
            page.locator(".conflict-banner").wait_for()
            banner = page.locator(".conflict-banner").inner_text()
            assert re.search(r"2 conflicts?", banner, re.I), banner
            assert page.locator("tr.conflict").count() == 2
            html5_drag(page, "tr.conflict", ".drop-slot")
            page.wait_for_timeout(400)
            remaining = page.locator("tr.conflict").count()
            assert remaining == 1, f"expected 1 conflict after resolve, got {remaining}"
            assert page.locator("tr.resolved").count() >= 1
            path = shot(page, "09-schedule-conflict-resolved")
            record(9, "Schedule auto-gen + resolve 1 conflict", True, detail=f"remaining={remaining}", screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "09-FAIL")
            record(9, "Schedule auto-gen + resolve 1 conflict", False, str(e), path, console_errors)

        # Step 10
        try:
            console_errors = []
            dismiss_overlays(page)
            page.get_by_role("link", name=re.compile(r"Data Analysis", re.I)).click()
            page.wait_for_url(re.compile(r"/schedule/analysis"))
            page.get_by_text("Total Enrollment").wait_for()
            assert page.locator(".kpi-tile").count() >= 4
            assert page.locator(".recharts-surface").count() >= 1
            path = shot(page, "10-data-analysis")
            record(10, "Data Analysis KPIs + charts", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "10-FAIL")
            record(10, "Data Analysis KPIs + charts", False, str(e), path, console_errors)

        # Step 11
        try:
            console_errors = []
            switch_role(page)
            pick_role(page, "Division Leader")
            open_feature(page, r"Division Decision Support")
            assert "/leader/query" in page.url
            page.get_by_label("Select language").select_option("en")
            page.wait_for_timeout(200)
            page.get_by_role("button", name="Why are 8th-grade math scores declining?").click()
            page.locator(".chat-bubble.ai").filter(
                has_text=re.compile(r"division-wide|specific school", re.I)
            ).wait_for(timeout=5000)
            page.get_by_role("button", name="Division-wide").click()
            page.locator(".root-cause").wait_for(timeout=5000)
            assert page.locator(".root-cause").get_by_role("heading", name="Root-cause analysis").is_visible()
            assert page.locator(".root-cause .recharts-surface").count() >= 1
            assert page.locator(".factor-list li").count() >= 3
            path = shot(page, "11-root-cause")
            record(11, "Division leader root-cause output", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "11-FAIL")
            record(11, "Division leader root-cause output", False, str(e), path, console_errors)

        # Step 12
        try:
            console_errors = []
            dismiss_overlays(page)
            page.get_by_role("link", name="Analytics").first.click()
            page.wait_for_url(re.compile(r"/analytics"))
            page.get_by_text("Analytics & Audit").wait_for()
            page.locator(".filter-bar select").nth(1).select_option(label="Community Member")
            page.wait_for_timeout(250)
            rows_after = page.locator(".data-table tbody tr").count()
            assert rows_after >= 1, "filtered table empty unexpectedly"
            page.get_by_role("button", name=re.compile(r"^Export$", re.I)).click()
            page.get_by_role("button", name="CSV").click()
            page.locator(".toast").filter(
                has_text=re.compile(r"CSV", re.I)
            ).wait_for(timeout=8000)
            path = shot(page, "12-analytics-export")
            record(12, "Analytics filter + export toast", True, detail=f"rows={rows_after}", screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "12-FAIL")
            record(12, "Analytics filter + export toast", False, str(e), path, console_errors)

        # Step 13 — Arabic RTL smoke
        try:
            console_errors = []
            switch_role(page)
            pick_role(page, "Community Member")
            page.get_by_role("button", name=re.compile(r"Ask HCPS", re.I)).click()
            page.get_by_label("Select language").select_option("ar")
            page.wait_for_timeout(300)
            widget = page.locator(".chat-widget")
            assert widget.get_attribute("dir") == "rtl", widget.get_attribute("dir")
            path = shot(page, "13-arabic-rtl")
            record(13, "UC1 Arabic RTL layout", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "13-FAIL")
            record(13, "UC1 Arabic RTL layout", False, str(e), path, console_errors)

        # Step 14 — Review queue triage
        try:
            console_errors = []
            dismiss_overlays(page)
            switch_role(page)
            pick_role(page, "Building Administrator")
            page.get_by_role("link", name="Analytics").first.click()
            page.get_by_role("tab", name=re.compile(r"Review queue", re.I)).click()
            page.locator(".review-item").first.wait_for()
            under_review = page.get_by_role("button", name=re.compile(r"Mark under review", re.I))
            if under_review.count():
                under_review.first.click()
            path = shot(page, "14-review-queue")
            record(14, "Admin review queue triage", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "14-FAIL")
            record(14, "Admin review queue triage", False, str(e), path, console_errors)

        # Step 15 — No banned debug strings on landing/admin
        try:
            console_errors = []
            page.goto(BASE + "/", wait_until="networkidle")
            landing_text = page.locator(".landing").inner_text().lower()
            banned = ["interview prototype", "mock sso", "ui-only for the demo", "gai-prototype v1.0 (mock)"]
            found = [b for b in banned if b in landing_text]
            assert not found, f"banned strings on landing: {found}"
            path = shot(page, "15-no-debug-strings")
            record(15, "Landing free of debug/mock strings", True, screenshot=path, errs=console_errors)
        except Exception as e:
            path = shot(page, "15-FAIL")
            record(15, "Landing free of debug/mock strings", False, str(e), path, console_errors)

        browser.close()

    passed = sum(1 for r in results if r.status == "PASS")
    failed = sum(1 for r in results if r.status == "FAIL")
    summary = {
        "ran_at": datetime.now().isoformat(timespec="seconds"),
        "base_url": BASE,
        "passed": passed,
        "failed": failed,
        "total": len(results),
        "steps": [r.__dict__ for r in results],
    }
    REPORT_PATH.write_text(json.dumps(summary, indent=2), encoding="utf-8")

    print("\n========== E2E SUMMARY ==========")
    print(f"Passed: {passed}/{len(results)}")
    print(f"Failed: {failed}/{len(results)}")
    for r in results:
        print(f"  {r.status:4}  {r.step:2}. {r.name}")
        if r.status == "FAIL" and r.detail:
            print(f"         -> {r.detail.splitlines()[0][:160]}")
        if r.console_errors:
            print(f"         console: {r.console_errors[:2]}")
    print(f"Screenshots: {SHOT_DIR}")
    print(f"Report:      {REPORT_PATH}")
    print("=================================")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    try:
        sys.exit(run())
    except Exception:
        traceback.print_exc()
        sys.exit(2)
