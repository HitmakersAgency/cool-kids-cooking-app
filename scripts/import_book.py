"""Refresh src/data/book.json from the cookbook build.

The cookbook sources live in the project's cooking-guide folder (src/*.md, school/0-skills.md).
Run tools/build_app.py there first; it writes app/data.json. Then:

    python3 scripts/import_book.py path/to/cooking-guide/app/data.json
"""
import html, json, os, sys

def unescape(x):
    if isinstance(x, str): return html.unescape(x)
    if isinstance(x, list): return [unescape(i) for i in x]
    if isinstance(x, dict): return {k: unescape(v) for k, v in x.items()}
    return x

src = sys.argv[1]
out = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'book.json')
data = unescape(json.load(open(src, encoding='utf-8')))
json.dump(data, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f"{len(data['recipes'])} recipes, {len(data['school']['skills'])} skills -> {out}")
