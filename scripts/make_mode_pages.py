"""Explore and Archive have their own pages, copies of the daily's index.html that start in their mode.
Run after any change to index.html (file versions included):  python scripts/make_mode_pages.py
Live: index.html -> explore/index.html, archive/index.html.  Test: globe/index.html -> globe/explore/, globe/archive/."""
import re, sys
PAGES = {
    'explore': ('Energle – Explore every country’s electricity on a globe', 'Explore every country’s electricity and energy on a globe: its mix, trade flows, groups like the EU or OPEC, and clue cards.'),
    'archive': ('Energle – Archive: every past puzzle', 'Every past Energle puzzle, ready to replay. Replays never count in your stats or on the leaderboard.'),
}
def make(src, out_dir, url_root, test):
    s = open(src, encoding='utf-8').read()
    for page, (title, desc) in PAGES.items():
        t = s
        if '<base href="/"' not in t:      # the copies live one folder down: their relative paths still point at the site root
            t = t.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <base href="/" />', 1)
        if not test:
            t = re.sub(r'<title>[^<]*</title>', '<title>' + title + '</title>', t, count=1)
            t = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + desc, t, count=1)
            for tag in ('og:title', 'twitter:title'):
                t = re.sub(r'(<meta (?:property|name)="' + tag + '" content=")[^"]*', r'\g<1>' + title, t, count=1)
            t = t.replace('<link rel="canonical" href="https://energle.org/" />', '<link rel="canonical" href="https://energle.org/' + page + '/" />')
            t = t.replace('<meta property="og:url" content="https://energle.org/" />', '<meta property="og:url" content="https://energle.org/' + page + '/" />')
            t = re.sub(r'<script type="application/ld\+json">.*?</script>\n?\s*', '', t, count=1, flags=re.S)   # the site's description stays on the home page
            t = t.replace('<script>window.GLOBE_PAGE = true;', '<script>window.ENERGLE_PAGE = \'' + page + '\'; window.GLOBE_PAGE = true;', 1)
        else:
            t = re.sub(r'<title>[^<]*</title>', '<title>Energle – ' + page.capitalize() + ' (test)</title>', t, count=1)
            t = t.replace('window.ENERGLE_TEST = true;', 'window.ENERGLE_TEST = true; window.ENERGLE_PAGE = \'' + page + '\';', 1)
        assert "ENERGLE_PAGE = '" + page + "'" in t, page
        import os; os.makedirs(out_dir + page, exist_ok=True)
        open(out_dir + page + '/index.html', 'w', encoding='utf-8').write(t)
        print('wrote', out_dir + page + '/index.html')
make('index.html', '', '/', False)
make('globe/index.html', 'globe/', '/globe/', True)
