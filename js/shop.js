// ============================================================
//  CLUE CARDS: templates and figure builders (generated from the card designs; edit here from now on)
//  CARD_TPL: one template per card ({{path}}, <sc-for>, <sc-if>), filled by tplRender() in shop.js.
//  cardsV3Vals({ C }): Renewables Potential, Underground Riches, People & Power from one country's cards.json entry.
//  shopV2Vals({ IN, OUT, NB, demand }): Fuel Trade and Electricity Trade.
//  World averages are still written in here; they move to cards.json "world" once the pipeline computes them.
// ============================================================
const CARD_TPL = {
 "nature": "<section class=\"{{o.cls}}\">\n            <div class=\"ic-head\">\n              <span class=\"ic-title\"><span class=\"ic-ico\" aria-hidden=\"true\"></span>Renewables Potential{{natDate}}</span>\n              <span class=\"v3-headr\"><span class=\"v3-key\" data-hl=\"world:all\" tabindex=\"0\"><span class=\"v3-tick\" aria-hidden=\"true\"></span>world average</span><span class=\"{{o.tagCls}}\" title=\"{{o.tagTitle}}\"><sc-for list=\"{{o.cells}}\" as=\"cc\" hint-placeholder-count=\"0\"><span class=\"sp-cell\"></span></sc-for>{{o.tag}}</span></span>\n            </div>\n            <div class=\"nv-grid\">\n              <sc-for list=\"{{skies}}\" as=\"s\" hint-placeholder-count=\"2\">\n                <div class=\"v3-tile\">\n                  <span class=\"ec-h\">{{s.label}}</span>\n                  <span class=\"v3-hval v3-hval--line\">{{s.pre}}<strong>{{s.val}}</strong> {{s.unit}}</span>\n                  <span class=\"v3-wline\"><span class=\"v3-dash\" aria-hidden=\"true\"></span>{{s.wtxt}}</span>\n                  <div class=\"mb-plot\" role=\"img\" aria-label=\"{{s.aria}}\">\n                    <sc-for list=\"{{s.bars}}\" as=\"m\" hint-placeholder-count=\"12\">\n                      <span class=\"mb-col\"><span class=\"mb-bar\" style=\"{{m.style}}\"></span><span class=\"mb-m\">{{m.m}}</span></span>\n                    </sc-for>\n                    <span class=\"mb-world\" style=\"{{s.wl}}\"></span>\n                  </div>\n                  <sc-for list=\"{{s.facts}}\" as=\"f\" hint-placeholder-count=\"0\"><span class=\"v3-fact\">{{f.k}} <strong>{{f.v}}</strong></span></sc-for>\n                </div>\n              </sc-for>\n\n              <div class=\"v3-tile nv-wide\">\n                <span class=\"ec-h\">Water</span>\n                <div class=\"dd-rows wt-rows\">\n                  <sc-for list=\"{{water}}\" as=\"w\" hint-placeholder-count=\"2\">\n                    <div class=\"dd-row wt-row\" title=\"{{w.title}}\"><span class=\"dd-l\">{{w.label}}</span><span class=\"dd-track\"><span class=\"dd-fill\" style=\"{{w.fill}}\"></span><span class=\"ne-mark\" style=\"{{w.mark}}\"></span></span><span class=\"dd-v\">{{w.val}} <span class=\"wt-u\">{{w.unit}}</span></span></div>\n                  </sc-for>\n                </div>\n              </div>\n\n              <div class=\"v3-tile nv-wide\">\n                <div class=\"v3-hv v3-hv--top\"><span class=\"ec-h\">Elevation</span>\n                  <span class=\"v3-hright\"><span class=\"v3-hval\">average <strong>{{terrMean}}</strong></span><span class=\"v3-wline\"><span class=\"v3-tick\" aria-hidden=\"true\"></span>world average {{terrWorld}}</span></span></div>\n                <div class=\"ds-rows\" role=\"img\" aria-label=\"{{terrAria}}\" title=\"Share of its land in each height band; ticks show the world\">\n                  <sc-for list=\"{{terrBins}}\" as=\"d\" hint-placeholder-count=\"6\">\n                    <span class=\"ds-row\"><span class=\"ds-x\">{{d.lbl}}</span><span class=\"ds-track\"><span class=\"ds-bar\" style=\"{{d.style}}\"></span><span class=\"ne-mark\" style=\"{{d.world}}\"></span></span><span class=\"ds-v\">{{d.txt}}</span></span>\n                  </sc-for>\n                </div>\n              </div>\n            </div>\n            <span class=\"ic-src\">Source: NASA · NOAA · World Bank</span>\n          </section>",
 "under": "<section class=\"{{o.cls}}\">\n            <div class=\"ic-head\">\n              <span class=\"ic-title\"><span class=\"ic-ico\" aria-hidden=\"true\"></span>Underground Riches{{underDate}}</span>\n              <span class=\"v3-headr\"><span class=\"v3-key\" data-hl=\"world:all\" tabindex=\"0\"><span class=\"v3-tick\" aria-hidden=\"true\"></span>world average</span><span class=\"{{o.tagCls}}\" title=\"{{o.tagTitle}}\"><sc-for list=\"{{o.cells}}\" as=\"cc\" hint-placeholder-count=\"0\"><span class=\"sp-cell\"></span></sc-for>{{o.tag}}</span></span>\n            </div>\n            <div class=\"ug-grid\">\n              <div class=\"v3-tile\">\n                <div class=\"fs-table\">\n                  <span class=\"fs-h\">Oil, gas &amp; coal</span><span class=\"fs-h\">Reserves</span><span class=\"fs-h\">World rank</span><span class=\"fs-h\">Output rank</span>\n                  <sc-for list=\"{{fossil}}\" as=\"x\" hint-placeholder-count=\"3\">\n                    <span class=\"ug-name\"><span class=\"sp-sw\" style=\"{{x.sw}}\"></span>{{x.name}}</span><span class=\"ug-val\">{{x.val}}</span><span class=\"{{x.rCls}}\">{{x.r}}</span><span class=\"{{x.pCls}}\">{{x.p}}</span>\n                  </sc-for>\n                </div>\n              </div>\n\n              <div class=\"v3-tile\">\n                <div class=\"v3-hv\"><span class=\"ec-h\">Transition minerals</span><span class=\"v3-note\">lit = world top 10 · reserves</span></div>\n                <div class=\"mn-tiles\">\n                  <sc-for list=\"{{minTiles}}\" as=\"t\" hint-placeholder-count=\"8\">\n                    <span class=\"{{t.cls}}\" title=\"{{t.title}}\"><span class=\"mn-sym\">{{t.sym}}</span><span class=\"mn-name\">{{t.sub}}</span><span class=\"mn-band\">{{t.band}}</span></span>\n                  </sc-for>\n                </div>\n              </div>\n\n              <div class=\"v3-tile ug-rents\" title=\"Resource rents: the value of the oil, gas, coal and ore it extracts each year, minus the cost of getting them out, as a share of the whole economy (GDP)\">\n                <div class=\"v3-hv\"><span class=\"ec-h\">Resource rents</span><span class=\"v3-hval\"><strong data-vals=\"{{rentVals}}\">{{rentTotal}}</strong> of GDP</span></div>\n                <span class=\"rn-sub\">value extracted minus extraction cost · not output, unlike Industry</span>\n                <span class=\"rn-track\">\n                  <sc-for list=\"{{rentSegs}}\" as=\"g\" hint-placeholder-count=\"2\"><span class=\"rn-seg\" style=\"{{g.style}}\" title=\"{{g.name}}\" data-hl-target=\"{{g.hl}}\"></span></sc-for>\n                  <span class=\"ne-mark\" style=\"{{rentMark}}\"></span>\n                </span>\n                <div class=\"rn-key\">\n                  <sc-for list=\"{{rentKey}}\" as=\"k\" hint-placeholder-count=\"4\"><span class=\"ft-key\" data-hl=\"{{k.hl}}\" tabindex=\"0\"><span class=\"sp-sw\" style=\"{{k.sw}}\"></span>{{k.name}} <strong>{{k.v}}</strong></span></sc-for>\n                </div>\n              </div>\n            </div>\n            <span class=\"ic-src\">Source: OPEC · CIA · EIA · USGS · World Bank</span>\n          </section>",
 "people": "<section class=\"{{o.cls}}\">\n            <div class=\"ic-head\">\n              <span class=\"ic-title\"><span class=\"ic-ico\" aria-hidden=\"true\"></span>People &amp; Power{{peopleDate}}</span>\n              <span class=\"v3-headr\"><span class=\"v3-key\" data-hl=\"world:all\" tabindex=\"0\"><span class=\"v3-tick\" aria-hidden=\"true\"></span>world average</span><span class=\"{{o.tagCls}}\" title=\"{{o.tagTitle}}\"><sc-for list=\"{{o.cells}}\" as=\"cc\" hint-placeholder-count=\"0\"><span class=\"sp-cell\"></span></sc-for>{{o.tag}}</span></span>\n            </div>\n            <div class=\"pp-grid\">\n              <div class=\"v3-tile pp-home\">\n                <sc-for list=\"{{accessRows}}\" as=\"ar\" hint-placeholder-count=\"3\">\n                  <div class=\"ec-hrow\">\n                    <span class=\"ec-hlbl\">{{ar.lbl}}</span>\n                    <span class=\"ec-houses\" role=\"img\" aria-label=\"{{ar.aria}}\">\n                      <sc-for list=\"{{ar.icons}}\" as=\"hs\" hint-placeholder-count=\"10\">\n                        <svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" class=\"{{hs.cls}}\" data-hl-target=\"{{hs.hl}}\" aria-hidden=\"true\"><path d=\"{{hs.d}}\" fill=\"currentColor\" class=\"{{hs.pc}}\"></path><rect x=\"{{hs.rx}}\" y=\"{{hs.ry}}\" width=\"{{hs.rw}}\" height=\"{{hs.rh}}\" rx=\"0.8\" class=\"{{hs.rc}}\"></rect></svg>\n                      </sc-for>\n                    </span>\n                    <span class=\"ec-hval\" data-vals=\"{{ar.vals}}\">{{ar.val}}</span>\n                  </div>\n                </sc-for>\n                <div class=\"ck-key\">\n                  <span data-hl=\"cook:clean\" tabindex=\"0\"><svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" class=\"ec-stove is-clean\" aria-hidden=\"true\"><path class=\"ec-flame\" d=\"M12 5c2.5 3 4 5 4 7.5a4 4 0 0 1-8 0C8 10 9.5 8 12 5z\"></path></svg>electricity, gas, LPG</span>\n                  <span data-hl=\"cook:wood\" tabindex=\"0\"><svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" class=\"ec-stove is-wood\" aria-hidden=\"true\"><path class=\"ec-flame\" d=\"M12 4c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-2 1-3 1.5-4 .5 1.5 1.5 2 1.5 2 0-2 .2-4 1-6.5z\"></path></svg>wood, charcoal, kerosene</span>\n                </div>\n              </div>\n\n              <div class=\"v3-tile pp-cuts\">\n                <div class=\"v3-hv\"><span class=\"ec-h\">Power cuts</span><span class=\"v3-note\">{{cutYear}}</span></div>\n                <sc-if value=\"{{hasCuts}}\" hint-placeholder-val=\"{{ true }}\">\n                  <div class=\"pc-wrap\">\n                    <div class=\"pc-left\">\n                      <div class=\"pc-month\" role=\"img\" aria-label=\"{{cutAria}}\">\n                        <sc-for list=\"{{cutDays}}\" as=\"d\" hint-placeholder-count=\"30\"><span class=\"{{d.cls}}\"></span></sc-for>\n                      </div>\n                      <span class=\"pc-n\"><strong class=\"v3-mid\">{{cutsTxt}}</strong> cuts a month</span>\n                    </div>\n                    <div class=\"pc-meters\">\n                      <sc-for list=\"{{cutRows}}\" as=\"w\" hint-placeholder-count=\"2\">\n                        <div class=\"dd-row pc-row\" title=\"{{w.title}}\"><span class=\"dd-l\">{{w.label}}</span><span class=\"dd-track\"><span class=\"dd-fill\" style=\"{{w.fill}}\"></span><span class=\"ne-mark\" style=\"{{w.mark}}\"></span></span><span class=\"dd-v\">{{w.val}}</span></div>\n                      </sc-for>\n                    </div>\n                  </div>\n                </sc-if>\n                <sc-if value=\"{{noCuts}}\" hint-placeholder-val=\"{{ false }}\">\n                  <span class=\"pc-empty\">Not surveyed: the World Bank firm survey skips most high-income countries</span>\n                </sc-if>\n              </div>\n\n              <div class=\"v3-tile\" title=\"Degree-days: how far and how long temperatures sit below (heating) or above (cooling) 18°C in a year, where people live\">\n                <div class=\"v3-hv\"><span class=\"ec-h\">Climate</span><span class=\"v3-note\">monthly averages, where people live</span></div>\n                <div class=\"tm-strip\">\n                  <span class=\"tm-range\" style=\"{{tmRange}}\"></span>\n                  <span class=\"tm-lab\" style=\"{{tmLo}}\">{{tmLoTxt}}</span>\n                  <span class=\"tm-lab\" style=\"{{tmHi}}\">{{tmHiTxt}}</span>\n                </div>\n                <div class=\"dd-rows\">\n                  <div class=\"dd-row\"><span class=\"dd-l\">Heating need</span><span class=\"dd-track\"><span class=\"dd-fill dv-fill--h\" style=\"{{hddW}}\"></span><span class=\"ne-mark\" style=\"{{hddWorld}}\"></span></span><span class=\"dd-v\">{{hddTxt}}</span></div>\n                  <div class=\"dd-row\"><span class=\"dd-l\">Cooling need</span><span class=\"dd-track\"><span class=\"dd-fill dv-fill--c\" style=\"{{cddW}}\"></span><span class=\"ne-mark\" style=\"{{cddWorld}}\"></span></span><span class=\"dd-v\">{{cddTxt}}</span></div>\n                </div>\n                <span class=\"dd-unit\">degree-days a year (days × °C below or above 18°C)</span>\n              </div>\n\n              <div class=\"v3-tile pp-life\">\n                <sc-for list=\"{{life}}\" as=\"l\" hint-placeholder-count=\"3\">\n                  <div class=\"mt-row\" title=\"{{l.title}}\">\n                    <div class=\"v3-hv\"><span class=\"mt-l\">{{l.label}}</span><span class=\"v3-hval\"><strong>{{l.val}}</strong></span></div>\n                    <span class=\"ne-track\"><span class=\"ne-fill\" style=\"{{l.fill}}\"></span><span class=\"ne-mark\" style=\"{{l.mark}}\"></span></span>\n                  </div>\n                </sc-for>\n              </div>\n            </div>\n            <span class=\"ic-src\">Source: World Bank · NASA</span>\n          </section>",
 "trade": "<section class=\"{{o.cls}}\">\n          <div class=\"ic-head\">\n            <span class=\"ic-title\"><span class=\"ic-ico\" aria-hidden=\"true\"></span>Fuel Trade · {{tradeYear}}</span>\n            <span class=\"{{o.tagCls}}\" title=\"{{o.tagTitle}}\"><sc-for list=\"{{o.cells}}\" as=\"cc\" hint-placeholder-count=\"0\"><span class=\"sp-cell\"></span></sc-for>{{o.tag}}</span>\n          </div>\n          <div class=\"ft-wrap\">\n            <sc-for list=\"{{tradeViews}}\" as=\"tv\" hint-placeholder-count=\"1\"><div class=\"ft-view ft-view--{{tv.unit}}\">\n            <div class=\"ft-colhs\"><span class=\"ft-colh ft-colh--l\"><span>Buys from</span><strong class=\"ft-tot\" data-vals=\"{{tv.buyVals}}\">{{tv.buyTot}}</strong></span><sc-if value=\"{{hasVol}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"ft-unit\" role=\"group\" aria-label=\"Band width\"><button type=\"button\" class=\"ft-u ft-u--usd\" data-ftu=\"usd\">US$</button><button type=\"button\" class=\"ft-u ft-u--boe\" data-ftu=\"boe\">boe/d</button></span></sc-if><span class=\"ft-colh ft-colh--r\"><strong class=\"ft-tot\" data-vals=\"{{tv.sellVals}}\">{{tv.sellTot}}</strong><span>Sells to</span></span></div>\n            <div class=\"ft-stage\" role=\"img\" aria-label=\"{{tv.aria}}\">\n              <svg class=\"ft-svg\" viewBox=\"0 0 760 300\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n                <sc-for list=\"{{tv.bands}}\" as=\"b\" hint-placeholder-count=\"0\">\n                  <path d=\"{{b.d}}\" data-hl-target=\"{{b.hl}}\" fill=\"{{b.col}}\" fill-opacity=\"0.42\" stroke=\"{{b.col}}\" stroke-opacity=\"0.75\" stroke-width=\"0.8\"></path>\n                </sc-for>\n                <sc-for list=\"{{tv.left}}\" as=\"n\" hint-placeholder-count=\"0\">\n                  <rect x=\"176\" y=\"{{n.y}}\" width=\"7\" height=\"{{n.h}}\" rx=\"2\" fill=\"#4a4a46\"></rect>\n                </sc-for>\n                <rect x=\"352\" y=\"{{tv.hubY}}\" width=\"56\" height=\"{{tv.hubH}}\" rx=\"6\" fill=\"#1a1a1a\"></rect>\n                <sc-for list=\"{{tv.right}}\" as=\"n\" hint-placeholder-count=\"0\">\n                  <rect x=\"577\" y=\"{{n.y}}\" width=\"7\" height=\"{{n.h}}\" rx=\"2\" fill=\"#4a4a46\"></rect>\n                </sc-for>\n              </svg>\n              <sc-for list=\"{{tv.left}}\" as=\"n\" hint-placeholder-count=\"0\">\n                <span class=\"ft-lab ft-lab--l\" style=\"{{n.pos}}\" data-hl-any=\"{{n.fuels}}\" data-vals=\"{{n.vals}}\" data-top=\"{{n.top}}\"><img class=\"ft-flag\" src=\"{{n.flag}}\" alt=\"\"><span class=\"ft-name\">{{n.name}}</span><span class=\"ft-val\">{{n.val}}</span></span>\n              </sc-for>\n              <span class=\"ft-hub\" style=\"{{tv.hubPos}}\">?</span>\n              <span class=\"ft-hubl\" style=\"{{tv.hubLPos}}\">this country</span>\n              <sc-for list=\"{{tv.right}}\" as=\"n\" hint-placeholder-count=\"0\">\n                <span class=\"ft-lab ft-lab--r\" style=\"{{n.pos}}\" data-hl-any=\"{{n.fuels}}\" data-vals=\"{{n.vals}}\" data-top=\"{{n.top}}\"><img class=\"ft-flag\" src=\"{{n.flag}}\" alt=\"\"><span class=\"ft-name\">{{n.name}}</span><span class=\"ft-val\">{{n.val}}</span></span>\n              </sc-for>\n            </div>\n            </div></sc-for>\n            <div class=\"ft-legend\">\n              <sc-for list=\"{{fuelKey}}\" as=\"k\" hint-placeholder-count=\"5\"><span class=\"ft-key\" data-hl=\"{{k.hl}}\" tabindex=\"0\"><span class=\"sp-sw\" style=\"{{k.sw}}\"></span>{{k.name}}</span></sc-for>\n              <sc-if value=\"{{noVol}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"ft-key ft-key--note\">band width = US$</span></sc-if>\n            </div>\n            <sc-if value=\"{{hasVol}}\" hint-placeholder-val=\"{{ true }}\"><p class=\"ft-why\">Barrels of oil equivalent a day: the same shipments, counted by energy. Gas and coal cost far less than oil for the same energy, so they weigh more here than in dollars.<sc-if value=\"{{covTxt}}\" hint-placeholder-val=\"{{ false }}\"> Tonnages are on record for {{covTxt}} by value.</sc-if></p></sc-if>\n          </div>\n          <span class=\"ic-src\">Source: CEPII</span>\n        </section>",
 "market": "<section class=\"{{o.cls}}\">\n          <div class=\"ic-head\">\n            <span class=\"ic-title\"><span class=\"ic-ico\" aria-hidden=\"true\"></span>Electricity Trade · Gross Flows · {{elecYear}}</span>\n            <span class=\"{{o.tagCls}}\" title=\"{{o.tagTitle}}\"><sc-for list=\"{{o.cells}}\" as=\"cc\" hint-placeholder-count=\"0\"><span class=\"sp-cell\"></span></sc-for>{{o.tag}}</span>\n          </div>\n          <div class=\"et-body\">\n            <div class=\"nb-row nb-tots\"><span class=\"nb-who nb-who--h\"></span><span class=\"nb-tot nb-tot--imp\" data-hl=\"flow:imp\" tabindex=\"0\"><span class=\"sp-sw nb-sw nb-sw--imp\"></span>Imported <strong>{{nbImp}}</strong></span><span class=\"nb-axis\"></span><span class=\"nb-tot\" data-hl=\"flow:exp\" tabindex=\"0\">Exported <strong>{{nbExp}}</strong><span class=\"sp-sw nb-sw nb-sw--exp\"></span></span></div>\n            <sc-for list=\"{{neighbours}}\" as=\"nb\" hint-placeholder-count=\"0\">\n              <div class=\"nb-row\">\n                <span class=\"nb-who\"><img class=\"ft-flag\" src=\"{{nb.flag}}\" alt=\"\"><span>{{nb.name}}</span></span>\n                <span class=\"nb-imp\"><span class=\"nb-v\" data-hl-target=\"flow:imp\">{{nb.impTxt}}</span><span class=\"nb-bar nb-bar--imp\" style=\"{{nb.imp}}\" data-hl-target=\"flow:imp\"></span></span>\n                <span class=\"nb-axis\"></span>\n                <span class=\"nb-exp\"><span class=\"nb-bar nb-bar--exp\" style=\"{{nb.exp}}\" data-hl-target=\"flow:exp\"></span><span class=\"nb-v\" data-hl-target=\"flow:exp\">{{nb.expTxt}}</span></span>\n              </div>\n            </sc-for>\n            <sc-if value=\"{{noNeighbours}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"et-none\">No electricity crosses its borders on record: its grid runs on its own.</div></sc-if>\n            <div class=\"et-facts\"><span>Traded both ways: <strong>{{grossTot}}</strong>, {{grossShare}} of demand</span></div>\n          </div>\n          <span class=\"ic-src\">Source: ENTSO-E · CEPII · EIA</span>\n        </section>"
};

