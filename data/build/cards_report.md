# Clue cards build 2026-12-03

Published: **yes**

## Sources

- wdi: {'updated': '2026-12-03', 'countries': 172}
- eia: {'updated': '2026-12-03', 'countries': 173}
- factbook: {'updated': '2026-12-03', 'countries': 123}
- opec: {'countries': 58, 'updated': '2026-10-30', 'year': 2025}
- entsoe: {'year': 2025, 'updated': '2026-12-03', 'countries': 36}
- baci: {'countries': 171, 'release': 'BACI_HS22_V202601.zip', 'updated': '2026-12-01', 'year': 2024}
- usgs: {'countries': 42, 'release': 2026, 'updated': '2026-10-29'}
- power: {'countries': 173, 'updated': '2026-10-29'}
- elevation: {'countries': 173, 'updated': '2026-10-29'}

## Coverage

- countries in the game: 173
- with the shop (3+ cards): 164
- nature: 0
- under: 171
- trade: 165
- market: 173
- people: 0

No shop (fewer than 3 cards): BDI, COM, ERI, PRI, PRK, PSE, SOM, TWN, XKX

## Electricity trade vs Ember net imports (gap > 1 TWh and > 10 % of demand)

- KHM: imports - exports 1.7 TWh vs Ember net 4.6 TWh (eia+baci 2025)
- LAO: imports - exports -39.2 TWh vs Ember net -36.7 TWh (eia+baci 2025)
- MNE: imports - exports 2.3 TWh vs Ember net 1.0 TWh (entsoe 2025)
- TJK: imports - exports -1.9 TWh vs Ember net -5.2 TWh (eia+baci 2025)
- URY: imports - exports -2.0 TWh vs Ember net 2.8 TWh (eia+baci 2025)
- ZMB: imports - exports -0.8 TWh vs Ember net -3.1 TWh (eia+baci 2025)

## Log

```
== wdi
  wdi access_urban  FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/EG.ELC.ACCS.UR.ZS (HTTP 502)
  wdi access_rural  FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/EG.ELC.ACCS.RU.ZS (HTTP 502)
  wdi access        EG.ELC.ACCS.ZS     172 countries
  wdi cook          FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/EG.CFT.ACCS.ZS (HTTP 502)
  wdi cuts_n        FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/IC.FRM.INFRA.IN2 (HTTP 502)
  wdi cuts_firms    FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/IC.ELC.OUTG.ZS (HTTP 502)
  wdi cuts_loss     FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/IC.FRM.OUTG.ZS (HTTP 502)
  wdi urban         SP.URB.TOTL.IN.ZS  172 countries
  wdi gdp           FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.PP.CD (HTTP 502)
  wdi industry      NV.IND.TOTL.ZS     171 countries
  wdi rent_oil      NY.GDP.PETR.RT.ZS  171 countries
  wdi rent_gas      NY.GDP.NGAS.RT.ZS  169 countries
  wdi rent_coal     NY.GDP.COAL.RT.ZS  171 countries
  wdi rent_min      NY.GDP.MINR.RT.ZS  171 countries
  wdi rain          FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/AG.LND.PRCP.MM (HTTPSConnectionPool(host='api.worldbank.org', port=443): Read timed out. (read timeout=60))
  wdi flow          FAILED: GET failed after 4 tries: https://api.worldbank.org/v2/country/all/indicator/ER.H2O.INTR.K3 (HTTP 502)
  -> 172 countries
== eia
  eia oil_prod  219 countries
  eia gas_prod  225 countries
  eia coal_prod 225 countries
  eia coal_res  217 countries
  eia elec_imp  222 countries
  eia elec_exp  222 countries
  -> 173 countries
== factbook
  factbook: reserves for 127 places; not matched: Akrotiri, Ashmore and Cartier Islands, Baker Island, Howland Island, Jarvis Island, Johnston Atoll, Kingman Reef, Midway Islands, Palmyra Atoll, Clipperton Island, Coral Sea Islands, Dhekelia, Falkland Islands (Islas Malvinas), French Southern and Antarctic Lands, Gaza, Gaza Strip, Holy See (Vatican City), Jan Mayen, Navassa Island, Paracel Islands, Pitcairn Islands, Saint Barthelemy, Saint Martin
  -> 123 countries
== opec
  opec: ASB 2026 already read, skipped
== entsoe
  entsoe 2025: 160 border directions to read
  entsoe 2025: flows for 77 borders, 36 countries
  -> 36 countries
== baci
  baci: BACI_HS22_V202601.zip already processed, skipped
== usgs
  usgs: MCS 2026 already read, skipped
== power: not due (last 2026-10-29)
== elevation: not due (last 2026-10-29)
  trade: 356 partner tonnages off the typical price per boe, recomputed from their value (e.g. AFG refined at $24.5, DZA refined at $322.3, DZA refined at $304.4, AGO refined at $5479.5, AGO refined at $304.4, AGO refined at $309.1)
```
