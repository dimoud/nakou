#!/usr/bin/env python3
"""Μετά το prerender.py: βγάζει ό,τι ανήκει στο (μελλοντικό) πακέτο SEO —
JSON-LD. Χρήση: python3 _xoris_seo.py   (μέσα στον φάκελο)"""
import re, pathlib
here = pathlib.Path(__file__).resolve().parent
for p in [here / 'index.html', here / 'en' / 'index.html']:
    if p.exists():
        h = p.read_text(encoding='utf-8')
        h = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', '', h, flags=re.S)
        p.write_text(h, encoding='utf-8')
# sitemap.xml και robots.txt μένουν από 17/12/2026 (Search Console). Εκτός μένει το JSON-LD.
# Οι βοηθητικές σελίδες δεν παίρνουν μενού/υποσέλιδο (το prerender τους τα βάζει). Πηγή τους: _selides/
for n in ('rantevou', 'diaxeirisi', 'aporrito'):
    (here / n).mkdir(exist_ok=True)
    (here / n / 'index.html').write_bytes((here / '_selides' / (n + '.html')).read_bytes())
# Αποτύπωμα περιεχομένου σε κάθε δικό μας .js/.css: μετά από ανέβασμα, κανένας δεν τρέχει μισά παλιά και μισά νέα αρχεία από τη μνήμη του περιηγητή
import hashlib
def v(m):
    f = here / m.group(3)
    return m.group(0) if not f.exists() else f'{m.group(1)}{m.group(2)}{m.group(3)}?v={hashlib.sha256(f.read_bytes()).hexdigest()[:8]}"'
for p in [here / 'index.html', here / 'en' / 'index.html'] + [here / n / 'index.html' for n in ('rantevou', 'diaxeirisi', 'aporrito')]:
    h = p.read_text(encoding='utf-8')
    p.write_text(re.sub(r'((?:src|href)=")((?:\.\./)?)([\w-]+\.(?:js|css))(?:\?v=\w+)?"', v, h), encoding='utf-8')
print('Χωρίς JSON-LD, με αποτύπωμα αρχείων.')