function shopV2Vals(st0) {
  {
    const st = st0 || {};
    const europe = st.europe !== false;
    const log = st.log || [];                         // [{ guess: true } | { card: key, cost: n }], in order
    const ended = st.ended || null;                   // null | 'won' | 'lost'
    const spent = [];                                 // one entry per battery cell used: 'g' or 'c'
    log.forEach(e => { if (e.card) for (let i = 0; i < e.cost; i++) spent.push('c'); else spent.push('g'); });
    const used = Math.min(6, spent.length + (ended === 'won' ? 1 : 0));
    const left = 6 - used;
    const owned = log.filter(e => e.card).map(e => e.card);
    const over = !!ended || left <= 0;
    const B = id => '/_blob/' + id;
    const FLAG = {
      GB: B('bff90c13159d67a43659221697751292'), NO: B('2599ad7e4e302075e98d22ec05a335b3'), BE: B('3d18c8c971ffaed638ab93a0941c0a60'),
      NL: B('027d358d95f719e470cc4c378b75c950'), US: B('1309812f11f9b27f5f354c85eb7923fc'), KZ: B('6a2552f36c458bc1591a5506c32a8df8'),
      IE: B('dddea82cd744cc0e252dd8017a3f35f0'), MA: B('11082b23adc0035a8a4fc390151a7f73'),
      FR: B('22ad1998fecced63e0dba6ef2031fd84'), PL: B('b66df9e6bbf4b124c66d2b03e00e3fe0'), CZ: B('8c626744c7892741677c6881339e6a65'),
      AT: B('c9815565acd57eea8a70968172810143'), CH: B('297812368152718f29730beb3f441d12'), DK: B('3d8a2f1dd109d8e33655e9101cd791bf'),
      OTHER: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23d6d4cf'/%3E%3C/svg%3E"
    };
    const guessWord = n => n + ' guess' + (n > 1 ? 'es' : '');
    const cellList = n => Array.from({ length: n }, () => ({}));

    // ---------- the shop: three cards for every country, a fourth in Europe ----------
    const CARDS = [
      { k: 'trade', cost: 1, name: 'Fuel trade', desc: 'Who it buys oil, gas and coal from, and who it sells to.', src: 'UN trade data (BACI) · every country' },
      { k: 'nature', cost: 1, name: 'Natural endowment', desc: 'How much sun and wind it gets, and the oil, gas and coal under its ground.', src: 'Solar & Wind Atlas · EIA · every country' },
      { k: 'society', cost: 1, name: 'Energy in daily life', desc: 'Who has power at home, who cooks with clean fuel, how green all its energy is.', src: 'World Bank · every country' },
      { k: 'market', cost: 1, name: 'Power market & neighbours', desc: 'Who it swaps electricity with, and how the price moves through a day.', src: 'ENTSO-E · Europe only', europe: true }
    ].filter(c => europe || !c.europe);
    const open = spent.length >= 1 && !over;           // after the first guess
    const ask = c => () => {
      const s = this.state || {}, lg = s.log || [];
      const sp = lg.reduce((a, e) => a + (e.card ? e.cost : 1), 0);
      if (s.ended || lg.some(e => e.card === c.k) || sp < 1 || 6 - sp - c.cost < 1) return;
      this.setState({ confirm: c.k });
    };
    let buyable = 0;
    const shop = CARDS.map(c => {
      const have = owned.includes(c.k);
      const state = have ? 'owned' : !open ? 'locked' : left - c.cost >= 1 ? 'buy' : 'broke';
      if (state === 'buy') buyable++;
      return {
        name: c.name, desc: c.desc, src: c.src, europeTag: !!c.europe,
        isTrade: c.k === 'trade', isNature: c.k === 'nature', isSociety: c.k === 'society', isMarket: c.k === 'market',
        cls: 'sh-card is-' + state, locked: state === 'locked' || state === 'broke',
        cells: cellList(c.cost), price: guessWord(c.cost),
        btn: state === 'owned' ? 'Opened' : state === 'locked' ? 'After your 1st guess' : state === 'broke' ? 'Needs ' + (c.cost + 1) + ' left' : 'Buy',
        disabled: state !== 'buy', ask: ask(c)
      };
    });
    const confirmCard = CARDS.find(c => c.k === st.confirm);

    // ---------- the clue-card slot under the charts ----------
    // During the game: the cards bought, in the shop's order. After it: every card, the unopened ones marked.
    const slot = CARDS.filter(c => ended || owned.includes(c.k)).map(c => {
      const have = owned.includes(c.k);
      return {
        trade: c.k === 'trade', nature: c.k === 'nature', society: c.k === 'society', market: c.k === 'market',
        cls: 'ic-card' + (have ? '' : ' is-unused'),
        tagCls: have ? 'ic-cost' : 'ic-cost ic-cost--unused',
        tag: have ? 'Bought for ' + guessWord(c.cost) : 'Not opened · revealed after the game',
        cells: have ? cellList(c.cost) : []
      };
    });
    const nUnused = ended ? CARDS.filter(c => !owned.includes(c.k)).length : 0;

    // ---------- card: fuel trade (illustrative figures) ----------
    const FUEL = { crude: ['Crude oil', '#6b4a2b'], refined: ['Refined products', '#b07a3c'], gas: ['Pipeline gas', '#d9773f'], lng: ['LNG', '#3f86b8'], coal: ['Coal', '#4a4a4a'] };
    const IN = st.IN || [
      ['NO', 'Norway', { gas: 26, crude: 9 }], ['NL', 'Netherlands', { refined: 10, gas: 9 }],
      ['US', 'United States', { crude: 8, lng: 3, coal: 1.5 }], ['BE', 'Belgium', { gas: 8, refined: 3 }],
      ['KZ', 'Kazakhstan', { crude: 6 }], ['OTHER', 'Others', { crude: 4, refined: 3, coal: 2.5 }]
    ];
    const OUT = st.OUT || [['NL', 'Netherlands', { refined: 4, gas: 2 }], ['BE', 'Belgium', { refined: 3 }], ['OTHER', 'Others', { refined: 3, gas: 3 }]];
    const sum = o => Object.values(o).reduce((a, v) => a + v, 0);
    const bn = v => '$' + (v >= 10 ? Math.round(v) : Math.round(v * 10) / 10) + ' bn';
    // label centres pushed apart so flags and names never overlap (bands keep their true positions)
    const spread = (list, gap, lo, hi) => {
      const ys = list.map(n => n.c);
      for (let it = 0; it < 40; it++) { let moved = false;
        for (let i = 1; i < ys.length; i++) { const d = ys[i] - ys[i - 1]; if (d < gap) { const m = (gap - d) / 2; ys[i - 1] -= m; ys[i] += m; moved = true; } }
        for (let i = 0; i < ys.length; i++) ys[i] = Math.max(lo + i * gap, Math.min(hi - (ys.length - 1 - i) * gap, ys[i]));
        if (!moved) break; }
      list.forEach((n, i) => { n.pos = 'top: ' + (ys[i] / 300 * 100).toFixed(2) + '%'; });
    };
    // Barrels of oil equivalent a day (row[3], thousand boe/d): 300 boe/d, 4.2k boe/d, 85k boe/d, 1.3M boe/d
    const bd = v => v >= 1000 ? (v >= 10000 ? Math.round(v / 1000) : Math.round(v / 100) / 10) + 'M boe/d'
      : v >= 10 ? Math.round(v) + 'k boe/d' : v >= 1 ? Math.round(v * 10) / 10 + 'k boe/d' : Math.max(1, Math.round(v * 1000)) + ' boe/d';
    const bdRow = v => bd(v).replace(' boe/d', '').replace('boe/d', '');   // rows: the column totals above them carry the unit
    // One Sankey per unit: its own scale, partners in the same order (ranked by value), rows with no volume left out
    const sankey = (unit, col, fmt, fmtRow) => {
      const fr = fmtRow || fmt;
      const L = IN.map(n => [n[0], n[1], n[col] || {}, n[4]]).filter(n => sum(n[2]) > 0);
      const R = OUT.map(n => [n[0], n[1], n[col] || {}, n[4]]).filter(n => sum(n[2]) > 0);
      // "Others": its biggest members, in this view's unit, for the hover box ({n, top: [[name, value]]})
      const topOf = o => !o || !o.top || !o.top.length ? '' : JSON.stringify({ n: o.n || 0,
        top: o.top.map(t => [t[0], col === 2 ? t[1] : t[2]]).filter(t => t[1] != null).map(t => [t[0], fmt(t[1])]) });
      const totIn = L.reduce((a, n) => a + sum(n[2]), 0), totOut = R.reduce((a, n) => a + sum(n[2]), 0);
      // one scale for both sides, set by the bigger side, so exporters fit as well as importers
      const TOP = 30, H = 260, GAP = 8, big = Math.max(totIn, totOut, 1e-9);
      const k = (H - GAP * (Math.max(L.length, R.length, 1) - 1)) / big;
      const hubH = big * k, hubY = TOP + (H - hubH) / 2;
      const stack = (list, tot) => { const used = tot * k + GAP * (list.length - 1);
        if (used >= H * 0.6) return { start: TOP + (H - used) / 2, gap: GAP };
        const g = (H - tot * k) / (list.length + 1); return { start: TOP + g, gap: g }; };
      const SL = stack(L, totIn), SR = stack(R, totOut);
      const bands = [], leftNodes = [], rightNodes = [];
      let y = SL.start, hy = hubY + (hubH - totIn * k) / 2;
      const band = (x0, a0, a1, x1, b0, b1) => {
        const m = (x0 + x1) / 2;
        return 'M' + x0 + ' ' + a0.toFixed(1) + ' C' + m + ' ' + a0.toFixed(1) + ' ' + m + ' ' + b0.toFixed(1) + ' ' + x1 + ' ' + b0.toFixed(1)
          + ' L' + x1 + ' ' + b1.toFixed(1) + ' C' + m + ' ' + b1.toFixed(1) + ' ' + m + ' ' + a1.toFixed(1) + ' ' + x0 + ' ' + a1.toFixed(1) + ' Z';
      };
      const node = (iso, name, parts, yy, h, oth) => ({ y: yy.toFixed(1), h: h.toFixed(1), flag: shopFlagSrc(iso), name, val: fr(sum(parts)), c: yy + h / 2, top: topOf(oth),
        fuels: Object.keys(parts).map(f => 'fuel:' + f).join(' '), vals: JSON.stringify(Object.fromEntries(Object.entries(parts).map(([f, v]) => ['fuel:' + f, fr(v)]))) });
      L.forEach(([iso, name, parts, oth]) => {
        const h = sum(parts) * k;
        leftNodes.push(node(iso, name, parts, y, h, oth));
        let py = y;
        Object.entries(parts).forEach(([f, v]) => { const bh = v * k; bands.push({ d: band(183, py, py + bh, 352, hy, hy + bh), col: FUEL[f][1], hl: 'fuel:' + f }); py += bh; hy += bh; });
        y += h + SL.gap;
      });
      let ry = SR.start, oy = hubY + (hubH - totOut * k) / 2;
      R.forEach(([iso, name, parts, oth]) => {
        const h = sum(parts) * k;
        rightNodes.push(node(iso, name, parts, ry, h, oth));
        let py = ry;
        Object.entries(parts).forEach(([f, v]) => { const bh = v * k; bands.push({ d: band(408, oy, oy + bh, 577, py, py + bh), col: FUEL[f][1], hl: 'fuel:' + f }); py += bh; oy += bh; });
        ry += h + SR.gap;
      });
      spread(leftNodes, 24, 14, 296); spread(rightNodes, 24, 14, 296);
      const byFuel = (list, f) => list.reduce((a, n) => a + (n[2][f] || 0), 0);
      return { unit, totIn, totOut, buyTot: fmt(totIn), sellTot: fmt(totOut),
        buyVals: JSON.stringify(Object.fromEntries(Object.keys(FUEL).map(f => ['fuel:' + f, fmt(byFuel(L, f))]))),
        sellVals: JSON.stringify(Object.fromEntries(Object.keys(FUEL).map(f => ['fuel:' + f, fmt(byFuel(R, f))]))),
        bands, left: leftNodes, right: rightNodes, hubY: hubY.toFixed(1), hubH: hubH.toFixed(1),
        hubPos: 'top: ' + PX(hubY + hubH / 2, 300), hubLPos: 'top: ' + PX(hubY + hubH + 4, 300),
        aria: unit === 'usd' ? 'Buys fuel worth ' + fmt(totIn) + ' a year and sells ' + fmt(totOut)
          : 'Buys about ' + fmt(totIn) + ' of fuel in barrels of oil equivalent a day and sells ' + fmt(totOut) };
    };
    const PX = (x, w) => (x / w * 100).toFixed(2) + '%';
    const VU = sankey('usd', 2, bn);
    const hasVol = IN.concat(OUT).some(n => n[3] && sum(n[3]) > 0);
    const tradeViews = hasVol ? [VU, sankey('boe', 3, bd, bdRow)] : [VU];
    const totIn = VU.totIn, totOut = VU.totOut;
    // Coverage: the share of the dollar value whose tonnage BACI knows (only flagged when a side is under 95 %)
    const cov = st.cov || [];
    const covTxt = [['imports', cov[0]], ['exports', cov[1]]].filter(([, c]) => c != null && c < 0.95)
      .map(([w, c]) => Math.round(c * 100) + '% of ' + w).join(' and ');
    const usedFuels = new Set(IN.concat(OUT).flatMap(n => Object.keys(n[2]).filter(f => n[2][f] > 0)));
    const fuelKey = Object.entries(FUEL).filter(([fk]) => usedFuels.has(fk)).map(([fk, [n, c]]) => ({ name: n, hl: 'fuel:' + fk, sw: 'background: ' + c + '80; box-shadow: inset 0 0 0 1px ' + c }));

    // ---------- card: natural endowment, in the style of the headline stats ----------
    const meter = (v, w, max) => ({ fill: 'width: ' + Math.min(100, v / max * 100).toFixed(1) + '%', mark: 'left: ' + Math.min(100, w / max * 100).toFixed(1) + '%' });
    const skies = [
      { label: 'Solar output', val: '2.9 kWh', unit: 'a day per kW of panels', world: '4.1 kWh', lo: 'Cloudy', hi: 'Desert sun', col: '#f5c842', ...meter(2.9, 4.1, 6) },
      { label: 'Wind speed', val: '7.4 m/s', unit: 'at 100 m, windiest tenth of the land', world: '6.6 m/s', lo: 'Calm', hi: 'Very windy', col: '#5ab88a', ...meter(7.4, 6.6, 10) }
    ].map(s => ({ ...s, fill: s.fill + '; background: ' + s.col + 'b3' }));
    const logShare = (v, max) => Math.max(2, Math.min(100, (Math.log10(v / max) + 3) / 3 * 100));
    const reserves = [
      { name: 'Coal', col: '#4a4a4a', v: 35, max: 249, val: '35 bn t', sub: 'about 270 years of today’s output · world #8' },
      { name: 'Gas', col: '#e8925a', v: 0.02, max: 47, val: '0.02 tn m³', sub: 'about 4 years · imports most of its gas' },
      { name: 'Oil', col: '#c0654a', v: 0.1, max: 303, val: '0.1 bn barrels', sub: 'about 3 years · imports most of its oil' }
    ].map(x => ({ ...x, sw: 'background: ' + x.col + '80; box-shadow: inset 0 0 0 1px ' + x.col, bar: 'width: ' + logShare(x.v, x.max).toFixed(1) + '%; background: ' + x.col + '80; box-shadow: inset 0 0 0 1px ' + x.col }));

    // ---------- card: energy in daily life (World Bank) ----------
    const S = europe
      ? { city: 100, rural: 100, cook: 100, renElec: 59, renAll: 22, fuelImp: 12, fuelExp: 2,
          take: 'Everyone has power and cooks with gas or electricity. Its electricity is far greener than its energy as a whole: heating and transport still run mostly on oil and gas.' }
      : { city: 94, rural: 70, cook: 30, renElec: 90, renAll: 72, fuelImp: 18, fuelExp: 1,
          take: 'Seven in ten rural homes have power, but most families still cook on wood or charcoal: that is why so much of its energy counts as renewable.' };
    const houses = p => Array.from({ length: 10 }, (_, i) => ({ cls: 'ec-house' + (i < Math.round(p / 10) ? ' is-lit' : '') }));
    const accessRows = [['In cities', S.city], ['In the countryside', S.rural]].map(([lbl, p]) => ({ lbl, val: p + '%', houses: houses(p), aria: p + '% of homes ' + lbl.toLowerCase() + ' have electricity' }));
    const CLEAN = 'M12 5c2.5 3 4 5 4 7.5a4 4 0 0 1-8 0C8 10 9.5 8 12 5z', WOOD = 'M12 4c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-2 1-3 1.5-4 .5 1.5 1.5 2 1.5 2 0-2 .2-4 1-6.5z';
    const stoves = Array.from({ length: 10 }, (_, i) => { const clean = i < Math.round(S.cook / 10); return { cls: 'ec-stove ' + (clean ? 'is-clean' : 'is-wood'), d: clean ? CLEAN : WOOD }; });
    const renBars = [['In its electricity', S.renElec, 30], ['In all the energy it uses', S.renAll, 19]]
      .map(([lbl, v, w]) => ({ lbl, val: v + '%', fill: 'width: ' + v + '%', world: 'left: ' + w + '%' }));
    const donuts = [{ p: S.fuelImp, lbl: 'of its imports', col: '#d9773f' }, { p: S.fuelExp, lbl: 'of its exports', col: '#6b4a2b' }]
      .map(d => ({ val: d.p + '%', lbl: d.lbl, col: d.col, dash: d.p + ' ' + (100 - d.p) }));

    // ---------- card: power market and neighbours (Europe) ----------
    const NB = st.NB || [['FR', 'France', 16, 1], ['DK', 'Denmark', 11, 3], ['CZ', 'Czechia', 9, 2], ['NO', 'Norway', 6, 1], ['NL', 'Netherlands', 5, 10],
                ['PL', 'Poland', 4, 3], ['CH', 'Switzerland', 3, 11], ['BE', 'Belgium', 3, 2], ['AT', 'Austria', 2, 9]];
    const NBMAX = Math.max(...NB.map(n => Math.max(n[2], n[3])), 0.1);
    const neighbours = NB.map(([iso, name, imp, exp]) => ({ flag: shopFlagSrc(iso), name, impTxt: imp, expTxt: exp, impNo: imp ? '' : 'nb-zero', expNo: exp ? '' : 'nb-zero',
      imp: imp ? 'width: ' + (imp / NBMAX * 100).toFixed(1) + '%' : 'display: none', exp: exp ? 'width: ' + (exp / NBMAX * 100).toFixed(1) + '%' : 'display: none' }));
    const DAY = [88, 84, 81, 80, 82, 90, 104, 118, 112, 92, 72, 58, 48, 44, 47, 60, 82, 112, 138, 142, 128, 112, 100, 93], PMAX = 160;
    const dayPts = DAY.map((v, i) => (i / 23 * 100).toFixed(2) + ',' + (100 - v / PMAX * 100).toFixed(2)).join(' ');

    // ---------- guesses and purchases, newest first ----------
    const WRONG = [
      { name: 'Ireland', iso: 'IE', dir: 'ESE', deg: 112, km: 1350, twh: '33.9', dpc: '6.3' },
      { name: 'United Kingdom', iso: 'GB', dir: 'ESE', deg: 108, km: 930, twh: '285', dpc: '4.3' },
      { name: 'Norway', iso: 'NO', dir: 'S', deg: 172, km: 1080, twh: '154', dpc: '24.0' },
      { name: 'Belgium', iso: 'BE', dir: 'E', deg: 86, km: 430, twh: '82.4', dpc: '7.2' },
      { name: 'Netherlands', iso: 'NL', dir: 'ESE', deg: 105, km: 380, twh: '121', dpc: '6.9' },
      { name: 'Morocco', iso: 'MA', dir: 'NE', deg: 40, km: 2300, twh: '41.2', dpc: '1.2' }
    ];
    const STOPS = [[196, 112, 96], [214, 168, 80], [84, 160, 112]];
    const closeRGB = p => { const t = Math.min(1, Math.max(0, p / 100)), i = t <= 0.5 ? 0 : 1, u = (t - i * 0.5) / 0.5; return STOPS[i].map((v, kk) => Math.round(v + (STOPS[i + 1][kk] - v) * u)); };
    const NAMES = {}; CARDS.forEach(c => { NAMES[c.k] = c.name; });
    let gi = 0;
    const rows = log.map((e, i) => {
      if (e.card) return { isCard: true, isGuess: false, n: String(i + 1), card: NAMES[e.card] || e.card, cost: guessWord(e.cost), cells: cellList(e.cost) };
      const g = WRONG[gi++ % WRONG.length]; const p = Math.max(0, Math.round(100 - g.km / 100)); const c = closeRGB(p);
      return {
        isCard: false, isGuess: true, n: String(i + 1), rowStyle: '--cl: ' + c.join(','), dash: (p / 100 * 81.7).toFixed(1) + ' 81.7',
        flag: shopFlagSrc(g.iso), name: g.name, twh: g.twh, dpc: g.dpc, dir: g.dir, needle: '--deg: ' + g.deg + 'deg',
        km: g.km.toLocaleString('en-US') + ' km', kmStyle: 'color: rgb(' + c.map(v => Math.round(v * 0.72)).join(',') + ')', wire: 'width: ' + p + '%'
      };
    }).reverse();

    const batt = (n, seq) => {
      const tone = n >= 4 ? 'is-high' : n >= 2 ? 'is-mid' : 'is-low';
      return [0, 1, 2, 3, 4, 5].map(i => ({ cls: 'battery-cell' + (i < n ? ' is-on ' + tone : seq[5 - i] === 'c' ? ' sp-spent' : '') }));
    };
    const cells = batt(left, spent);
    const cellsAfter = confirmCard ? batt(left - confirmCard.cost, spent.concat(Array(confirmCard.cost).fill('c'))) : cells;
    const locked = spent.length < 1;

    return {
      europe, euCls: 'cr-proto-btn' + (europe ? ' is-on' : ''), worldCls: 'cr-proto-btn' + (!europe ? ' is-on' : ''),
      setEurope: () => this.setState({ europe: true, log: [], ended: null, shopOpen: false, confirm: null }),
      setWorld: () => this.setState({ europe: false, log: [], ended: null, shopOpen: false, confirm: null }),
      wrong: () => {
        const s = this.state || {}; if (s.ended) return;
        const lg = (s.log || []).concat([{ guess: true }]);
        const sp = lg.reduce((a, e) => a + (e.card ? e.cost : 1), 0);
        this.setState({ log: lg, ended: sp >= 6 ? 'lost' : null });
      },
      win: () => { const s = this.state || {}; if (!s.ended) this.setState({ ended: 'won', shopOpen: false, confirm: null }); },
      reset: () => this.setState({ log: [], ended: null, shopOpen: false, confirm: null }),

      shopBtnCls: 'shop-btn' + (locked ? ' is-locked' : '') + (buyable ? ' has-cards' : ''),
      shopBtnAria: locked ? 'Info shop: opens after your first guess' : 'Info shop: trade guesses for clue cards',
      shopBadge: !locked && buyable > 0, shopBadgeTxt: String(buyable),
      openShop: () => this.setState({ shopOpen: true, confirm: null }),
      closeShop: () => this.setState({ shopOpen: false, confirm: null }),
      shopOpen: !!st.shopOpen && !ended,
      showHint: spent.length === 1 && owned.length === 0 && !over,
      hintTxt: 'The Info shop is open: trade guesses for clue cards.',
      shop, shopNote: locked ? 'Have a look now: cards open after your first guess.' : 'Every card you skip is revealed for free once the game is over.',
      confirming: !!confirmCard, confirmName: confirmCard ? confirmCard.name : '', confirmCost: confirmCard ? guessWord(confirmCard.cost) : '',
      confirmBtn: confirmCard ? 'Open for ' + guessWord(confirmCard.cost) : '', afterLeft: confirmCard ? String(left - confirmCard.cost) : '', cellsAfter,
      cancelBuy: () => this.setState({ confirm: null }),
      confirmBuy: () => {
        const s = this.state || {}, c = CARDS.find(x => x.k === s.confirm), lg = s.log || [];
        if (!c || lg.some(e => e.card === c.k)) return;
        this.setState({ log: lg.concat([{ card: c.k, cost: c.cost }]), confirm: null, shopOpen: false });
      },

      ended: !!ended, slot,
      endSub: owned.length ? (nUnused ? 'The ' + nUnused + ' you didn’t open are revealed too' : 'You opened every card') : 'You solved it without any: here is what they held',
      endTxt: ended === 'won' ? 'Result card as today (your path, average, stats)' : 'Result card as today (the answer, your path)',
      cells, leftTxt: String(left), batteryLabel: left + ' of 6 guesses left',
      playing: !over,
      buyTot: VU.buyTot, sellTot: VU.sellTot, buyVals: VU.buyVals, sellVals: VU.sellVals,
      nbImp: Math.round(NB.reduce((a, n) => a + n[2], 0) * 10) / 10 + ' TWh', nbExp: Math.round(NB.reduce((a, n) => a + n[3], 0) * 10) / 10 + ' TWh',
      nbNote: (() => { const d = Math.round(NB.reduce((a, n) => a + n[2] - n[3], 0) * 10) / 10; return 'Net ' + (d >= 0 ? 'importer' : 'exporter') + ' of ' + Math.abs(d) + ' TWh'; })(),
      grossTot: Math.round(NB.reduce((a, n) => a + n[2] + n[3], 0) * 10) / 10 + ' TWh',
      grossShare: st.demand ? Math.round(NB.reduce((a, n) => a + n[2] + n[3], 0) / st.demand * 100) + '%' : '25%',
      tradeBands: VU.bands, tradeLeft: VU.left, tradeRight: VU.right, fuelKey, tradeViews, hasVol, noVol: !hasVol, covTxt,
      hubY: VU.hubY, hubH: VU.hubH, hubPos: VU.hubPos, hubLPos: VU.hubLPos,
      tradeAria: VU.aria,
      tradeTake: 'Buys $' + totIn + ' bn of fuel a year and sells $' + totOut + ' bn: gas and crude come mostly from Norway, refined products from its western neighbours.',
      skies, reserves,
      accessRows, stoves, cookTxt: S.cook + '%', cookSub: 'World: 74% · the rest cook on wood, charcoal or kerosene', cookAria: S.cook + '% of people cook with gas or electricity',
      renBars, renSub: 'Ticks: world average', donuts, societyTake: S.take,
      neighbours, dayPts, dayArea: '0,100 ' + dayPts + ' 100,100', avgLine: 'top: ' + (100 - 78 / PMAX * 100).toFixed(2) + '%',
      rows
    };
  }
}


