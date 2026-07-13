"""
HCPS GAI Prototype — responsive layout audit (Playwright).

Re-run:
  cd hcps-gai-prototype
  npm run dev          # in another terminal
  npm run test:responsive

Screenshots -> screenshots/responsive/{viewport}/{route}.png
Report      -> screenshots/responsive/report.json
"""

from __future__ import annotations

import json
import re
import sys
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:5173"
ROOT = Path(__file__).resolve().parent.parent
SHOT_ROOT = ROOT / "screenshots" / "responsive"
REPORT_PATH = SHOT_ROOT / "report.json"

VIEWPORTS = {
    "macbookAir13": {"width": 1440, "height": 900, "device_scale_factor": 2},
    "macbookPro14": {"width": 1512, "height": 982, "device_scale_factor": 2},
    "macbookPro16": {"width": 1728, "height": 1117, "device_scale_factor": 2},
    "windowsLaptop": {"width": 1366, "height": 768, "device_scale_factor": 1},
    "windowsDesktop": {"width": 1920, "height": 1080, "device_scale_factor": 1},
    "ipadLandscape": {"width": 1180, "height": 820, "device_scale_factor": 2},
    "narrow900": {"width": 900, "height": 700, "device_scale_factor": 1},
    "mobile390": {"width": 390, "height": 844, "device_scale_factor": 3},
}

ROLE_ROUTES = [
    ("landing", None, ["/"]),
    ("Community Member", "Community Member", ["/homepage"]),
    ("Student", "Student", ["/hub", "/tutor", "/planner"]),
    ("Parent", "Parent", ["/hub", "/family/support", "/homepage"]),
    ("Teacher", "Teacher", ["/staff/insights"]),
    (
        "Building Administrator",
        "Building Administrator",
        ["/schedule", "/schedule/analysis", "/analytics"],
    ),
    ("Division Leader", "Division Leader", ["/leader/query", "/analytics"]),
]


@dataclass
class AuditResult:
    viewport: str
    route: str
    role: str
    status: str
    issues: list[str] = field(default_factory=list)
    screenshot: str = ""


results: list[AuditResult] = []


def pick_role(page, label: str):
    page.goto(BASE + "/", wait_until="networkidle")
    tile = page.locator(".role-tile").filter(
        has_text=re.compile(rf"^{re.escape(label)}$|^{re.escape(label)}\s", re.I)
    )
    if tile.count() == 0:
        tile = page.locator("button.role-tile", has_text=label)
    tile.first.click()
    page.wait_for_load_state("networkidle")


def route_slug(route: str) -> str:
    return route.strip("/").replace("/", "_") or "landing"


def check_layout(page) -> list[str]:
    """Return list of layout issue descriptions."""
    issues: list[str] = []

    metrics = page.evaluate(
        """() => {
          const doc = document.documentElement;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const overflowX = doc.scrollWidth > doc.clientWidth + 1;
          const overflowY = doc.scrollHeight > doc.clientHeight + 1;

          const offenders = [];
          const skip = new Set(['SCRIPT', 'STYLE', 'HEAD', 'META', 'LINK', 'NOSCRIPT']);
          const nodes = document.querySelectorAll('body *');
          for (const el of nodes) {
            if (skip.has(el.tagName)) continue;
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') continue;
            const rect = el.getBoundingClientRect();
            if (rect.width < 2 || rect.height < 2) continue;
            if (rect.right > vw + 2) {
              const cls = el.className && typeof el.className === 'string'
                ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.')
                : el.tagName.toLowerCase();
              offenders.push({
                selector: cls,
                right: Math.round(rect.right),
                vw,
              });
            }
          }

          const clipped = [];
          const textTargets = document.querySelectorAll(
            '.hero h1, .hero p, .page-title, .page-subtitle, .breadcrumbs-list, .use-case-badge'
          );
          for (const el of textTargets) {
            const style = window.getComputedStyle(el);
            if (style.display === 'none') continue;
            if (el.scrollWidth > el.clientWidth + 2) {
              clipped.push({
                selector: el.className || el.tagName,
                scroll: el.scrollWidth,
                client: el.clientWidth,
              });
            }
          }

          return { overflowX, overflowY, vw, vh, offenders: offenders.slice(0, 8), clipped: clipped.slice(0, 8) };
        }"""
    )

    if metrics["overflowX"]:
        issues.append(
            f"Horizontal page overflow (scrollWidth > clientWidth) at {metrics['vw']}px"
        )

    for item in metrics["offenders"]:
        issues.append(
            f"Element {item['selector']} extends past viewport (right={item['right']}, vw={item['vw']})"
        )

    for item in metrics["clipped"]:
        issues.append(
            f"Clipped text on {item['selector']} (scroll {item['scroll']} > client {item['client']})"
        )

    return issues


def audit_route(page, viewport_name: str, role_label: str | None, route: str) -> AuditResult:
    slug = route_slug(route)
    shot_dir = SHOT_ROOT / viewport_name
    shot_dir.mkdir(parents=True, exist_ok=True)
    shot_path = shot_dir / f"{slug}.png"

    if route == "/":
        page.goto(BASE + "/", wait_until="networkidle")
    else:
        if role_label:
            pick_role(page, role_label)
        page.goto(BASE + route, wait_until="networkidle")

    page.wait_for_timeout(400)
    issues = check_layout(page)
    page.screenshot(path=str(shot_path), full_page=True)

    rel_shot = str(shot_path.relative_to(ROOT))
    status = "PASS" if not issues else "FAIL"
    result = AuditResult(
        viewport=viewport_name,
        route=route,
        role=role_label or "none",
        status=status,
        issues=issues,
        screenshot=rel_shot,
    )
    results.append(result)
    mark = "PASS" if status == "PASS" else "FAIL"
    print(f"[{mark}] {viewport_name} | {route} | {role_label or 'landing'}")
    for issue in issues:
        print(f"       - {issue}")
    return result


def run():
    SHOT_ROOT.mkdir(parents=True, exist_ok=True)
    results.clear()

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        for vp_name, vp in VIEWPORTS.items():
            context = browser.new_context(
                viewport={"width": vp["width"], "height": vp["height"]},
                device_scale_factor=vp.get("device_scale_factor", 1),
            )
            page = context.new_page()
            page.set_default_timeout(20000)

            for _label, role, routes in ROLE_ROUTES:
                for route in routes:
                    try:
                        audit_route(page, vp_name, role, route)
                    except Exception as exc:
                        results.append(
                            AuditResult(
                                viewport=vp_name,
                                route=route,
                                role=role or "none",
                                status="ERROR",
                                issues=[str(exc)],
                            )
                        )
                        print(f"[ERROR] {vp_name} | {route} — {exc}")

            context.close()

        browser.close()

    passed = sum(1 for r in results if r.status == "PASS")
    failed = sum(1 for r in results if r.status == "FAIL")
    errors = sum(1 for r in results if r.status == "ERROR")

    report = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "base_url": BASE,
        "summary": {"pass": passed, "fail": failed, "error": errors, "total": len(results)},
        "results": [asdict(r) for r in results],
    }
    REPORT_PATH.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"\nReport: {REPORT_PATH.relative_to(ROOT)}")
    print(f"Summary: {passed} pass, {failed} fail, {errors} error / {len(results)} total")

    return 0 if failed == 0 and errors == 0 else 1


if __name__ == "__main__":
    sys.exit(run())
