"""Builds src/features/countries/places.json from scripts/places.txt.

For every listed Wikipedia article it looks up the address of the article's lead photo.
Run again after editing places.txt:  python3 scripts/fetch-places.py
"""
import json, re, time, urllib.error, urllib.parse, urllib.request

rows = [line.split('|') for line in open('scripts/places.txt', encoding='utf-8').read().split('\n') if line]
titles = sorted({t for r in rows for t in r[1:]})
skip = re.compile(r'(flag|map|locator|location|coat_of_arms|emblem|seal_of|orthographic)|\.svg', re.I)
photos = {}
for i in range(0, len(titles), 40):
    batch = titles[i:i + 40]
    query = urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'redirects': 1, 'prop': 'pageimages',
        'piprop': 'thumbnail|name', 'pithumbsize': 960, 'pilimit': 50, 'titles': '|'.join(batch),
    })
    request = urllib.request.Request('https://en.wikipedia.org/w/api.php?' + query,
                                     headers={'User-Agent': 'PassportStudentApp/1.0'})
    data = None
    while data is None:
        try:
            data = json.load(urllib.request.urlopen(request, timeout=90))['query']
        except urllib.error.HTTPError as error:
            if error.code != 429:
                raise
            wait = int(error.headers.get('Retry-After') or 30)
            print('rate limited, waiting', wait, flush=True)
            time.sleep(wait)
    renamed = {m['from']: m['to'] for key in ('normalized', 'redirects') for m in data.get(key, [])}
    pages = {p['title']: p for p in data['pages'].values()}
    for title in batch:
        final = title
        while final in renamed:
            final = renamed[final]
        page = pages.get(final, {})
        if 'thumbnail' in page and not skip.search(page.get('pageimage', '')):
            photos[title] = {
                'name': re.sub(r' \(.*?\)$', '', title).split(', ')[0],
                'url': page['thumbnail']['source'].split('?')[0],
                'page': 'https://en.wikipedia.org/wiki/' + urllib.parse.quote(final.replace(' ', '_')),
            }
    time.sleep(3)

result = {code: [photos[t] for t in names if t in photos] for code, *names in rows}
with open('src/features/countries/places.json', 'w', encoding='utf-8') as out:
    json.dump(result, out, ensure_ascii=False, separators=(',', ':'))
print('countries', len(result), 'photos', sum(map(len, result.values())))
print('none:', [c for c, v in result.items() if not v])
print('missed:', [t for t in titles if t not in photos])