function cardsV3Vals(st0) {
  {
    const st = st0 || {};
    const iso = st.iso || 'DEU';
    const scene = st.scene || 'two';

    // ---------- illustrative figures, rounded the way the cards will show them ----------
    const D = {};
    const C = st.C;
    // world marks: computed by the card pipeline (cards.json "world"); these stand in only if that is missing.
    // Climate, water and land = average of all countries in the game; society and economy = the World Bank's world figure.
    const W = Object.assign({ sunYear: 1763, wind: 4.9, rain: 1100, flow: 253, elevMean: 560, terrBins: [2, 3, 13, 18, 25, 39], hdd: 1140, cdd: 1656,
      urban: 58, gdp: 25700, industry: 25, rent: 2.9, cutsFirms: 50, cutsLoss: 0.4 }, st.W || {});
    const AVG = 'average of all countries';
    const nf = v => v.toLocaleString('en-US');
    const sig2 = v => { if (!v) return '0'; const d = Math.max(0, 1 - Math.floor(Math.log10(Math.abs(v)))); return Number(v.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d }); };
    const cellList = n => Array.from({ length: n }, () => ({}));
    const guessWord = n => n + ' guess' + (n > 1 ? 'es' : '');

    // ---------- which cards, and the layout rule ----------
    const CARDS = [
      { k: 'trade', cost: 1, title: 'Fuel trade', full: true, ph: 'Fuel trade card: unchanged from Info shop v2', h: 300 },
      { k: 'nature', cost: 1, title: 'Renewables potential' },
      { k: 'under', cost: 1, title: 'Underground riches' },
      { k: 'people', cost: 1, title: 'People & power' },
      { k: 'market', cost: 1, title: 'Power market & neighbours', europe: true, ph: 'Power market card: unchanged from Info shop v2', h: 300 }
    ].filter(c => C.europe || !c.europe);
    const SCENES = {
      one: { lbl: '1 bought', owned: ['people'] },
      two: { lbl: '2 bought', owned: ['nature', 'under'] },
      three: { lbl: '3 bought', owned: ['nature', 'under', 'people'] },
      over: { lbl: 'Game over (all revealed)', owned: ['nature', 'under'], ended: true }
    };
    const S = SCENES[scene];
    const shown = CARDS.filter(c => S.ended || S.owned.includes(c.k));
    // pair cards two to a row in shop order; Fuel trade is always full; a card left alone takes the full row
    const span = {}; let pending = null;
    shown.forEach(c => {
      if (c.full) { if (pending) span[pending] = true; pending = null; span[c.k] = true; return; }
      if (pending) { span[pending] = false; span[c.k] = false; pending = null; } else pending = c.k;
    });
    if (pending) span[pending] = true;
    const slot = shown.map(c => {
      const have = S.owned.includes(c.k);
      return {
        placeholder: !!c.ph, nature: c.k === 'nature', under: c.k === 'under', people: c.k === 'people',
        title: c.title, phTxt: c.ph || '', phStyle: 'height: ' + (c.h || 0) + 'px',
        cls: 'ic-card v3-card' + (span[c.k] ? ' is-full' : ' is-half') + (have ? '' : ' is-unused'),
        tagCls: have ? 'ic-cost' : 'ic-cost ic-cost--unused',
        tag: have ? 'Bought for ' + guessWord(c.cost) : 'Not opened · revealed after the game',
        cells: have ? cellList(c.cost) : []
      };
    });

    // ---------- natural endowment ----------
    const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const avg = a => a.reduce((s, v) => s + v, 0) / a.length;
    const bars = (a, max, col) => a.map((v, i) => ({ m: MONTHS[i], style: 'height: ' + Math.max(3, v / max * 100).toFixed(1) + '%; background: ' + col + '8c; box-shadow: inset 0 0 0 1px ' + col }));
    const ghi = avg(C.sun), ws = avg(C.wind);
    const skies = [
      { label: 'Sunshine', pre: 'yearly total ', val: nf(Math.round(ghi * 365 / 10) * 10), unit: 'kWh/m²', worldDay: W.sunYear / 365, wtxt: 'world average ' + nf(Math.round(W.sunYear / 10) * 10), col: '#e0b225', a: C.sun, max: 8,
        facts: [],
        aria: 'Sunshine month by month; world average (' + AVG + ') ' + nf(Math.round(W.sunYear / 10) * 10) + ' kWh per square metre a year' },
      { label: 'Wind at 50 m', pre: 'yearly average ', val: ws.toFixed(1), unit: 'm/s', worldDay: W.wind, wtxt: 'world average ' + W.wind.toFixed(1), col: '#5ab88a', a: C.wind, max: 9, facts: [],
        aria: 'Wind speed by month, from ' + Math.min(...C.wind) + ' to ' + Math.max(...C.wind) + ' metres per second; world average (' + AVG + ') ' + W.wind.toFixed(1) }
    ].map(s => ({ ...s, bars: bars(s.a, s.max, s.col), wl: 'bottom: ' + (14 + 46 * s.worldDay / s.max).toFixed(1) + 'px' }));
    const logPos = (v, lo, hi) => Math.max(0, Math.min(100, (Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo)) * 100));
    const meterStyle = (p, col) => 'width: ' + p.toFixed(1) + '%; background: ' + col + '8c; box-shadow: inset 0 0 0 1px ' + col;
    const water = [
      { label: 'Rain', title: 'World average (' + AVG + ') ' + nf(W.rain) + ' mm · scale 0 to 3,000 mm', val: nf(C.rain), unit: 'mm/yr', fill: meterStyle(Math.min(100, C.rain / 3000 * 100), '#4a90c4'), mark: 'left: ' + Math.min(100, W.rain / 3000 * 100).toFixed(1) + '%' },
      { label: 'Rivers & groundwater', title: 'Renewable fresh water generated inside the country each year (World Bank / FAO) · world average (' + AVG + ') ' + nf(W.flow) + ' km³ · log scale 1 to 10,000', val: nf(C.flow), unit: 'km³/yr', fill: meterStyle(logPos(C.flow, 1, 10000), '#4a90c4'), mark: 'left: ' + logPos(W.flow, 1, 10000).toFixed(1) + '%' }
    ];
    // terrain: 101 sampled elevations, sorted (interpolated from a few quantiles in this draft)
    const q = Array.from({ length: 101 }, (_, i) => {
      const t = i / 100, T = C.terr; let k = 1; while (k < T.length - 1 && T[k][0] < t) k++;
      const [x0, y0] = T[k - 1], [x1, y1] = T[k]; return y0 + (y1 - y0) * (t - x0) / (x1 - x0);
    });
    const ZMAX = 6000, zy = z => (100 - Math.sqrt(Math.max(0, z) / ZMAX) * 100).toFixed(2);
    const terrLine = q.map((z, i) => i + ',' + zy(z)).join(' ');
    const mean = avg(q), high = q[95], above = q.filter(z => z > 1000).length;
    const r50 = v => nf(Math.round(v / 50) * 50) + ' m';
    // terrain as a distribution: share of the land in each height band (world land for comparison)
    const BINS = [[3000, 1e9, '3+ km'], [2000, 3000, '2–3 km'], [1000, 2000, '1–2 km'], [500, 1000, '0.5–1 km'], [200, 500, '0.2–0.5 km'], [0, 200, '< 0.2 km']];
    const WORLD_BINS = W.terrBins;
    const nq = q.length;
    const shares = BINS.map(([lo, hi]) => Math.round(q.filter(z => z >= lo && z < hi).length / nq * 100));
    const DMAX = Math.max(40, ...shares) * 1.05;
    const terrBins = BINS.map(([lo, hi, lbl], i) => {
      const p = shares[i];
      return { lbl, txt: p + '%', style: 'width: ' + (p ? Math.max(2, p / DMAX * 100) : 0).toFixed(1) + '%',
        world: 'left: ' + (WORLD_BINS[i] / DMAX * 100).toFixed(1) + '%' };
    });

    // ---------- underground riches ----------
    const band = b => b ? 'Top ' + b : '—';
    const reserveTxt = v => v;
    const chip = b => 'ug-chip' + (b ? ' is-b' + b : ' is-none');
    const FOS = [
      ['oil', 'Oil', '#c0654a', v => sig2(v) + ' bn barrels'],
      ['gas', 'Gas', '#e8925a', v => v < 0.1 ? sig2(v * 1000) + ' bn m³' : sig2(v) + ' tn m³'],
      ['coal', 'Coal', '#4a4a4a', v => sig2(v) + ' bn t']
    ];
    const fossil = FOS.map(([k, name, col, fmt]) => {
      const [v, r, p] = C.fossil[k];
      return { name, sw: 'background: ' + col + '80; box-shadow: inset 0 0 0 1px ' + col, val: v ? fmt(v) : 'none proven', r: band(r), p: band(p), rCls: chip(r), pCls: chip(p) };
    });
    const MIN = [['Li', 'Lithium'], ['Co', 'Cobalt'], ['Ni', 'Nickel'], ['Cu', 'Copper'], ['C', 'Graphite'], ['REE', 'Rare earths'], ['Mn', 'Manganese'], ['PGM', 'Platinum metals']];
    const minTiles = MIN.map(([sym, name]) => {
      const m = C.minerals[sym], b = m ? Math.min(m[2] || 99, m[3] || 99) : 0;
      const tons = (v, u) => u === 't' && v >= 1e6 ? sig2(v / 1e6) + ' Mt' : u === 't' && v >= 1e4 ? sig2(v / 1e3) + ' kt' : sig2(v) + ' ' + u;   // fits the small tile
      const res = m && m[0] ? tons(m[0], m[1]) : 'mined';
      const parts = m ? [m[2] ? 'world top ' + m[2] + ' for reserves' : '', m[3] ? 'top ' + m[3] + ' for output' : ''].filter(Boolean).join(', ') : '';
      return { sym, name, sub: m ? res : name, title: name + (m ? (m[0] ? ': reserves ' + res + ', ' : ': ') + parts : ''), band: m ? 'Top ' + (m[2] || m[3]) : '', cls: 'mn-tile' + (m ? ' is-lit' : '') };
    });
    const minRows = MIN.filter(([sym]) => C.minerals[sym]).map(([sym, name]) => {
      const [v, u, r, p] = C.minerals[sym];
      return { name, val: sig2(v) + ' ' + u, r: band(r), p: band(p), rCls: chip(r), pCls: chip(p) };
    });
    const RENT = [['oil', 'Oil', '#c0654a'], ['gas', 'Gas', '#e8925a'], ['coal', 'Coal', '#4a4a4a'], ['min', 'Minerals', '#5b6573']];
    const rentTot = Object.values(C.rents).reduce((a, v) => a + v, 0);
    const fmtPct = v => v === 0 ? '0%' : v < 0.1 ? '<0.1%' : (v < 10 ? v.toFixed(1) : Math.round(v)) + '%';
    const rentSegs = RENT.filter(([k]) => C.rents[k] > 0).map(([k, name, col]) => ({ name, hl: 'rent:' + k, style: 'width: ' + Math.max(0.6, C.rents[k] / 20 * 100).toFixed(2) + '%; background: ' + col + '8c; box-shadow: inset 0 0 0 1px ' + col }));
    const rentKey = RENT.map(([k, name, col]) => ({ name, hl: 'rent:' + k, v: fmtPct(C.rents[k]), sw: 'background: ' + col + '80; box-shadow: inset 0 0 0 1px ' + col }));

    // ---------- people & power ----------
    const HOUSE = 'M3 11 12 3l9 8v10H3z';
    const CLEAN = 'M12 5c2.5 3 4 5 4 7.5a4 4 0 0 1-8 0C8 10 9.5 8 12 5z', WOOD = 'M12 4c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-2 1-3 1.5-4 .5 1.5 1.5 2 1.5 2 0-2 .2-4 1-6.5z';
    const houses = p => Array.from({ length: 10 }, (_, i) => ({ cls: 'ec-house' + (i < Math.round(p / 10) ? ' is-lit' : ''), hl: '', d: HOUSE, pc: '', rx: 10, ry: 13, rw: 4, rh: 5, rc: 'ec-win' }));
    const stoves = Array.from({ length: 10 }, (_, i) => { const clean = i < Math.round(C.cook / 10); return { cls: 'ec-stove ' + (clean ? 'is-clean' : 'is-wood'), hl: 'cook:' + (clean ? 'clean' : 'wood'), d: clean ? CLEAN : WOOD, pc: 'ec-flame', rx: 0, ry: 0, rw: 0, rh: 0, rc: 'ec-hob' }; });
    const accessRows = [['Power in cities', C.access[0], houses(C.access[0])], ['Power in the countryside', C.access[1], houses(C.access[1])], ['Clean cooking', C.cook, stoves]]
      .map(([lbl, p, icons]) => ({ lbl, val: p + '%', icons, aria: p + '% · ' + lbl, vals: icons === stoves ? JSON.stringify({ 'cook:clean': p + '%', 'cook:wood': (100 - p) + '%' }) : '' }));
    const cuts = C.cuts;
    const nCut = cuts ? Math.max(cuts.n > 0 ? 1 : 0, Math.round(cuts.n)) : 0;
    const cutDays = Array.from({ length: 30 }, (_, i) => ({ cls: 'pc-day' + ([4, 11, 17, 23, 27, 8, 20, 14, 2, 25].slice(0, nCut).includes(i) ? ' is-cut' : '') }));
    const TLO = -15, THI = 35, tp = t => ((t - TLO) / (THI - TLO) * 100).toFixed(1);
    const ddRows = [
      { lbl: 'Heating', val: nf(Math.round(C.hdd / 50) * 50), fill: 'width: ' + Math.min(100, C.hdd / 5000 * 100).toFixed(1) + '%; background: #4a90c48c; box-shadow: inset 0 0 0 1px #4a90c4' },
      { lbl: 'Cooling', val: nf(Math.round(C.cdd / 50) * 50), fill: 'width: ' + Math.min(100, C.cdd / 5000 * 100).toFixed(1) + '%; background: #d9773f8c; box-shadow: inset 0 0 0 1px #d9773f' }
    ];
    const lin = (v, lo, hi) => Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100));
    const life = [
      { label: 'Urban population', title: 'Share of people living in towns and cities · world average ' + W.urban + '% (World Bank)', val: C.urban + '%', p: C.urban, w: W.urban, world: W.urban + '%', lo: '0%', hi: '100%' },
      { label: 'Income per person (PPP)', title: 'GDP per person, adjusted for local prices · world average $' + Math.round(W.gdp / 1000) + 'k (World Bank) · log scale', val: '$' + Math.round(C.gdp / 1000) + 'k', p: logPos(C.gdp, 1000, 150000), w: logPos(W.gdp, 1000, 150000), world: '$' + Math.round(W.gdp / 1000) + 'k', lo: '$1k', hi: '$150k (log)' },
      { label: 'Industry, % of GDP', title: 'Value added by manufacturing, mining, construction, power and water (not the same as resource rents) · world average ' + W.industry + '% (World Bank)', val: C.industry + '%', p: lin(C.industry, 0, 60), w: lin(W.industry, 0, 60), world: W.industry + '%', lo: '0%', hi: '60%' }
    ].map(l => ({ ...l, fill: meterStyle(l.p, '#8a8a86'), mark: 'left: ' + l.w.toFixed(1) + '%' }));

    const set = o => () => this.setState(o);
    return {
      countryBtns: Object.keys(D).map(k => ({ lbl: D[k].name + (D[k].europe ? ' (Europe)' : ''), cls: 'cr-proto-btn' + (k === iso ? ' is-on' : ''), go: set({ iso: k }) })),
      sceneBtns: Object.keys(SCENES).map(k => ({ lbl: SCENES[k].lbl, cls: 'cr-proto-btn' + (k === scene ? ' is-on' : ''), go: set({ scene: k }) })),
      ended: !!S.ended, endSub: 'You opened 2 · the others are revealed too', slot, noCards: !slot.length,

      skies, water,
      terrLine, terrArea: '0,100 ' + terrLine + ' 100,100',
      terr1000: 'top: ' + zy(1000) + '%', terrTop: 'top: ' + zy(ZMAX) + '%', terrTopTxt: nf(ZMAX) + ' m', terr3000: 'top: ' + zy(3000) + '%',
      terrBins, terrWorld: r50(W.elevMean), terrMean: r50(mean), terrHigh: r50(high), terrAbove: above + '%',
      terrAria: 'Elevation of its land, sorted: average ' + r50(mean) + ', ' + above + '% above 1,000 m',
      natureTake: C.tNature,

      fossil, fossilNote: C.coalYears ? 'Coal: about ' + C.coalYears + ' years at today’s output · bands are world ranks, never exact' : 'Bands are world ranks, never exact',
      minTiles, minRows, noMinerals: !minRows.length,
      rentTotal: fmtPct(rentTot), rentVals: JSON.stringify(Object.fromEntries(RENT.map(([k]) => ['rent:' + k, fmtPct(C.rents[k])]))), rentWorld: fmtPct(W.rent), rentSegs, rentKey, rentMark: 'left: ' + Math.min(100, W.rent / 20 * 100).toFixed(1) + '%',
      underTake: C.tUnder,

      accessRows, stoves, cookTxt: C.cook + '%', cookAria: C.cook + '% of people cook with gas or electricity',
      hasCuts: !!cuts, noCuts: !cuts, cutYear: cuts ? 'survey ' + cuts.year : '',
      cutDays, cutsTxt: cuts ? String(cuts.n) : '', firmsTxt: cuts ? cuts.firms + '%' : '', firmsWorld: W.cutsFirms + '%',
      cutAria: cuts ? cuts.n + ' power cuts in a typical month' : '',
      // Enterprise Surveys (WDI IC.ELC.OUTG, IC.ELC.OUTG.ZS, IC.FRM.OUTG.ZS); ticks = average of all surveyed countries
      cutRows: cuts ? [
        { label: 'Firms hit', val: cuts.firms + '%', title: 'Share of firms with at least one outage in the year · ticks: average of all surveyed countries (' + W.cutsFirms + '%)',
          fill: meterStyle(cuts.firms, '#8a8a86'), mark: 'left: ' + W.cutsFirms + '%' },
        cuts.loss == null ? null : { label: 'Sales lost', val: cuts.loss + '%', title: 'Sales lost to outages by the firms hit · ticks: average of all surveyed countries (' + W.cutsLoss + '%) · scale 0 to 10%',
          fill: meterStyle(Math.min(100, cuts.loss * 10), '#8a8a86'), mark: 'left: ' + Math.min(100, W.cutsLoss * 10) + '%' }
      ].filter(Boolean) : [],
      tmRange: 'left: ' + tp(C.cold) + '%; width: ' + (tp(C.hot) - tp(C.cold)).toFixed(1) + '%',
      hddTxt: nf(Math.round(C.hdd / 50) * 50), cddTxt: nf(Math.round(C.cdd / 50) * 50),
      hddWorld: 'left: ' + Math.min(100, W.hdd / 4000 * 100).toFixed(1) + '%', cddWorld: 'left: ' + Math.min(100, W.cdd / 4000 * 100).toFixed(1) + '%',
      hddW: 'width: ' + Math.min(100, C.hdd / 4000 * 100).toFixed(1) + '%', cddW: 'width: ' + Math.min(100, C.cdd / 4000 * 100).toFixed(1) + '%',
      tmLo: tp(C.cold) < 22 ? 'left: 0; translate: 0 0' : 'left: ' + tp(C.cold) + '%',
      tmHi: tp(C.hot) > 78 ? 'left: auto; right: 0; translate: 0 0' : 'left: ' + tp(C.hot) + '%',   // labels near an end stay inside the card
      tmLoTxt: C.coldM + ' ' + C.cold + '°C', tmHiTxt: C.hotM + ' ' + C.hot + '°C',
      ddRows, life, peopleTake: C.tPeople
    };
  }
}


