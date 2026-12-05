"""Ember's yearly electricity data -> data/energle_data.json (the game's mixes).

Since Dec 2026 Ember publishes one row per area, year and source, with metrics as columns:
  https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_yearly_global.csv
Generation by source, 'Net imports' and 'Demand' are rows (TWh in 'Generation (TWh)'); the power sector's carbon
intensity is on the 'Total generation' row. Demand per capita is no longer published: it is demand / population, the
population from the World Bank (SP.POP.TOTL), or, if that is unreachable, the population implied by the figures already
published (demand / demand per capita), carried forward.

Safe by design: country names are kept from the published file (the game keys on them), and nothing is written if the
result covers fewer than 90% of the countries already published.
Usage: python scripts/refresh_data.py ember.csv [--check]   (--check: report what would change, write nothing)"""
import json, sys
import pandas as pd

SRC = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'ember.csv'
CHECK = '--check' in sys.argv
OUT = 'data/energle_data.json'
SOURCES = {'Coal': 'Coal', 'Gas': 'Gas', 'Nuclear': 'Nuclear', 'Hydro': 'Hydro', 'Wind': 'Wind', 'Solar': 'Solar',
           'Bioenergy': 'Bioenergy', 'Other renewables': 'Other Renewables', 'Other fossil': 'Other Fossil'}

old = json.load(open(OUT))
old_c = {k: v for k, v in old.items() if not k.startswith('__')}
name_of = {v['iso3']: k for k, v in old_c.items()}            # the game's names, by ISO3
coords = {v['iso3']: (v['lat'], v['lng']) for v in old_c.values()}

df = pd.read_csv(SRC, low_memory=False)
need = {'Area', 'ISO 3 code', 'Year', 'Area type', 'Electricity source', 'Generation (TWh)', 'Emissions intensity (gCO2e/kWh)'}
if not need <= set(df.columns):
    sys.exit('Ember changed its file again: missing columns %s' % sorted(need - set(df.columns)))
cty = df[df['Area type'] == 'Country or economy']
val = lambda r: float(r['Generation (TWh)']) if pd.notna(r['Generation (TWh)']) else 0.0

# population: the World Bank, else implied by what is already published
pop = {}
try:
    import requests
    j = requests.get('https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL', params={'format': 'json', 'per_page': 20000, 'date': '2000:2026'}, timeout=60).json()
    for r in j[1] or []:
        if r.get('value') and r.get('countryiso3code'):
            pop.setdefault(r['countryiso3code'], {})[int(r['date'])] = float(r['value'])
    print('World Bank population:', len(pop), 'areas')
except Exception as e:
    print('World Bank population unavailable (%s): using the population implied by the published figures' % e)
implied = {}
for v in old_c.values():
    for y, d in v['years'].items():
        dpc = v.get('dpc', {}).get(y)
        if dpc and d.get('Demand'):
            implied.setdefault(v['iso3'], {})[int(y)] = d['Demand'] * 1e6 / dpc      # TWh / (MWh per person) = people
def people(iso, year):
    for s in (pop.get(iso, {}), implied.get(iso, {})):
        ys = [y for y in s if y <= year] or list(s)
        if ys:
            return s[max(ys) if any(y <= year for y in s) else min(ys)]
    return None

result = {}
for iso, g in cty.groupby('ISO 3 code'):
    if iso not in coords:          # the game's 173 countries (their map points come from the published file)
        continue
    years, dpc = {}, {}
    for year, gy in g.groupby('Year'):
        row = {r['Electricity source']: r for _, r in gy.iterrows()}
        tot = row.get('Total generation')
        if tot is None or val(tot) <= 0:
            continue
        y = {k2: round(val(row[k]), 2) if k in row else 0 for k, k2 in SOURCES.items()}
        y['Total'] = round(val(tot), 2)
        y['NetImports'] = round(val(row['Net imports']), 2) if 'Net imports' in row else 0
        y['Demand'] = round(val(row['Demand']), 2) if 'Demand' in row else 0
        ci = tot['Emissions intensity (gCO2e/kWh)']
        if pd.notna(ci):
            y['CO2'] = round(float(ci), 1)
        years[str(int(year))] = y
        p = people(iso, int(year))
        if p and y['Demand'] > 0:
            dpc[str(int(year))] = round(y['Demand'] * 1e6 / p, 2)
    if not years:
        continue
    latest = max(years, key=int)
    lat, lng = coords[iso]
    result[name_of[iso]] = {'iso3': iso, 'lat': lat, 'lng': lng, 'years': years, 'dpc': dpc,
                            'latestYear': int(latest), 'latestDpc': dpc.get(latest) or (dpc[max(dpc, key=int)] if dpc else None)}

# the world's demand per capita: world demand / world population
w = df[(df['Area'] == 'World') & (df['Electricity source'] == 'Demand')]
world = {}
for _, r in w.iterrows():
    p = people('WLD', int(r['Year']))
    if p is None and str(int(r['Year'])) in old.get('__world_dpc__', {}):
        world[str(int(r['Year']))] = old['__world_dpc__'][str(int(r['Year']))]
    elif p:
        world[str(int(r['Year']))] = round(val(r) * 1e6 / p, 2)
if not world:
    world = old.get('__world_dpc__', {})

# a published country Ember no longer lists keeps its last published figures (a past or future puzzle may need it)
gone = sorted(set(old_c) - set(result))
for k in gone:
    result[k] = old_c[k]
# report, and the guard
print('countries: %d (published: %d); not in Ember any more, kept as published: %s' % (len(result), len(old_c), gone[:20]))
print('latest years:', {y: sum(1 for v in result.values() if v['latestYear'] == y) for y in sorted({v['latestYear'] for v in result.values()})})
for k in ('France', 'India', 'United States of America', 'Togo'):
    if k in result and k in old_c:
        a, b = old_c[k], result[k]; ly = str(b['latestYear'])
        print('  %s %s: total %s -> %s TWh, demand %s -> %s, CO2 %s -> %s, dpc %s -> %s' % (k, ly, a['years'].get(ly, {}).get('Total'), b['years'][ly]['Total'],
              a['years'].get(ly, {}).get('Demand'), b['years'][ly]['Demand'], a['years'].get(ly, {}).get('CO2'), b['years'][ly].get('CO2'), a['dpc'].get(ly), b['dpc'].get(ly)))
print('world dpc tail:', list(world.items())[-3:], '(published:', list(old.get('__world_dpc__', {}).items())[-3:], ')')
if len(result) - len(gone) < 0.9 * len(old_c):
    sys.exit('NOT WRITTEN: %d countries, %d published' % (len(result), len(old_c)))
if CHECK:
    sys.exit(0)
json.dump({'__world_dpc__': world, **result}, open(OUT, 'w'), separators=(',', ':'))
print('Done. Countries:', len(result))
