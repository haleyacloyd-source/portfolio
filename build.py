"""Builds the site from src/.

  index.html     standalone page for any static host (open it locally or upload with assets/)
  artifact.html  the same page without the document wrapper, for the claude.ai preview
"""
from pathlib import Path
import json

root = Path(__file__).parent
shell = (root / "src/shell.html").read_text()
css = (root / "src/tokens.css").read_text() + (root / "src/styles.css").read_text() + "\n" + (root / "src/hfa.css").read_text() + "\n" + (root / "src/hfk.css").read_text() + "\n" + (root / "src/hft.css").read_text() + "\n" + (root / "src/va.css").read_text() + "\n" + (root / "src/swiss.css").read_text()
js = ("const HFA_HTML = " + json.dumps((root / "src/hfa.html").read_text()).replace("</", "<\\/") + ";\n"
      + "const HFK_HTML = " + json.dumps((root / "src/hfk.html").read_text()).replace("</", "<\\/") + ";\n"
      + "const HFT_HTML = " + json.dumps((root / "src/hft.html").read_text()).replace("</", "<\\/") + ";\n"
      + (root / "src/hfk-hft.js").read_text() + "\n"
      + (root / "src/hfa.js").read_text() + "\n" + (root / "src/content.js").read_text() + "\n" + (root / "src/va.js").read_text()) + "\n" + (root / "src/chat.js").read_text() + "\n" + (root / "src/app.js").read_text()

page = shell.replace("/*CSS*/", css).replace("/*JS*/", js)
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
# Cloudflare Pages (and Netlify) read this for cache headers
(dist / "_headers").write_text("/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n")
(root / "artifact.html").write_text(head + body)
print("built dist/index.html and artifact.html")