// ===== the Clue Shop itself (was js/shop.js; the card builders above were js/shop-cards.js) =====
// ============================================================
//  CLUE SHOP + CLUE CARDS
//  Players trade guesses for clue cards about the daily country. A card costs 1 cell (set per card in SHOP_CARDS) of the
//  six-cell battery; the shop opens after the first guess and the last guess can never be spent.
//  The score counts cards like guesses. Unopened cards are revealed for free when the game ends.
//
//  Switch: SHOP_LIVE. While it is false the guess row shows the "Soon" teaser and nothing else changes.
//  Test before launch: add ?shop=on to the address (needs data/cards.json).
//  Card figures come from cards.json (built monthly by scripts/build_cards.py); markup and figure
//  builders are above, in this file; styles in css/styles.css. Loaded before script.js; everything here runs
//  only when the game calls it.
// ============================================================
const SHOP_LIVE = true;
const SHOP_LAUNCH_DAY = 151;           // puzzle number of launch day (Friday 30 October 2026): the intro is shown for 7 days from it
const SHOP_OPENS_AFTER = window.SHOP_FROM_START ? 0 : 1;   // guesses made before the shop opens (daily and archive; practice: right away). SHOP_FROM_START: open from round 1
function shopOpensAfter() { return MODE === 'practice' ? 0 : SHOP_OPENS_AFTER; }
const SHOP_TEST = (() => { try { return new URLSearchParams(location.search).get('shop') === 'on'; } catch (e) { return false; } })();
function shopLive() { return SHOP_LIVE || SHOP_TEST; }

