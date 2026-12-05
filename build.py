"""Builds the site from src/.

  index.html     standalone page for any static host (open it locally or upload with assets/)
  artifact.html  the same page without the document wrapper, for the claude.ai preview
"""
from pathlib import Path
import json

root = Path(__file__).parent
shell = (root / "src/shell.html").read_text()
css = (root / "src/tokens.css").read_text() + (root / "src/styles.css").read_text() + "\n" + (root / "src/hfa.css").read_text() + "\n" + (root / "src/hfk.css").read_text() + "\n" + (root / "src/hft.css").read_text() + "\n" + (root / "src/va.css").read_text() + "\n" + (root / "src/swiss.css").read_text()
js = ((root / "src/analytics.js").read_text() + "\n" + "const HFA_HTML = " + json.dumps((root / "src/hfa.html").read_text()).replace("</", "<\\/") + ";\n"
      + "const HFK_HTML = " + json.dumps((root / "src/hfk.html").read_text()).replace("</", "<\\/") + ";\n"
      + "const HFT_HTML = " + json.dumps((root / "src/hft.html").read_text()).replace("</", "<\\/") + ";\n"
      + (root / "src/hfk-hft.js").read_text() + "\n"
      + (root / "src/hfa.js").read_text() + "\n" + (root / "src/pricing-figs.js").read_text() + "\n" + (root / "src/content.js").read_text() + "\n" + (root / "src/va.js").read_text()) + "\n" + (root / "src/chat.js").read_text() + "\n" + (root / "src/covers.js").read_text() + "\n" + (root / "src/app.js").read_text()

# fingerprint every image so updated files get new URLs (they're cached for a year)
import hashlib, re
asset_v = {str(f.relative_to(root / "assets/img")): hashlib.md5(f.read_bytes()).hexdigest()[:8]
           for f in (root / "assets/img").rglob("*") if f.is_file()}
js = "const ASSET_V = " + json.dumps(asset_v) + ";\n" + js
page = shell.replace("/*CSS*/", css).replace("/*JS*/", js)
# literal image paths in the page (chat photo, CSS backgrounds) get the same fingerprint
page = re.sub(r"assets/img/([\w./-]+?\.(?:webp|png|svg|gif|jpe?g))(?![\w?])",
              lambda m: m.group(0) + ("?v=" + asset_v[m.group(1)] if m.group(1) in asset_v else ""), page)
head, body = page.split("<!--BODY-->")

import shutil
dist = root / "dist"
if dist.exists():
    shutil.rmtree(dist)
(dist / "assets").mkdir(parents=True)
shutil.copytree(root / "assets", dist / "assets", dirs_exist_ok=True)
doc = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
       '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
       + head + "</head>\n<body>\n" + body + "</body>\n</html>\n")
(dist / "index.html").write_text(doc)
# search engines: robots.txt and a sitemap of every page
import datetime
ids = re.findall(r"^  id: '([a-z0-9-]+)', cat:", (root / "src/content.js").read_text(), re.M)
pages = ["", "about", "resume", "ai-assistant"] + ids
today = datetime.date.today().isoformat()
(dist / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>https://haleycloyd.com/{p}</loc><lastmod>{today}</lastmod></url>\n" for p in pages) + "</urlset>\n")
(dist / "robots.txt").write_text("User-agent: *\nAllow: /\n\nSitemap: https://haleycloyd.com/sitemap.xml\n")
# Cloudflare Pages reads this for cache headers
(dist / "_headers").write_text("/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n")
(root / "artifact.html").write_text(head + body)
print("built dist/index.html and artifact.html")
