# Clue cards build 2026-12-01

Published: **yes**

## Sources

- wdi: {'countries': 172, 'updated': '2026-11-26'}
- eia: {'countries': 173, 'updated': '2026-11-26'}
- factbook: {'countries': 123, 'updated': '2026-11-26'}
- opec: {'countries': 58, 'updated': '2026-10-30', 'year': 2025}
- entsoe: {'countries': 36, 'updated': '2026-11-02', 'year': 2025}
- baci: {'release': 'BACI_HS22_V202601.zip', 'year': 2024, 'updated': '2026-12-01', 'countries': 171}
- usgs: {'countries': 42, 'release': 2026, 'updated': '2026-10-29'}
- power: {'countries': 173, 'updated': '2026-10-29'}
- elevation: {'countries': 173, 'updated': '2026-10-29'}

## Coverage

- countries in the game: 173
- with the shop (3+ cards): 170
- nature: 169
- under: 171
- trade: 165
- market: 173
- people: 167

No shop (fewer than 3 cards): PRK, TWN, XKX

## Electricity trade vs Ember net imports (gap > 1 TWh and > 10 % of demand)

- KHM: imports - exports 1.7 TWh vs Ember net 4.6 TWh (eia+baci 2025)
- LAO: imports - exports -39.2 TWh vs Ember net -36.7 TWh (eia+baci 2025)
- MNE: imports - exports 2.3 TWh vs Ember net 1.0 TWh (entsoe 2025)
- TJK: imports - exports -1.9 TWh vs Ember net -5.2 TWh (eia+baci 2025)
- URY: imports - exports -2.0 TWh vs Ember net 2.8 TWh (eia+baci 2025)
- ZMB: imports - exports -0.8 TWh vs Ember net -3.1 TWh (eia+baci 2025)

## Log

```
== baci
  baci: downloading https://www.cepii.fr/DATA_DOWNLOAD/baci/data/BACI_HS22_V202601.zip
  baci BACI_HS22_Y2024_V202601.csv: 15253 fuel rows for 2024
  baci: trade for 171 countries
  -> 171 countries
  trade: 356 partner tonnages off the typical price per boe, recomputed from their value (e.g. AFG refined at $24.5, DZA refined at $322.3, DZA refined at $304.4, AGO refined at $5479.5, AGO refined at $304.4, AGO refined at $309.1)
```