// fixed order, grouped: the land · what it trades · the grid and its people
const SHOP_CARDS = [
  { k: 'nature', cost: 1, name: 'Renewables Potential', desc: 'Sun and wind month by month, rain, fresh water and how high its land sits.', src: 'NASA · NOAA · World Bank' },
  { k: 'under',  cost: 1, name: 'Underground Riches', desc: 'Oil, gas and coal reserves, transition minerals, and what mining brings in.', src: 'OPEC · CIA · EIA · USGS · World Bank' },
  { k: 'trade',  cost: 1, name: 'Fuel Trade', full: true, desc: 'Who it buys oil, gas and coal from, and who it sells to.', src: 'CEPII' },
  { k: 'market', cost: 1, name: 'Electricity Trade', desc: 'How much electricity it imports and exports, and with which neighbours.', src: 'ENTSO-E · CEPII · EIA' },
  { k: 'people', cost: 1, name: 'People & Power', desc: 'Who has power at home, power cuts, heating and cooling needs, way of life.', src: 'World Bank · NASA' }
];

// ---------- card data (cards.json) ----------
let CARDS_DATA = null;
async function shopLoadData() {
  if (!shopLive()) return;
  try { const r = await fetch('data/cards.json', { cache: 'no-cache' }); if (r.ok) CARDS_DATA = await r.json(); } catch (e) { CARDS_DATA = null; }
}
function shopEntry() { return (CARDS_DATA && CARDS_DATA.countries && target && CARDS_DATA.countries[target.iso3]) || null; }

// ---------- state for today's daily ----------
const SHOP = {
  events: [],            // in order: { t: 'g', c } for a guess, { t: 'c', k, cost } for a card
  open: false, confirm: null, justBought: null,
  seen: false,           // shop opened at least once this game: stops the attention animation
  sent: false,           // usage already recorded for today (record_cards)
  on() {
    return !!(shopLive() && target && CARDS_DATA);     // every mode; only the daily is recorded (record_cards)
  },
  // every card is always for sale; one without data for today's country costs nothing and opens empty
  cards() { return SHOP_CARDS; },
  owned() { return this.events.filter(e => e.t === 'c').map(e => e.k); },
  cardCells() { return this.on() ? this.events.filter(e => e.t === 'c').reduce((a, e) => a + e.cost, 0) : 0; },
  reset() { this.events = []; this.open = false; this.confirm = null; this.justBought = null; this.seen = false; this.sent = false; closeShopModal(); hideLockTip(); CARD_SCOPE_ISO = null; },
  // what the daily save keeps: each card with the number of guesses made before it
  saveData() {
    let g = 0; const out = [];
    this.events.forEach(e => { if (e.t === 'g') g++; else out.push({ k: e.k, cost: e.cost, at: g }); });
    return out;
  }
};
// a card counts only if it has something to draw: listed in the data AND not empty. Electricity Trade with no trade
// (Japan, Iceland...) and Underground with no reserves, minerals or rents (Switzerland, Singapore...) draw an empty card:
// that is no data, so they open free, like a card the data doesn't list
const CARD_FIELDS = { nature: ['sun', 'wind', 'rain', 'flow'], under: ['fossil', 'minerals', 'rents', 'coalYears'],
  people: ['access', 'cook', 'urban', 'gdp', 'industry', 'cuts'] };
function cardSome(v) {
  if (v == null) return false;
  if (typeof v === 'number') return v !== 0 && isFinite(v);
  if (Array.isArray(v)) return v.some(cardSome);
  if (typeof v === 'object') return Object.values(v).some(cardSome);
  return !!v;
}
function cardHasData(k) {
  const e = shopEntry(); if (!(e && Array.isArray(e.cards) && e.cards.includes(k))) return false;
  if (k === 'market') return ((e.elec && e.elec.NB) || []).some(n => (n[2] || 0) + (n[3] || 0) >= 0.05);
  if (k === 'trade') return [...((e.trade && e.trade.IN) || []), ...((e.trade && e.trade.OUT) || [])].some(r => cardSome(r[2]));
  return CARD_FIELDS[k] ? CARD_FIELDS[k].some(f => cardSome(e[f])) : true;
}
function cellsUsed() { return guesses.length + SHOP.cardCells(); }
function savedCells(ds) { return (ds && ds.guesses ? ds.guesses.length : 0) + (ds && Array.isArray(ds.cards) ? ds.cards.reduce((a, c) => a + (c.cost || 0), 0) : 0); }
const guessWord = n => n + ' guess' + (n > 1 ? 'es' : '');
const cellsHTML = (n, cls = 'sp-cell') => Array.from({ length: n }, () => '<span class="' + cls + '"></span>').join('');

// game hooks ------------------------------------------------------
function shopNoteGuess(country) { SHOP.events.push({ t: 'g', c: country }); }
// restore: the cards bought after `at` guesses go back in before the next guess
function shopReplayCards(saved, at) {
  if (!Array.isArray(saved)) return;
  saved.filter(c => c.at === at && SHOP_CARDS.some(x => x.k === c.k)).forEach(c => {
    SHOP.events.push({ t: 'c', k: c.k, cost: c.cost });
    addCardLogRow(SHOP_CARDS.find(x => x.k === c.k), c.cost, false);
  });
}
function shopOnEnd(won) {
  closeShopModal(); hideLockTip();
  renderClueCards(); updateShopButton();
  if (MODE === 'normal') recordCardsOnce(won);
}

