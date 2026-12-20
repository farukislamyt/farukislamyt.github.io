#!/usr/bin/env python3
"""Build the portfolio as crawler-ready static HTML for GitHub Pages."""
from pathlib import Path
import json
import re
import shutil
import sys

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "_site"
PAGES = [
    "index.html", "profile.html", "expertise.html", "experience.html",
    "education.html", "skills.html", "career.html", "contact.html", "online.html",
]
BASE = "https://farukislamyt.github.io/"
PERSON = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Faruk Islam",
    "url": BASE,
    "image": BASE + "assets/Faruk%20Islam.png",
    "jobTitle": "Officer – Store & Inventory",
    "worksFor": {"@type": "Organization", "name": "ALLEX FURNITURE"},
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dhaka",
        "addressCountry": "BD",
    },
    "email": "farukislamyt@gmail.com",
    "sameAs": [
        "https://www.facebook.com/FarukislamYT/",
        "https://www.youtube.com/@FarukislamYT",
        "https://github.com/farukislamyt/",
        "https://farukislamyt.blogspot.com/",
    ],
}
WEBSITE = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Faruk Islam",
    "url": BASE,
    "inLanguage": "en",
    "author": {"@type": "Person", "name": "Faruk Islam", "url": BASE},
}

def fail(message):
    print("BUILD ERROR:", message, file=sys.stderr)
    raise SystemExit(1)

def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    for item in ROOT.iterdir():
        if item.name in {".git", ".github", "_site", "node_modules", "__pycache__"}:
            continue
        destination = OUT / item.name
        if item.is_dir():
            shutil.copytree(item, destination)
        elif item.name != "build.py":
            shutil.copy2(item, destination)

    header = (ROOT / "components/header.html").read_text(encoding="utf-8")
    navigation = (ROOT / "components/navigation.html").read_text(encoding="utf-8")
    footer = (ROOT / "components/footer.html").read_text(encoding="utf-8")

    seen_titles = set()
    for page in PAGES:
        path = OUT / page
        html = path.read_text(encoding="utf-8")
        if 'id="site-header"' not in html or 'id="site-footer"' not in html:
            fail(f"{page}: shared component mount point missing")
        title_match = re.search(r"<title>([^<]+)</title>", html, re.I)
        if not title_match:
            fail(f"{page}: title missing")
        normalized_title = re.sub(r"\\s+", " ", title_match.group(1)).strip().lower()
        if normalized_title in seen_titles:
            fail(f"{page}: duplicate page title")
        seen_titles.add(normalized_title)
        if len(re.sub(r"<[^>]+>", "", title_match.group(1))) > 60:
            print(f"SEO WARNING: {page}: title exceeds 60 characters", file=sys.stderr)
        if not re.search(r"<h1\\b[^>]*>", html, re.I):
            fail(f"{page}: primary H1 heading missing")
        if len(re.findall(r"<h1\\b", html, re.I)) != 1:
            fail(f"{page}: expected exactly one H1 heading")
        if not re.search(r'<meta name="description" content="[^"]+"', html, re.I):
            fail(f"{page}: meta description missing")
        if not re.search(r'<link rel="canonical" href="https://farukislamyt\.github\.io/', html, re.I):
            fail(f"{page}: canonical URL missing")

        current = page
        nav = re.sub(
            r'<a href="([^"]+)">',
            lambda match: (
                f'<a href="{match.group(1)}" aria-current="page" class="active">'
                if match.group(1).split("/")[-1] == current
                else match.group(0)
            ),
            navigation,
        )
        complete_header = header.replace("<!-- SITE_NAVIGATION -->", nav)
        html = html.replace('<div id="site-header"></div>', complete_header)
        html = html.replace('<div id="site-footer"></div>', footer)
        html = re.sub(
            r'<script src="js/components\.js" defer></script>\s*',
            "",
            html,
            flags=re.I,
        )

        # The homepage already contains its Person entity. Other pages receive
        # the same identity graph so every landing page has consistent context.
        if page != "index.html":
            person_json = json.dumps(PERSON, ensure_ascii=False, separators=(",", ":"))
            html = html.replace(
                "</head>",
                f'<script type="application/ld+json">{person_json}</script>\n</head>',
                1,
            )
        if page == "index.html":
            website_json = json.dumps(WEBSITE, ensure_ascii=False, separators=(",", ":"))
            html = html.replace(
                "</head>",
                f'<script type="application/ld+json">{website_json}</script>\n</head>',
                1,
            )

        if 'id="site-header"' in html or 'id="site-footer"' in html:
            fail(f"{page}: component placeholder remains in published HTML")
        if "js/components.js" in html:
            fail(f"{page}: runtime component loader remains in published HTML")
        if 'id="main-nav"' not in html or 'class="site-footer"' not in html:
            fail(f"{page}: static navigation or footer was not generated")
        path.write_text(html, encoding="utf-8")

    print(f"Built {len(PAGES)} static component pages plus standalone resume into _site/")

if __name__ == "__main__":
    main()
