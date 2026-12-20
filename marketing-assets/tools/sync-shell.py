#!/usr/bin/env python3
"""Copy the shared site header and footer into every page in public/.

The header, menus and footer are static HTML in each page so crawlers see the
navigation. Their single source is marketing-assets/shell/{header,footer}.html.
Edit those, then run:

    python3 marketing-assets/tools/sync-shell.py          # rewrite pages
    python3 marketing-assets/tools/sync-shell.py --check  # exit 1 if a page is stale

Each page marks where the shell goes with
    <!-- shell:header --> ... <!-- /shell:header -->
    <!-- shell:footer --> ... <!-- /shell:footer -->
A page with a sign-up form (id="join") gets "Join the waitlist" buttons that
scroll to it; every other page links to the homepage form (/#signup).
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
SHELL = ROOT / 'marketing-assets' / 'shell'
PUBLIC = ROOT / 'public'


def block(name, body):
    return f'<!-- shell:{name} -->\n{body.rstrip()}\n<!-- /shell:{name} -->'


def render(page, header, footer):
    if 'id="join"' in page:
        header = header.replace('href="/#signup"', 'href="#join"')
    for name, body in (('header', header), ('footer', footer)):
        pattern = re.compile(rf'<!-- shell:{name} -->.*?<!-- /shell:{name} -->', re.S)
        if len(pattern.findall(page)) != 1:
            raise SystemExit(f'expected exactly one shell:{name} block')
        page = pattern.sub(lambda _: block(name, body), page)
    return page


def main():
    check = '--check' in sys.argv
    header = (SHELL / 'header.html').read_text()
    footer = (SHELL / 'footer.html').read_text()
    stale = []
    for path in sorted(PUBLIC.rglob('*.html')):
        page = path.read_text()
        if '<!-- shell:header -->' not in page:
            print(f'skip (no markers): {path.relative_to(ROOT)}')
            continue
        try:
            new = render(page, header, footer)
        except SystemExit as e:
            raise SystemExit(f'{path.relative_to(ROOT)}: {e}')
        if new != page:
            stale.append(path)
            if not check:
                path.write_text(new)
    for path in stale:
        print(('stale: ' if check else 'updated: ') + str(path.relative_to(ROOT)))
    if check and stale:
        sys.exit(1)


if __name__ == '__main__':
    main()