// ---------- template filler for CARD_TPL (sc-for / sc-if / {{path}}) ----------
function tplGet(scope, expr) {
  expr = expr.trim();
  if (expr === 'true') return true;
  if (expr === 'false') return false;
  return expr.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
}
function tplFill(str, scope) {
  return str.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (m, e) => { const v = tplGet(scope, e); return v == null ? '' : String(v); });
}
function tplNode(node, scope, out) {
  if (node.nodeType === 3) { out.appendChild(document.createTextNode(tplFill(node.nodeValue, scope))); return; }
  if (node.nodeType !== 1) return;
  const tag = node.tagName.toLowerCase();
  if (tag === 'sc-for') {
    const list = tplGet(scope, node.getAttribute('list').replace(/^\{\{|\}\}$/g, '')) || [];
    const as = node.getAttribute('as');
    list.forEach(item => { const s = Object.assign(Object.create(scope), { [as]: item }); node.childNodes.forEach(c => tplNode(c, s, out)); });
    return;
  }
  if (tag === 'sc-if') {
    if (tplGet(scope, node.getAttribute('value').replace(/^\{\{|\}\}$/g, ''))) node.childNodes.forEach(c => tplNode(c, scope, out));
    return;
  }
  const el = node.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(node.namespaceURI, node.tagName) : document.createElement(tag);
  for (const a of node.attributes) {
    if (/^on/i.test(a.name)) continue;
    el.setAttribute(a.name, tplFill(a.value, scope));
  }
  node.childNodes.forEach(c => tplNode(c, scope, el));
  out.appendChild(el);
}
const TPL_CACHE = {};
function tplRender(name, scope) {
  if (!TPL_CACHE[name]) { const t = document.createElement('template'); t.innerHTML = CARD_TPL[name]; TPL_CACHE[name] = t.content; }
  const frag = document.createDocumentFragment();
  TPL_CACHE[name].childNodes.forEach(c => tplNode(c, scope, frag));
  const box = document.createElement('div'); box.appendChild(frag); return box.innerHTML;
}
// flags for trade partners (two-letter codes); "OTHER" gets a plain grey tile
function shopFlagSrc(a2) {
  if (!a2 || a2 === 'OTHER') return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23d6d4cf'/%3E%3C/svg%3E";
  return 'https://flagcdn.com/w40/' + String(a2).toLowerCase() + '.png';
}

// ---------- the shop button (or the "Soon" teaser while the shop is off) ----------
const SHOP_ICON = '<svg class="shop-ico" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M5 13h22v14H5z" fill="#fff" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 7h24l-1.5 6.2a3 3 0 0 1-5.6.6 3 3 0 0 1-5.6 0 3 3 0 0 1-5.6 0 3 3 0 0 1-5.6-.6z" fill="var(--awn)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.6 7l-.9 6.8M16 7v6.8M22.4 7l.9 6.8" stroke="currentColor" stroke-width="1.4"/><path d="M13 27v-7h6v7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const LS_SHOP_TEASER = 'energle_shop_teaser_v1';
function shopTeaserSeen() { try { return localStorage.getItem(LS_SHOP_TEASER) === '1'; } catch (e) { return false; } }
function shopButtonHTML() {
  return '<button type="button" id="shop-btn" class="shop-btn is-soon" aria-label="Clue Shop">' + SHOP_ICON
    + '<span class="shop-lbl">Clue Shop</span><span class="shop-soon">Soon</span><span class="shop-badge" hidden></span></button>';
}
function shopState(c) {
  const left = MAX_GUESSES - cellsUsed();
  if (SHOP.owned().includes(c.k)) return 'owned';
  if (guesses.length < shopOpensAfter()) return 'locked';
  return left - c.cost >= 1 ? 'buy' : 'broke';
}
function updateShopButton() {
  const btn = document.getElementById('shop-btn'); if (!btn) return;
  const live = SHOP.on();
  if (!live) {
    // teaser: after the first guess of the daily, the little shop jolts a couple of times, until the player has opened it once
    btn.className = 'shop-btn is-soon' + (MODE === 'normal' && guesses.length >= 1 && !gameOver && !shopTeaserSeen() ? ' is-calling' : '');
    btn.setAttribute('aria-label', 'Clue Shop: coming soon'); btn.removeAttribute('aria-disabled');
    const b = btn.querySelector('.shop-badge'); if (b) b.hidden = true;
    return;
  }
  const locked = guesses.length < shopOpensAfter() || gameOver;
  const n = locked ? 0 : SHOP.cards().filter(c => shopState(c) === 'buy').length;
  btn.className = 'shop-btn' + (locked ? ' is-locked' : '') + (n ? ' has-cards' : '') + (n && !SHOP.seen && !SHOP.owned().length ? ' is-calling' : '');
  btn.setAttribute('aria-disabled', locked ? 'true' : 'false');
  btn.setAttribute('aria-label', locked ? (gameOver ? 'Clue Shop: the game is over' : 'Clue Shop: opens after your first guess') : 'Clue Shop: trade guesses for clue cards');
  btn.title = btn.getAttribute('aria-label');
  if (!locked) hideLockTip();
  const b = btn.querySelector('.shop-badge');
  if (b) { b.hidden = locked || !n; b.textContent = n; }
}
document.addEventListener('click', e => {
  const btn = e.target.closest('#shop-btn'); if (!btn) return;
  if (!SHOP.on()) {
    try { localStorage.setItem(LS_SHOP_TEASER, '1'); } catch (err) {}
    btn.classList.remove('is-calling');
    lockTip(btn, '<strong>The Clue Shop is coming soon.</strong> Trade spare guesses for clue cards: renewables potential, underground riches, fuel and power trade, people and power.', false);
    return;
  }
  if (gameOver) { lockTip(btn, '<strong>The game is over.</strong> Every clue card is shown above your guesses.', false); return; }
  if (guesses.length < shopOpensAfter()) { lockTip(btn, '<strong>Make your first guess to open the Clue Shop.</strong> Then trade spare guesses for clue cards.', false); return; }
  hideLockTip(); SHOP.open = true; SHOP.seen = true; SHOP.confirm = null; updateShopButton(); renderShopModal();
});

// ---------- the shop window ----------
const SHOP_ART = {
  nature: '<svg viewBox="0 0 200 110" preserveAspectRatio="none"><g fill="#e0b225" fill-opacity=".7">' + [20, 30, 46, 60, 70, 74, 72, 62, 48, 34, 22, 16].map((h, i) => '<rect x="' + (8 + i * 8) + '" y="' + (70 - h * 0.8) + '" width="6" height="' + (h * 0.8) + '"/>').join('') + '</g><g fill="#5ab88a" fill-opacity=".7">' + [44, 42, 40, 36, 32, 30, 30, 31, 34, 38, 42, 44].map((h, i) => '<rect x="' + (108 + i * 7.5) + '" y="' + (70 - h) + '" width="5.5" height="' + h + '"/>').join('') + '</g><rect x="8" y="84" width="90" height="7" rx="3" fill="#4a90c4" fill-opacity=".6"/><rect x="108" y="80" width="40" height="5" rx="2" fill="#9c8b74"/><rect x="108" y="88" width="70" height="5" rx="2" fill="#9c8b74"/><rect x="108" y="96" width="55" height="5" rx="2" fill="#9c8b74"/></svg>',
  under: '<svg viewBox="0 0 200 110" preserveAspectRatio="none"><g fill="#f0efeb" stroke="#d6d3cc">' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => '<rect x="' + (10 + (i % 4) * 46) + '" y="' + (12 + Math.floor(i / 4) * 30) + '" width="40" height="24" rx="4"/>').join('') + '</g><rect x="10" y="12" width="40" height="24" rx="4" fill="#eef0f3" stroke="#5b6573" stroke-width="2"/><rect x="148" y="42" width="40" height="24" rx="4" fill="#eef0f3" stroke="#5b6573" stroke-width="2"/><rect x="10" y="84" width="180" height="10" rx="3" fill="#eeede9"/><rect x="10" y="84" width="60" height="10" rx="3" fill="#5b6573" fill-opacity=".6"/></svg>',
  trade: '<svg viewBox="0 0 200 110" preserveAspectRatio="none"><path d="M0 18 C80 18 80 46 100 46 L100 64 C80 64 80 38 0 38Z" fill="#d9773f" fill-opacity=".55"/><path d="M0 46 C80 46 80 64 100 64 L100 78 C80 78 80 60 0 60Z" fill="#6b4a2b" fill-opacity=".55"/><path d="M0 70 C80 70 80 78 100 78 L100 86 C80 86 80 80 0 80Z" fill="#3f86b8" fill-opacity=".55"/><path d="M108 50 C130 50 140 30 200 30 L200 44 C140 44 130 60 108 60Z" fill="#b07a3c" fill-opacity=".55"/><rect x="98" y="40" width="12" height="50" rx="3" fill="#1a1a1a"/></svg>',
  market: '<svg viewBox="0 0 200 110" preserveAspectRatio="none"><rect x="98" y="8" width="2" height="94" fill="#cfcdc7"/><rect x="40" y="14" width="58" height="10" rx="2" fill="#e0218a" fill-opacity=".55"/><rect x="100" y="14" width="14" height="10" rx="2" fill="#3f3cbb" fill-opacity=".55"/><rect x="62" y="36" width="36" height="10" rx="2" fill="#e0218a" fill-opacity=".55"/><rect x="100" y="36" width="52" height="10" rx="2" fill="#3f3cbb" fill-opacity=".55"/><rect x="80" y="58" width="18" height="10" rx="2" fill="#e0218a" fill-opacity=".55"/><rect x="100" y="58" width="44" height="10" rx="2" fill="#3f3cbb" fill-opacity=".55"/><path d="M10 96 C40 92 50 104 80 100 C110 96 140 84 190 90" fill="none" stroke="#d9773f" stroke-width="3"/></svg>',
  people: '<svg viewBox="0 0 200 110" preserveAspectRatio="none"><g fill="#4a4a46"><path d="M10 40 l12 -10 l12 10 v14 h-24z"/><path d="M40 40 l12 -10 l12 10 v14 h-24z"/><path d="M70 40 l12 -10 l12 10 v14 h-24z"/></g><g fill="#d6d4cf"><path d="M100 40 l12 -10 l12 10 v14 h-24z"/></g><rect x="130" y="30" width="60" height="8" rx="4" fill="url(#pvt)"/><defs><linearGradient id="pvt"><stop offset="0" stop-color="#4a90c4"/><stop offset="1" stop-color="#d9773f"/></linearGradient></defs><rect x="12" y="74" width="176" height="7" rx="3" fill="#eeede9"/><rect x="12" y="74" width="120" height="7" rx="3" fill="#8a8a86"/><rect x="12" y="90" width="176" height="7" rx="3" fill="#eeede9"/><rect x="12" y="90" width="70" height="7" rx="3" fill="#8a8a86"/></svg>'
};
function batteryHTML(left, lose = 0) {
  const keep = left - lose, tone = keep >= 4 ? 'is-high' : keep >= 2 ? 'is-mid' : 'is-low';
  return '<span class="battery" aria-hidden="true"><span class="battery-body">'
    + Array.from({ length: MAX_GUESSES }, (_, i) => '<span class="battery-cell' + (i < keep ? ' is-on ' + (lose ? tone : (left >= 4 ? 'is-high' : left >= 2 ? 'is-mid' : 'is-low')) : i < left ? ' is-lose' : '') + '"></span>').join('')
    + '</span><span class="battery-cap"></span></span>';
}
function renderShopModal() {
  let m = document.getElementById('shop-modal');
  if (!SHOP.open) { if (m) m.remove(); return; }
  if (!m) { m = document.createElement('div'); m.id = 'shop-modal'; m.className = 'sh-modal'; document.body.appendChild(m); }
  const left = MAX_GUESSES - cellsUsed(), locked = guesses.length < shopOpensAfter();
  const tiles = SHOP.cards().map(c => {
    const st = shopState(c);
    const btn = st === 'owned' ? 'Opened' : st === 'locked' ? 'After your 1st guess' : st === 'broke' ? 'Needs ' + (c.cost + 1) + ' left' : 'Buy';
    return '<article class="sh-card is-' + st + '"><div class="sh-preview"><div class="sh-art" aria-hidden="true">' + SHOP_ART[c.k] + '</div>'
      + (st === 'locked' || st === 'broke' ? '<span class="sh-lock"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>' : '')
      + '</div>'
      + '<div class="sh-body"><span class="sh-name">' + c.name + '</span><span class="sh-desc">' + c.desc + '</span><span class="sh-src">' + c.src + '</span></div>'
      + '<div class="sh-foot"><span class="sh-price">' + cellsHTML(c.cost) + guessWord(c.cost) + '</span>'
      + '<button type="button" class="sh-buy" data-k="' + c.k + '"' + (st === 'buy' ? '' : ' disabled') + '>' + btn + '</button></div></article>';
  }).join('');
  const cc = SHOP.confirm && SHOP_CARDS.find(c => c.k === SHOP.confirm);
  m.innerHTML = '<div class="sh-backdrop" data-close="1"></div>'
    + '<div class="sh-box" role="dialog" aria-modal="true" aria-label="Clue Shop">'
    + '<div class="sh-head"><span class="sh-sign" aria-hidden="true">' + SHOP_ICON.replace('class="shop-ico"', 'style="--awn:#f5c842;color:#1a1a1a"') + '</span>'
    + '<span class="sh-titles"><span class="sh-title">Clue Shop</span><span class="sh-sub">Trade guesses for clue cards · <button type="button" class="sh-how" data-how="1">How it works</button></span></span>'
    + '<button type="button" class="hub-close" data-close="1" aria-label="Close">×</button></div>'
    + '<div class="sh-wallet">' + batteryHTML(left) + '<span class="sh-wallet-txt"><strong>' + left + '</strong> guess' + (left === 1 ? '' : 'es') + ' left · your last guess can never be spent · opened cards appear under the charts</span></div>'
    + '<div class="sh-grid">' + tiles + '</div>'
    + '<p class="sh-note">' + (locked ? 'Have a look now: cards open after your first guess.' : 'Every card you skip is revealed for free once the game is over.') + '</p>'
    + (cc ? '<div class="sh-confirm" role="alertdialog" aria-modal="true" aria-label="Confirm purchase"><div class="sh-cbox">'
      + '<span class="sh-ctitle">Open “' + cc.name + '”?</span>'
      + '<span class="sh-ctext">It costs <strong>' + guessWord(cc.cost) + '</strong>. You’ll have <strong>' + (left - cc.cost) + '</strong> left to find the country. If its sources have nothing on this country, it’s free and opens empty.</span>'
      + '<span class="sh-cbat">' + batteryHTML(left, cc.cost) + '</span>'
      + '<div class="sh-cbtns"><button type="button" class="sh-cbtn" data-cancel="1">Keep my guesses</button><button type="button" class="sh-cbtn sh-cbtn--dark" data-confirm="1">Open for ' + guessWord(cc.cost) + '</button></div>'
      + '</div></div>' : '')
    + '</div>';
  const focus = m.querySelector(cc ? '[data-confirm]' : '.sh-buy:not([disabled])') || m.querySelector('.hub-close');
  if (focus) focus.focus({ preventScroll: true });
}
function closeShopModal() { SHOP.open = false; SHOP.confirm = null; const m = document.getElementById('shop-modal'); if (m) m.remove(); }
document.addEventListener('click', e => {
  const m = e.target.closest('#shop-modal'); if (!m) return;
  if (e.target.closest('[data-close]')) { closeShopModal(); return; }
  if (e.target.closest('[data-how]')) { closeShopModal(); showShopIntro(); return; }
  const buy = e.target.closest('.sh-buy');
  if (buy && !buy.disabled) { SHOP.confirm = buy.dataset.k; renderShopModal(); return; }
  if (e.target.closest('[data-cancel]')) { SHOP.confirm = null; renderShopModal(); return; }
  if (e.target.closest('[data-confirm]')) buyCard(SHOP.confirm);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && SHOP.open) { if (SHOP.confirm) { SHOP.confirm = null; renderShopModal(); } else closeShopModal(); } });

function addCardLogRow(c, cost, animate = true) {
  if (!cost) {                       // no data for today's country: free, and the log says so
    const row = document.createElement('div'); row.className = 'sp-logrow sp-logrow--free' + (animate && !REDUCED_MOTION ? ' gr-anim' : '');
    row.innerHTML = '<span class="sp-lognum">·</span><span>Opened <strong>' + c.name + '</strong>: no data for this country</span><span class="sp-logcost">free</span>';
    const list = document.getElementById('guesses'); if (list) list.insertBefore(row, list.firstChild);
    return;
  }
  const step0 = cellsUsed() - cost;
  const lbl = cost === 1 ? String(step0 + 1) : (step0 + 1) + '–' + (step0 + cost);
  const row = document.createElement('div'); row.className = 'sp-logrow' + (animate && !REDUCED_MOTION ? ' gr-anim' : '');
  row.innerHTML = '<span class="sp-lognum">' + lbl + '</span>' + cellsHTML(cost, 'sp-cell sp-cell--log') + '<span>Opened <strong>' + c.name + '</strong></span><span class="sp-logcost">' + guessWord(cost) + '</span>';
  const list = document.getElementById('guesses'); if (list) list.insertBefore(row, list.firstChild);
}
function buyCard(k) {
  const c = SHOP_CARDS.find(x => x.k === k);
  if (!c || !SHOP.on() || shopState(c) !== 'buy') return;
  const cost = cardHasData(k) ? c.cost : 0;          // no data: the guesses are not taken
  SHOP.events.push({ t: 'c', k, cost }); SHOP.justBought = k;
  closeShopModal();
  renderLives(cost > 0);
  addCardLogRow(c, cost);
  saveDailyState();
  renderClueCards();
  const card = document.querySelector('#clue-cards .is-new');
  if (card && card.scrollIntoView) card.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'nearest' });
  // the cards and guesses share the six cells: a purchase can never end the game (the last guess is never for sale)
}

// ---------- clue cards under the charts ----------
let CARD_SCOPE = null, CARD_SCOPE_ISO = null;
let CARDS_RESTORING = false;
let CARDS_VIEW = 'game';               // 'atlas' while a country page of the atlas shows its cards          // while a saved game is rebuilt: no scroll anchoring (the page opens at the top)
// stand-in figures for the parts a country has no data for: they are only ever drawn as an empty card
const CARD_BLANK = { sun: Array(12).fill(0), wind: Array(12).fill(0), rain: 0, flow: 0, terr: [[0, 0], [1, 0]], elevMean: 0,
  fossil: { oil: [0, null, null], gas: [0, null, null], coal: [0, null, null] }, minerals: {}, rents: { oil: 0, gas: 0, coal: 0, min: 0 },
  access: [0, 0], cook: 0, cuts: null, cold: 0, hot: 0, coldM: 'Jan', hotM: 'Jul', hdd: 0, cdd: 0, urban: 0, gdp: 0, industry: 0 };
// world averages, the same way: a figure a refresh lost reads as 0, so one gap can't stop every card from drawing
const WORLD_BLANK = { cdd: 0, cook: 0, cutsFirms: 0, cutsLoss: 0, cutsN: 0, elevMean: 0, flow: 0, gdp: 0, hdd: 0, industry: 0, n: 0, rain: 0, rent: 0,
  sunYear: 0, terrBins: [], urban: 0, wind: 0 };
const noNulls = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v != null));
function cardScope() {
  const e = Object.assign({}, CARD_BLANK, noNulls(shopEntry()));
  const w = CARDS_DATA && CARDS_DATA.world && CARDS_DATA.world.cards;
  const v3 = cardsV3Vals({ C: e, scene: 'two', W: w ? Object.assign({}, WORLD_BLANK, noNulls(w)) : null });
  const info = ALL_DATA[target.name], yd = (info && info.years[info.latestYear]) || {};
  const v2 = shopV2Vals({ europe: true, IN: (e.trade || {}).IN, OUT: (e.trade || {}).OUT, cov: (e.trade || {}).cov, NB: (e.elec || {}).NB || [], demand: yd.Demand });
  const r = Object.assign({}, v3);
  ['buyTot', 'sellTot', 'buyVals', 'sellVals', 'nbImp', 'nbExp', 'grossTot', 'grossShare', 'tradeBands', 'tradeLeft', 'tradeRight', 'fuelKey',
   'hubY', 'hubH', 'hubPos', 'hubLPos', 'tradeAria', 'tradeViews', 'hasVol', 'noVol', 'covTxt', 'neighbours', 'dayPts', 'dayArea', 'avgLine'].forEach(k => { r[k] = v2[k]; });
  r.tradeYear = (e.trade || {}).year || '';
  r.elecYear = (e.elec || {}).year || '';
  // card dates (test page): the year each card's data is from ('long-term avg' for climate averages)
  const dt = e.dates || {}, sep = v => v ? ' · ' + v : '';
  r.natDate = sep(dt.nature); r.underDate = sep(dt.under); r.peopleDate = sep(dt.people);
  r.noNeighbours = !((e.elec || {}).NB || []).some(n => n[2] + n[3] > 0);
  return r;
}
function renderClueCards() {
  const host = document.getElementById('clue-cards'); if (!host) return;
  CARDS_VIEW = 'game';
  if (!SHOP.on()) { host.innerHTML = ''; return; }
  if (CARD_SCOPE_ISO !== target.iso3) {
    try { CARD_SCOPE = cardScope(); CARD_SCOPE_ISO = target.iso3; } catch (err) { console.error('clue cards', err); host.innerHTML = ''; return; }
  }
  const owned = SHOP.owned(), all = SHOP.cards();
  const shown = all.filter(c => gameOver || owned.includes(c.k));
  if (!shown.length) { host.innerHTML = ''; return; }
  // keep the guesses where they are on screen while cards appear above them (no jolt at the end of a game)
  const anchor = document.getElementById('guess-head'), before = anchor ? anchor.getBoundingClientRect().top : null;
  const html = shown.map(c => {
    const have = owned.includes(c.k), cost = (SHOP.events.find(e => e.t === 'c' && e.k === c.k) || c).cost;
    if (!cardHasData(c.k)) return emptyCardHTML(c, have);
    const o = { cls: 'ic-card v3-card' + (c.full ? ' is-full' : ' is-half') + (have ? '' : ' is-unused') + (have && c.k === SHOP.justBought ? ' is-new' : ''),
      tagCls: have ? 'ic-cost' : 'ic-cost ic-cost--unused ic-cost--icon', tag: have ? 'Bought for ' + guessWord(cost) : '',
      tagTitle: have ? '' : 'Not opened: revealed after the game',
      cells: have ? Array.from({ length: cost }, () => ({})) : [] };
    try { return flagCard(tplRender(c.k, Object.assign(Object.create(CARD_SCOPE), { o })), ((shopEntry() || {}).flags || {})[c.k]); } catch (err) { console.error('card ' + c.k, err); return ''; }
  }).join('');
  const nOwned = owned.length, nOther = all.length - nOwned;
  const sub = gameOver ? (nOwned ? 'You opened ' + nOwned + (nOther ? ' · the other ' + nOther + ' are revealed too' : '') : 'You played without any: here is what they held')
    : nOwned + ' opened';
  host.innerHTML = '<div class="ic-sechead"><span class="section-title">Clue cards</span><span class="ic-secsub">' + sub + '</span></div><div class="ic-slot">' + html + '</div>';
  packCards(host);
  if (anchor && before !== null && !SHOP.justBought && !CARDS_RESTORING) { const d = anchor.getBoundingClientRect().top - before; if (Math.abs(d) > 1) window.scrollBy(0, d); }
  SHOP.justBought = null;
}
// a card whose sources disagree with the main chart (or carry a known error): a red asterisk by its title and a note above its source line
function flagCard(html, note) {
  if (!note) return html;
  const box = document.createElement('div'); box.innerHTML = html;
  const card = box.firstElementChild, title = card && card.querySelector('.ic-title');
  if (!title) return html;
  const star = document.createElement('span'); star.className = 'ic-flag'; star.textContent = '*'; star.title = note;
  const words = document.createElement('span');                 // the title's words in one inline box, so the asterisk sits right after them
  [...title.childNodes].filter(n => n.nodeType === 3).forEach(n => words.appendChild(n));
  words.appendChild(star); title.appendChild(words);
  const p = document.createElement('p'); p.className = 'ic-flagnote';
  const s2 = document.createElement('span'); s2.className = 'ic-flag'; s2.textContent = '* '; p.appendChild(s2); p.appendChild(document.createTextNode(note));
  const src = card.querySelector('.ic-src'); if (src) src.parentNode.insertBefore(p, src); else card.appendChild(p);
  return box.innerHTML;
}
// a card with no data for today's country: unmistakably empty
function emptyCardHTML(c, have) {
  const isNew = have && c.k === SHOP.justBought;
  return '<section class="ic-card v3-card is-half is-empty' + (have ? '' : ' is-unused') + (isNew ? ' is-new' : '') + '">'
    + '<div class="ic-head"><span class="ic-title"><span class="ic-ico" aria-hidden="true"></span>' + c.name + '</span>'
    + '<span class="ic-cost ic-cost--free">' + (have ? 'No data · free' : 'No data') + '</span></div>'
    + '<div class="ic-none"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 18L18 6" stroke="currentColor" stroke-width="1.8"/></svg>'
    + '<strong>No data for this country</strong><span>Sources checked: ' + c.src + '.' + (have ? ' No guess was spent.' : '') + '</span></div></section>';
}
// the atlas: every card of the country, open and free (a reference, not a game)
function renderAtlasCards() {
  const host = document.getElementById('clue-cards'); if (!host) return;
  CARDS_VIEW = 'atlas';
  if (!CARDS_DATA || !target) { host.innerHTML = ''; return; }
  try { CARD_SCOPE = cardScope(); CARD_SCOPE_ISO = target.iso3; } catch (err) { console.error('atlas cards', err); host.innerHTML = ''; return; }
  const flags = (shopEntry() || {}).flags || {};
  const html = SHOP_CARDS.map(c => {
    if (!cardHasData(c.k)) return emptyCardHTML(c, false);
    const o = { cls: 'ic-card v3-card' + (c.full ? ' is-full' : ' is-half'), tagCls: 'ic-cost ic-cost--none', tag: '', tagTitle: '', cells: [] };
    try { return flagCard(tplRender(c.k, Object.assign(Object.create(CARD_SCOPE), { o })), flags[c.k]); } catch (err) { console.error('card ' + c.k, err); return ''; }
  }).join('');
  host.innerHTML = '<div class="ic-sechead"><span class="section-title">Clue cards</span><span class="ic-secsub">All five, from open data</span></div><div class="ic-slot">' + html + '</div>';
  packCards(host);
}
// pack the half-width cards into two columns of nearly equal height; Fuel Trade (full width) goes underneath.
// A lone half-width card takes the full row. Phones: one column.
function packCards(host) {
  const slot = host.querySelector('.ic-slot'); if (!slot) return;
  const cards = [...slot.children];
  const halves = cards.filter(c => c.classList.contains('is-half')), fulls = cards.filter(c => c.classList.contains('is-full'));
  if (halves.length === 1) { halves[0].classList.replace('is-half', 'is-full'); slot.appendChild(halves[0]); fulls.forEach(f => slot.appendChild(f)); return; }
  if (halves.length < 2 || window.matchMedia('(max-width: 600px)').matches) return;
  const h = new Map(halves.map(c => [c, c.getBoundingClientRect().height]));
  const cols = [[], []], tot = [0, 0];
  [...halves].sort((a, b) => h.get(b) - h.get(a)).forEach(c => { const i = tot[0] <= tot[1] ? 0 : 1; cols[i].push(c); tot[i] += h.get(c) + 12; });
  cols.forEach(col => col.sort((a, b) => cards.indexOf(a) - cards.indexOf(b)));
  if (tot[1] > tot[0]) cols.reverse();            // the taller column on the left
  const wrap = document.createElement('div'); wrap.className = 'ic-cols';
  cols.forEach(col => { const d = document.createElement('div'); d.className = 'ic-col'; col.forEach(c => d.appendChild(c)); wrap.appendChild(d); });
  slot.textContent = ''; slot.appendChild(wrap); fulls.forEach(f => slot.appendChild(f));
}
let packTimer = null;
window.addEventListener('resize', () => { clearTimeout(packTimer); packTimer = setTimeout(() => { if (CARDS_VIEW === 'atlas') renderAtlasCards(); else if (SHOP.on()) renderClueCards(); }, 200); });

// legends: hover (or tap) an entry to pick out its part of the chart, and its numbers
function hlSet(card, key) {
  if (!card) return;
  card.querySelectorAll('.is-hl').forEach(el => el.classList.remove('is-hl'));
  card.classList.remove('hl-on', 'hl-world');
  card.querySelectorAll('[data-hl].is-act').forEach(el => el.classList.remove('is-act'));
  card.querySelectorAll('.is-swapped').forEach(t => { t.textContent = t.dataset.orig; delete t.dataset.orig; t.classList.remove('is-swapped'); });
  card.querySelectorAll('.hl-lgdim').forEach(el => el.classList.remove('hl-lgdim'));
  if (!key) return;
  if (key === 'world:all') { card.classList.add('hl-world'); return; }
  const group = key.split(':')[0];
  card.classList.add('hl-on');
  card.querySelectorAll('[data-hl-target^="' + group + ':"]').forEach(el => { el.classList.add('hl-dim'); if (el.getAttribute('data-hl-target') === key) el.classList.add('is-hl'); });
  card.querySelectorAll('[data-hl="' + key + '"]').forEach(el => el.classList.add('is-act'));
  card.querySelectorAll('[data-hl^="' + group + ':"]').forEach(el => { if (!el.classList.contains('is-act')) el.classList.add('hl-lgdim'); });
  card.querySelectorAll('[data-hl-any]').forEach(el => {
    const list = (el.getAttribute('data-hl-any') || '').split(' ');
    if (!list.some(x => x.startsWith(group + ':'))) return;
    el.classList.add('hl-dim'); if (list.includes(key)) el.classList.add('is-hl');
  });
  card.querySelectorAll('[data-vals]').forEach(el => {
    let vals; try { vals = JSON.parse(el.getAttribute('data-vals') || 'null'); } catch (e) { vals = null; }
    if (!vals || !(key in vals)) return;
    const t = el.querySelector('.ft-val') || el;
    if (t.dataset.orig === undefined) t.dataset.orig = t.textContent;
    t.textContent = vals[key]; t.classList.add('is-swapped');
  });
}
// Fuel Trade: US$ or barrels of oil equivalent a day (one choice for every card on the page, remembered)
const LS_FTU = 'energle_ftu';
function setFuelUnit(u) {
  document.documentElement.classList.toggle('ft-boe', u === 'boe');
  try { localStorage.setItem(LS_FTU, u); } catch {}
}
try { if (localStorage.getItem(LS_FTU) === 'boe') document.documentElement.classList.add('ft-boe'); } catch {}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ftu]'); if (b) setFuelUnit(b.getAttribute('data-ftu')); });

['mouseover', 'focusin'].forEach(ev => document.addEventListener(ev, e => {
  const lg = e.target.closest && e.target.closest('#clue-cards [data-hl]'); if (!lg) return;
  hlSet(lg.closest('.ic-card'), lg.getAttribute('data-hl'));
}));
['mouseout', 'focusout'].forEach(ev => document.addEventListener(ev, e => {
  const lg = e.target.closest && e.target.closest('#clue-cards [data-hl]'); if (!lg) return;
  if (e.relatedTarget && lg.contains(e.relatedTarget)) return;
  const card = lg.closest('.ic-card'); hlSet(card, null); card.querySelectorAll('.hl-dim').forEach(el => el.classList.remove('hl-dim'));
}));

// ---------- share: a 💡 for every guess spent on a card ----------
function shopShareSquares() {
  if (!SHOP.cardCells()) return null;
  return SHOP.events.map(e => e.t === 'c' ? '💡'.repeat(e.cost) : shareSquare(e.c)).join('');
}

// ---------- the distance chart with clue cards on it (result card, stats) ----------
function shopPathHTML(won, mini, animate) {
  const items = []; let cell = 0;
  SHOP.events.forEach(e => {
    if (e.t === 'c' && !e.cost) return;              // a free (empty) card took no step
    if (e.t === 'c') { const c = SHOP_CARDS.find(x => x.k === e.k); items.push({ card: c, cost: e.cost, c0: cell, c1: cell + e.cost - 1 }); cell += e.cost; }
    else { items.push({ c: e.c, isAns: e.c.iso3 === target.iso3, h: e.c.iso3 === target.iso3 ? null : guessInfo(e.c), c0: cell, c1: cell }); cell += 1; }
  });
  const N = cell;
  const kmList = items.filter(p => p.c && !p.isAns).map(p => Math.max(1, p.h.km));
  const levelOf = distanceLevelFn(kmList.length ? kmList : [1000], won ? 0.22 : 0.36);
  let prevY = 0.6;
  items.forEach(p => {
    p.x = N > 1 ? ((p.c0 + p.c1) / 2) / (N - 1) : 0.5;
    if (p.card) p.y = prevY;
    else { p.y = p.isAns ? 0 : levelOf(Math.max(1, p.h.km)); prevY = p.y; }
    p.col = p.isAns ? WIN_RGB : p.card ? null : closeRGB(p.h.prox);
  });
  const RUN = Math.min(1.6, 0.4 + 0.3 * Math.max(0, N - 1)), START = 0.35;
  const at = p => START + RUN * p.x;
  const X = p => (p.x * 100).toFixed(2), Y = p => ((1 - p.y) * 100).toFixed(2);
  let grid = '<span class="dc-grid dc-grid--base" style="top:100%">' + (mini ? '' : '<span class="dc-yl">0</span>') + '</span>';
  if (!mini && kmList.length) {
    const lo = Math.min(...kmList), hi = Math.max(...kmList);
    const ticks = [50, 100, 200, 500, 1000, 2000, 5000, 10000, 15000, 20000]
      .filter(c => c >= lo * 0.8 && c <= hi * 1.15).map(c => [c, levelOf(c)]).filter(t => t[1] <= 1.06).sort((a, b) => b[1] - a[1]);
    const kept = [];
    ticks.forEach(t => { if (t[1] >= 0.12 && kept.every(k => Math.abs(k[1] - t[1]) >= 0.18)) kept.push(t); });
    kept.forEach(t => { grid += '<span class="dc-grid" style="top:' + ((1 - t[1]) * 100).toFixed(2) + '%"><span class="dc-yl">' + chartNum(t[0]) + '</span></span>'; });
    grid += '<span class="dc-yt">km</span>';
  }
  let svg = '';
  if (items.length > 1) {
    const segs = items.map((p, i) => p.card && i > 0 ? '<line class="cp-seg" x1="' + X(items[i - 1]) + '" y1="' + Y(p) + '" x2="' + X(p) + '" y2="' + Y(p) + '"/>' : '').join('');
    svg = '<div class="dc-reveal" style="--dur:' + RUN.toFixed(2) + 's;--at:' + START + 's;--end:100%">'
      + '<svg class="dc-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
      + '<polyline class="dc-line" points="' + items.map(p => X(p) + ',' + Y(p)).join(' ') + '"/>' + segs + '</svg></div>';
  }
  let drop = '';
  const lastG = items.filter(p => p.c && !p.isAns).pop();
  if (!won && lastG) {
    drop = '<svg class="dc-svg dc-dropsvg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style="--at:' + (START + RUN).toFixed(2) + 's">'
      + '<line class="dc-drop" x1="' + X(lastG) + '" y1="' + Y(lastG) + '" x2="' + X(lastG) + '" y2="100"/></svg>'
      + (mini ? '' : '<span class="dc-droplbl" style="left:' + X(lastG) + '%;top:' + ((1 - lastG.y / 2) * 100).toFixed(2) + '%;--at:' + (START + RUN).toFixed(2) + 's">'
        + chartNum(lastG.h.km) + '<span class="u-long"> km</span></span>');
  }
  const CARD_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="#fff" stroke="#b08a2a" stroke-width="1.8"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" stroke="#b08a2a" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const nodes = items.map(p => {
    const pos = 'left:' + X(p) + '%;top:' + Y(p) + '%';
    if (p.card) return '<span class="dc-node" style="' + pos + '"><span class="cp-card" style="--at:' + at(p).toFixed(2) + 's" title="' + escHtml(p.card.name + ', ' + guessWord(p.cost)) + '">' + CARD_ICON + '</span></span>';
    const title = p.isAns ? p.c.name + ', the answer' : p.c.name + ', ' + chartKm(p.h.km) + ' away (' + p.h.prox + '% close)';
    return '<span class="dc-node" style="' + pos + '"><span class="go-node' + (p.isAns ? ' go-node--answer' : '') + '" style="--cl:' + p.col.join(',') + ';--at:' + at(p).toFixed(2) + 's" title="' + escHtml(title) + '">'
      + '<span class="go-ring">' + flagImg(p.c.iso3, 'go-flag') + '</span>'
      + (p.isAns && !mini ? '<span class="go-badge" aria-hidden="true">✓</span><span class="go-burst" aria-hidden="true"></span>' : '') + '</span></span>';
  }).join('');
  let labels = '', xs = '';
  if (!mini) {
    labels = items.map((p, i) => {
      if (p.card) return '<span class="cp-lbl" style="left:' + X(p) + '%;top:' + Y(p) + '%">' + escHtml(p.card.name) + '</span>';
      if (p.isAns || (!won && p === lastG)) return '';
      return '<span class="dc-lbl dc-lbl--' + (i === 0 && items.length > 1 ? 'l' : 'c') + '" style="left:' + X(p) + '%;top:' + Y(p) + '%;--at:' + at(p).toFixed(2) + 's">' + chartNum(p.h.km) + '<span class="u-long"> km</span></span>';
    }).join('');
    xs = '<div class="dc-x">' + items.map(p => p.isAns
      ? '<span class="dc-x-ans" style="left:' + X(p) + '%;color:#2f7a4d">' + escHtml(p.c.name) + '</span>'
      : '<span' + (p.card ? ' class="cp-x"' : '') + ' style="left:' + X(p) + '%">' + (p.c0 === p.c1 ? p.c0 + 1 : (p.c0 + 1) + '–' + (p.c1 + 1)) + '</span>').join('') + '</div>';
  }
  const label = 'Distance to the answer, step by step: ' + items.map(p => p.card ? p.card.name + ' (clue card)' : p.isAns ? 'the answer' : chartKm(p.h.km)).join(', ')
    + (won ? '' : (MODE === 'normal' ? '. Today’s country was ' : '. The country was ') + target.name);
  const key = !mini ? '<div class="cp-key"><span><span class="cp-card cp-card--key" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="#fff" stroke="#b08a2a" stroke-width="2"/></svg></span>clue card: the guesses it cost, no new distance</span></div>' : '';
  return { html: '<div class="dc cp-dc' + (mini ? ' dc--mini' : '') + (items.length === 1 ? ' dc--one' : '') + (won ? '' : ' dc--lost') + (animate && !REDUCED_MOTION ? ' go-anim' : '') + '" role="img" aria-label="' + escHtml(label) + '">'
      + '<div class="dc-plot">' + grid + '<div class="dc-in">' + svg + drop + nodes + labels + '</div></div>' + xs + '</div>' + key,
    doneAt: START + RUN + 0.2 };
}

// ---------- usage, for setting prices: anonymous running totals per day and card (record_cards) ----------
async function recordCardsOnce(won) {
  if (!SHOP.on() || SHOP.sent) return;
  SHOP.sent = true;
  let g = 0; const cards = [], costs = [], steps = [];
  SHOP.events.forEach(e => { if (e.t === 'g') g++; else if (e.cost) { cards.push(e.k); costs.push(e.cost); steps.push(g); } });
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/record_cards', {
      method: 'POST', headers: SB_HEADERS,
      body: JSON.stringify({ p_day: getDayNumber(), p_cards: cards, p_costs: costs, p_steps: steps, p_won: !!won, p_guesses: guesses.length, p_opened: SHOP.seen || cards.length > 0 })
    });
    if (!res.ok) SHOP.sent = false;
  } catch (e) { SHOP.sent = false; }
  saveDailyState();
}

// ============================================================
//  LAUNCH-WEEK INTRO: four short steps on the shop, shown once per device during the 7 days
//  from SHOP_LAUNCH_DAY (and any time from "How it works" in the shop). Skippable at every step.
// ============================================================
const LS_SHOP_INTRO = 'energle_shop_intro_v1';
function maybeShowShopIntro() {
  if (!SHOP.on()) return;
  // the preview link (?shop=on) shows it straight away; after launch, during the 7 days from SHOP_LAUNCH_DAY
  const d = getDayNumber();
  if (!SHOP_TEST && (SHOP_LAUNCH_DAY == null || d < SHOP_LAUNCH_DAY || d > SHOP_LAUNCH_DAY + 6)) return;
  try { if (localStorage.getItem(LS_SHOP_INTRO)) return; } catch (e) { return; }
  // wait for any other "What's new" window to close first
  let tries = 0;
  const go = () => { if (document.getElementById('notice-modal') || document.getElementById('username-modal')) { if (++tries < 120) setTimeout(go, 500); return; } showShopIntro(); };
  setTimeout(go, REDUCED_MOTION ? 0 : 900);
}
function shopIntroSteps() {
  const cell = cls => '<span class="battery-cell ' + cls + '"></span>';
  const bat = '<span class="battery si-bat" aria-hidden="true"><span class="battery-body">' + cell('is-on is-high') + cell('is-on is-high') + cell('is-on is-high') + cell('is-on is-high') + cell('si-card') + cell('si-used') + '</span><span class="battery-cap"></span></span>';
  const tiles = SHOP_CARDS.map(c => '<span class="si-tile"><span class="si-art" aria-hidden="true">' + SHOP_ART[c.k] + '</span><span class="si-name">' + c.name + '</span><span class="si-cost">' + cellsHTML(c.cost) + guessWord(c.cost) + '</span></span>').join('');
  return [
    { art: '<span class="si-sign" aria-hidden="true">' + SHOP_ICON.replace('class="shop-ico"', 'class="si-shop" style="--awn:#f5c842;color:#1a1a1a"') + '</span>',
      title: 'New: the Clue Shop', text: 'Stuck after a guess? Next to the Guess button you’ll now find the Clue Shop: it trades spare guesses for clue cards about the country you’re guessing, in the daily, the archive and practice.' },
    { art: bat,
      title: 'You pay with guesses', text: 'Each card costs 1 cell of your battery. ' + (SHOP_OPENS_AFTER ? 'The shop opens after your first guess (straight away in practice), and your' : 'The shop is open from the very start, and your') + ' last guess can never be spent, so you always get a final try.' },
    { art: '<span class="si-tiles">' + tiles + '</span>',
      title: 'Five cards, five angles', text: 'From sun and wind to what lies underground, who it trades with and how people live. Each card is drawn from open data and shows its source. If the sources have nothing on that country, the card is free and opens empty.' },
    { art: '<span class="si-share" aria-hidden="true">🟥🟨💡🟩</span>',
      title: 'Every card counts', text: 'Cards count in your score like guesses, and show as 💡 when you share. Skip them and they’re all revealed for free once the game is over.' }
  ];
}
function showShopIntro() {
  if (document.getElementById('shop-intro')) return;
  try { localStorage.setItem(LS_SHOP_INTRO, '1'); } catch (e) {}
  const steps = shopIntroSteps(); let i = 0;
  const modal = document.createElement('div'); modal.id = 'shop-intro';
  const draw = () => {
    const s = steps[i], last = i === steps.length - 1;
    modal.innerHTML = '<div class="st-backdrop" data-si-skip="1"></div>'
      + '<div class="nt-box si-box" role="dialog" aria-modal="true" aria-labelledby="si-title">'
      + '<div class="si-top"><span class="nt-eyebrow">What’s new · ' + (i + 1) + ' of ' + steps.length + '</span>'
      + (last ? '' : '<button type="button" class="si-skip" data-si-skip="1">Skip</button>') + '</div>'
      + '<div class="si-art-wrap' + (i === 0 && !REDUCED_MOTION ? ' is-jolt' : '') + '">' + s.art + '</div>'
      + '<h2 class="nt-title" id="si-title">' + s.title + '</h2><p>' + s.text + '</p>'
      + '<div class="si-foot"><span class="si-dots" aria-hidden="true">' + steps.map((x, k) => '<span class="si-dot' + (k === i ? ' is-on' : '') + '"></span>').join('') + '</span>'
      + '<span class="si-btns">' + (i ? '<button type="button" class="si-back" data-si-back="1">Back</button>' : '')
      + '<button type="button" class="nt-btn si-next" data-si-next="1">' + (last ? 'Start playing' : 'Next') + '</button></span></div></div>';
    const b = modal.querySelector('[data-si-next]'); if (b) b.focus({ preventScroll: true });
  };
  const close = () => { modal.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight' && i < steps.length - 1) { i++; draw(); }
    else if (e.key === 'ArrowLeft' && i > 0) { i--; draw(); }
  };
  modal.addEventListener('click', e => {
    if (e.target.closest('[data-si-skip]')) { close(); return; }
    if (e.target.closest('[data-si-back]')) { i = Math.max(0, i - 1); draw(); return; }
    if (e.target.closest('[data-si-next]')) { if (i < steps.length - 1) { i++; draw(); } else close(); }
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(modal);
  draw();
}
