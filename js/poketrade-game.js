/**
 * PokéTrade Tycoon — Inline Full-Featured Pokémon Card Trading, Booster Pack Rip,
 * Real Estate Passive Income & Luxury Lifestyle Game.
 * Pure JavaScript (ES2020) — zero redirects, real official Pokémon TCG scans,
 * real 2025/2026 TCGplayer / PriceCharting USD market benchmarks.
 */
(function (global) {
  'use strict';

  const USD_TO_TWD = 32.94;
  const START_CASH = 12000;
  const SEASON_DAYS = 15;
  const PSA_FEE = 35;
  const PSA_DAYS = 2;
  const SAVE_KEY = 'poketrade_tycoon_best_v2';

  // Real 2025/2026 TCGplayer / PriceCharting USD market prices + real card scans
  const CARD_DEFS = [
    {
      id: 'umbreon_vmax',
      name: '月亮伊布 VMAX #215',
      en: 'Evolving Skies • Moonbreon',
      tag: 'KING GRAIL',
      tagColor: '#eab308',
      basePrice: 1580,
      vol: 0.11,
      img: './images/cards/swsh7-215.png',
    },
    {
      id: 'sunbreon',
      name: '月亮伊布 ex SIR #161',
      en: 'Prismatic Evolutions • Sunbreon',
      tag: 'ULTRA HOT',
      tagColor: '#f59e0b',
      basePrice: 1180,
      vol: 0.15,
      img: './images/cards/sv8pt5-161.png',
    },
    {
      id: 'rayquaza_vmax',
      name: '烈空坐 VMAX #218',
      en: 'Evolving Skies • Alt Art',
      tag: 'GRAIL',
      tagColor: '#22c55e',
      basePrice: 1075,
      vol: 0.12,
      img: 'https://images.pokemontcg.io/swsh7/218_hires.png',
    },
    {
      id: 'gengar_vmax',
      name: '耿鬼 VMAX #271',
      en: 'Fusion Strike • Alt Art',
      tag: 'COLLECTOR',
      tagColor: '#a855f7',
      basePrice: 975,
      vol: 0.14,
      img: './images/cards/swsh8-271.png',
    },
    {
      id: 'vangogh_pika',
      name: '梵谷皮卡丘 #085',
      en: 'SVP Black Star Promo',
      tag: 'ICONIC',
      tagColor: '#38bdf8',
      basePrice: 865,
      vol: 0.17,
      img: 'https://images.pokemontcg.io/svp/85_hires.png',
    },
    {
      id: 'giratina_v',
      name: '騎拉帝納 V #186',
      en: 'Lost Origin • Alt Art',
      tag: 'BLUE CHIP',
      tagColor: '#fb7185',
      basePrice: 755,
      vol: 0.13,
      img: './images/cards/swsh11-186.png',
    },
    {
      id: 'bubble_mew',
      name: '泡泡夢幻 ex #232',
      en: 'Paldean Fates • Bubble Mew',
      tag: 'SURGING',
      tagColor: '#f472b6',
      basePrice: 695,
      vol: 0.16,
      img: './images/cards/sv4pt5-232.png',
    },
    {
      id: 'charizard_151',
      name: '噴火龍 ex SIR #199',
      en: 'Scarlet & Violet: 151',
      tag: 'FLAGSHIP',
      tagColor: '#ff7029',
      basePrice: 315,
      vol: 0.15,
      img: './images/cards/sv3pt5-199.png',
    },
    {
      id: 'pikachu_238',
      name: '皮卡丘 ex SIR #238',
      en: 'Surging Sparks',
      tag: 'HOT HYPE',
      tagColor: '#facc15',
      basePrice: 210,
      vol: 0.19,
      img: './images/cards/sv8-238.png',
    },
    {
      id: 'charmander_168',
      name: '小火龍 IR #168',
      en: 'Scarlet & Violet: 151',
      tag: 'STARTER',
      tagColor: '#fb923c',
      basePrice: 82,
      vol: 0.18,
      img: 'https://images.pokemontcg.io/sv3pt5/168_hires.png',
    },
  ];

  // Real Booster Pack Pools (with genuine Pokémon TCG card scans!)
  const PACK_DEFS = [
    {
      id: 'sv151',
      name: '151 寶可夢補充包',
      desc: '經典關都夢幻回歸！有機會開出噴火龍 ex #199 ($315)、小火龍 IR #168 ($82) 與皮卡丘 IR。',
      price: 12,
      cover: './images/cards/sv3pt5-199.png',
      pool: [
        { rarity: 'COMMON', weight: 40, name: '妙蛙種子 #001', val: 1, img: 'https://images.pokemontcg.io/sv3pt5/1_hires.png' },
        { rarity: 'COMMON', weight: 40, name: '小火龍 #004', val: 2, img: 'https://images.pokemontcg.io/sv3pt5/4_hires.png' },
        { rarity: 'COMMON', weight: 36, name: '傑尼龜 #007', val: 1, img: 'https://images.pokemontcg.io/sv3pt5/7_hires.png' },
        { rarity: 'RARE', weight: 18, name: '皮卡丘 #025', val: 4, img: 'https://images.pokemontcg.io/sv3pt5/25_hires.png' },
        { rarity: 'RARE', weight: 14, name: '夢幻 ex #151', val: 16, img: 'https://images.pokemontcg.io/sv3pt5/151_hires.png' },
        { rarity: 'IR', weight: 8, name: '綠毛蟲 IR #172', val: 14, img: 'https://images.pokemontcg.io/sv3pt5/172_hires.png' },
        { rarity: 'IR', weight: 6.5, name: '皮卡丘 IR #173', val: 38, img: 'https://images.pokemontcg.io/sv3pt5/173_hires.png' },
        { rarity: 'SIR', weight: 3.8, name: '小火龍 IR #168', val: 82, img: 'https://images.pokemontcg.io/sv3pt5/168_hires.png', marketId: 'charmander_168' },
        { rarity: 'GRAIL', weight: 1.5, name: '噴火龍 ex SIR #199', val: 315, img: './images/cards/sv3pt5-199.png', marketId: 'charizard_151' },
      ],
    },
    {
      id: 'pf',
      name: '帕底亞命運補充包',
      desc: '異色閃卡大爆發！鎖定超人氣泡泡夢幻 Bubble Mew #232 ($695) 與異色小火龍。',
      price: 16,
      cover: './images/cards/sv4pt5-232.png',
      pool: [
        { rarity: 'COMMON', weight: 40, name: '妙蛙種子 #001', val: 1, img: 'https://images.pokemontcg.io/sv3pt5/1_hires.png' },
        { rarity: 'COMMON', weight: 38, name: '卡比獸 Promo #051', val: 4, img: 'https://images.pokemontcg.io/svp/51_hires.png' },
        { rarity: 'RARE', weight: 16, name: '小火龍 ETB #044', val: 68, img: 'https://images.pokemontcg.io/svp/44_hires.png' },
        { rarity: 'IR', weight: 9, name: '異色小火龍 #109', val: 34, img: 'https://images.pokemontcg.io/sv4pt5/109_hires.png' },
        { rarity: 'SIR', weight: 2.2, name: '皮卡丘 ex SIR #238', val: 210, img: './images/cards/sv8-238.png', marketId: 'pikachu_238' },
        { rarity: 'GRAIL', weight: 1.0, name: '泡泡夢幻 ex #232', val: 695, img: './images/cards/sv4pt5-232.png', marketId: 'bubble_mew' },
      ],
    },
    {
      id: 'prismatic',
      name: '棱鏡進化補充包',
      desc: '伊布家族夢幻套裝！拼傳說中的 Sunbreon #161 ($1,180) 與超電皮卡丘 #238。',
      price: 20,
      cover: './images/cards/sv8pt5-161.png',
      pool: [
        { rarity: 'COMMON', weight: 36, name: '傑尼龜 #007', val: 1, img: 'https://images.pokemontcg.io/sv3pt5/7_hires.png' },
        { rarity: 'COMMON', weight: 34, name: '皮卡丘 #025', val: 4, img: 'https://images.pokemontcg.io/sv3pt5/25_hires.png' },
        { rarity: 'RARE', weight: 15, name: '伊布系列 Hit #144', val: 42, img: './images/cards/sv8pt5-144.png' },
        { rarity: 'IR', weight: 7, name: '棱鏡特殊閃卡 #156', val: 95, img: './images/cards/sv8pt5-156.png' },
        { rarity: 'SIR', weight: 2.0, name: '皮卡丘 ex SIR #238', val: 210, img: './images/cards/sv8-238.png', marketId: 'pikachu_238' },
        { rarity: 'GRAIL', weight: 0.75, name: '月亮伊布 ex #161', val: 1180, img: './images/cards/sv8pt5-161.png', marketId: 'sunbreon' },
      ],
    },
    {
      id: 'es',
      name: '蒼空烈流補充包（絕版）',
      desc: '被譽為「Evolving Cries」的絕版傳奇包！一發入魂月亮伊布 VMAX ($1,580) 或烈空坐 ($1,075)！',
      price: 28,
      cover: './images/cards/swsh7-215.png',
      pool: [
        { rarity: 'COMMON', weight: 38, name: '小火龍 #004', val: 2, img: 'https://images.pokemontcg.io/sv3pt5/4_hires.png' },
        { rarity: 'COMMON', weight: 36, name: '卡比獸 Promo #051', val: 5, img: 'https://images.pokemontcg.io/svp/51_hires.png' },
        { rarity: 'RARE', weight: 14, name: '洛奇亞 V Alt #186', val: 425, img: 'https://images.pokemontcg.io/swsh12/186_hires.png' },
        { rarity: 'IR', weight: 4.5, name: '騎拉帝納 V #186', val: 755, img: './images/cards/swsh11-186.png', marketId: 'giratina_v' },
        { rarity: 'SIR', weight: 1.0, name: '烈空坐 VMAX #218', val: 1075, img: 'https://images.pokemontcg.io/swsh7/218_hires.png', marketId: 'rayquaza_vmax' },
        { rarity: 'GRAIL', weight: 0.65, name: '月亮伊布 VMAX #215', val: 1580, img: './images/cards/swsh7-215.png', marketId: 'umbreon_vmax' },
      ],
    },
  ];

  // Real Estate / Business Assets (pay automatic daily cash rent!)
  const PROPERTY_DEFS = [
    { id: 'gacha', icon: '🎰', name: '寶可夢街角扭蛋機', cost: 1200, rent: 160, desc: '放在捷運出口旁，每天穩定收零錢現金流！' },
    { id: 'shop', icon: '🏪', name: '西門町卡牌小店', cost: 3800, rent: 520, desc: '收購寄賣抽成＋每晚道館賽門票收益。' },
    { id: 'gk_hall', icon: '🗿', name: '秋葉原 GK 旗艦展廳', cost: 8500, rent: 1250, desc: '專營限量寶可夢 GK 雕像預購與鑑賞空間！' },
    { id: 'tower', icon: '🏙️', name: '東京澀谷收藏大樓', cost: 22000, rent: 3400, desc: '整棟出租給卡牌店、直播間與鑑定代收中心。' },
    { id: 'vegas', icon: '🏛️', name: '拉斯維加斯拍賣會館', cost: 55000, rent: 9200, desc: '舉辦全球頂級初版噴火龍與卡王現場拍賣！' },
  ];

  // Luxury Lifestyle ("吃香喝辣") — boosts Luck (pack pulls + PSA 10 odds) & Reputation (rent multiplier)
  const LIFESTYLE_DEFS = [
    { id: 'ramen', icon: '🍜', name: '深夜一蘭拉麵加蛋', cost: 80, luck: 2, rep: 1, repeatable: true, desc: '操盤累了來碗熱湯補元氣，小幅提升手氣！' },
    { id: 'wagyu', icon: '🥩', name: '頂級 A5 和牛燒肉慶功', cost: 450, luck: 5, rep: 6, repeatable: true, desc: '跟卡友吃香喝辣交流內線行情，抽卡運氣 UP！' },
    { id: 'tokyo', icon: '✈️', name: '商務艙飛東京掃貨', cost: 2200, luck: 8, rep: 14, repeatable: false, desc: '直衝秋葉原與池袋，建立強大買家聲望。' },
    { id: 'michelin', icon: '🍾', name: '米其林三星香檳包場', cost: 6500, luck: 12, rep: 25, repeatable: false, desc: '宴請鑑定師與拍賣大戶，PSA 10 機率大增！' },
    { id: 'yacht', icon: '🛥️', name: '私人遊艇海島派對', cost: 18000, luck: 16, rep: 45, repeatable: false, desc: '享受人生巔峰，所有房產租金收益大幅加成。' },
    { id: 'gk_1to1', icon: '🔥', name: '1/1 等身大噴火龍 GK 雕像', cost: 32000, luck: 22, rep: 70, repeatable: false, desc: 'GK 玩家終極夢想！鎮店之寶震撼全場！' },
  ];

  const MARKET_EVENTS = [
    { title: 'PSA 鑑定排隊暴增', desc: '高分卡供給吃緊，月亮伊布與噴火龍同步走高。', moodDelta: 13, effects: { umbreon_vmax: 1.14, sunbreon: 1.16, charizard_151: 1.18 }, tone: 'bull' },
    { title: '日本再版消息流出', desc: '短線賣壓出籠，新世代熱門卡迎來低接買點！', moodDelta: -16, effects: { charizard_151: 0.85, pikachu_238: 0.82, charmander_168: 0.84, sunbreon: 0.86 }, tone: 'bear' },
    { title: '百萬實況主連開絕版包', desc: '蒼空烈流話題爆表，Moonbreon 與烈空坐狂飆！', moodDelta: 16, effects: { umbreon_vmax: 1.18, rayquaza_vmax: 1.2, gengar_vmax: 1.12 }, tone: 'bull' },
    { title: '世界賽選手攜帶皮卡丘', desc: '競技＋收藏雙題材點火，皮卡丘系列全面走強！', moodDelta: 14, effects: { pikachu_238: 1.24, vangogh_pika: 1.15 }, tone: 'bull' },
    { title: '仿冒風波引發觀望', desc: '未評級卡短暫回檔，但正牌大卡與現金為王。', moodDelta: -18, effects: { gengar_vmax: 0.84, giratina_v: 0.86, bubble_mew: 0.85 }, tone: 'bear' },
    { title: '黑五／聖誕節送禮狂潮', desc: 'TCGplayer 成交量暴增，全市場買氣沸騰！', moodDelta: 14, effects: { charizard_151: 1.14, bubble_mew: 1.18, charmander_168: 1.2, vangogh_pika: 1.12 }, tone: 'bull' },
    { title: '暗影與幽靈收藏特展', desc: '耿鬼與騎拉帝納成為拍賣會搶標焦點！', moodDelta: 12, effects: { gengar_vmax: 1.22, giratina_v: 1.2 }, tone: 'bull' },
    { title: '大戶獲利了結盤整', desc: '短線漲多回測支撐，適合分批布局與拆卡包。', moodDelta: -9, effects: { umbreon_vmax: 0.91, rayquaza_vmax: 0.9, sunbreon: 0.89 }, tone: 'bear' },
    { title: '跨境運費與關稅下降', desc: '台美套利空間擴大，收藏市場偏溫和樂觀。', moodDelta: 8, effects: { charizard_151: 1.09, pikachu_238: 1.1, bubble_mew: 1.08, rayquaza_vmax: 1.06 }, tone: 'bull' },
    { title: '平靜盤整日', desc: '無重大消息，別忘了去收房租、吃香喝辣或拆幾包！', moodDelta: 0, effects: {}, tone: 'flat' },
  ];

  let sfxCtx = null;
  function playSfx(type) {
    try {
      const A = global.AudioContext || global.webkitAudioContext;
      if (!A) return;
      if (!sfxCtx) sfxCtx = new A();
      if (sfxCtx.state === 'suspended') sfxCtx.resume();
      const now = sfxCtx.currentTime;
      const tone = (freq, dur, wave = 'sine', gain = 0.055, delay = 0) => {
        const o = sfxCtx.createOscillator();
        const g = sfxCtx.createGain();
        o.type = wave;
        o.frequency.setValueAtTime(freq, now + delay);
        g.gain.setValueAtTime(0.0001, now + delay);
        g.gain.linearRampToValueAtTime(gain, now + delay + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
        o.connect(g);
        g.connect(sfxCtx.destination);
        o.start(now + delay);
        o.stop(now + delay + dur + 0.02);
      };
      if (type === 'buy') { tone(523, 0.08, 'triangle', 0.05, 0); tone(659, 0.12, 'triangle', 0.05, 0.05); }
      else if (type === 'sell') { tone(659, 0.08, 'triangle', 0.05, 0); tone(880, 0.14, 'triangle', 0.05, 0.05); }
      else if (type === 'rip') { tone(320, 0.07, 'sawtooth', 0.035, 0); tone(480, 0.09, 'triangle', 0.05, 0.05); tone(784, 0.14, 'sine', 0.05, 0.1); }
      else if (type === 'hit') { tone(587, 0.1, 'triangle', 0.065, 0); tone(740, 0.1, 'triangle', 0.065, 0.07); tone(880, 0.14, 'triangle', 0.07, 0.14); tone(1174, 0.32, 'sine', 0.075, 0.22); }
      else if (type === 'cash') { tone(784, 0.09, 'sine', 0.05, 0); tone(1046, 0.16, 'sine', 0.055, 0.06); }
      else if (type === 'day') { tone(440, 0.09, 'sine', 0.045, 0); tone(554, 0.09, 'sine', 0.045, 0.06); tone(659, 0.15, 'sine', 0.045, 0.12); }
      else if (type === 'warn') { tone(220, 0.13, 'sawtooth', 0.03, 0); }
    } catch (_) { /* ignore */ }
  }

  const fmtUsd = (v) => '$' + Math.round(v).toLocaleString('en-US');
  const fmtTwd = (v) => 'NT$ ' + Math.round(v * USD_TO_TWD).toLocaleString('zh-TW');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const notify = (m) => { if (typeof global.showToast === 'function') global.showToast(m); };

  function loadBest() {
    try { const r = global.localStorage?.getItem(SAVE_KEY); if (r) return JSON.parse(r); } catch (_) {}
    return { bestNet: START_CASH, bestRoi: 0, bestGrade: '—', packsOpened: 0 };
  }
  function saveBest(rec) {
    try { global.localStorage?.setItem(SAVE_KEY, JSON.stringify(rec)); } catch (_) {}
  }

  let state = null;
  let rootEl = null;

  function createInitialState(mode = 'season') {
    const market = {};
    const portfolio = {};
    CARD_DEFS.forEach((c) => {
      const initPrice = Math.round(c.basePrice * (0.95 + Math.random() * 0.1));
      market[c.id] = { price: initPrice, prevPrice: initPrice, history: [initPrice] };
      portfolio[c.id] = { rawQty: 0, rawCost: 0, psa: [] };
    });
    const properties = {};
    PROPERTY_DEFS.forEach((p) => { properties[p.id] = 0; });

    return {
      mode,
      tab: 'market', // market | packs | property | lifestyle
      day: 1,
      cash: START_CASH,
      mood: 54,
      luck: 0, // bonus % from luxury lifestyle
      rep: 0,  // reputation boosts property rent %
      selectedId: 'charizard_151',
      market,
      portfolio,
      properties,
      luxuryOwned: {}, // id -> count
      gradingQueue: [],
      lastPulls: [],
      lastPackName: '',
      packsOpened: 0,
      bulkStash: 0, // USD bulk value from common/non-market pulls (auto-cashed or button)
      event: {
        title: '市場開盤：新季交易啟動',
        desc: '手握 $12,000 USD！交易真卡、拆卡包拼大獎、買房收租、吃香喝辣全都在這！',
        tone: 'flat',
      },
      peakNet: START_CASH,
      maxDrawdown: 0,
      bestTradeProfit: 0,
      bestTradeLabel: '尚未實現',
      tradeLog: ['D1: 以 $12,000 USD 開盤！'],
      finished: false,
    };
  }

  function calcDailyRent() {
    let base = 0;
    PROPERTY_DEFS.forEach((p) => { base += (state.properties[p.id] || 0) * p.rent; });
    const mult = 1 + Math.min(0.8, state.rep * 0.005); // every 20 rep = +10% rent bonus!
    return Math.round(base * mult);
  }

  function calcPropertyAssetVal() {
    let total = 0;
    PROPERTY_DEFS.forEach((p) => { total += (state.properties[p.id] || 0) * p.cost; });
    return total;
  }

  function calcPsa10Chance() {
    return Math.min(0.68, 0.42 + state.luck * 0.004);
  }

  function calcMetrics() {
    let cardVal = 0;
    CARD_DEFS.forEach((c) => {
      const p = state.portfolio[c.id];
      const price = state.market[c.id].price;
      cardVal += p.rawQty * price + p.psa.reduce((s, x) => s + price * x.mult, 0);
    });
    const gradingVal = state.gradingQueue.reduce((s, q) => s + state.market[q.cardId].price, 0);
    const propVal = calcPropertyAssetVal();
    const total = state.cash + cardVal + gradingVal + propVal;
    const roi = ((total - START_CASH) / START_CASH) * 100;
    const dailyRent = calcDailyRent();
    return { cardVal, gradingVal, propVal, total, roi, dailyRent };
  }

  function pushLog(msg) {
    state.tradeLog.unshift(`D${state.day}: ${msg}`);
    if (state.tradeLog.length > 7) state.tradeLog.pop();
  }

  function buyCard(cardId, qtyMode) {
    if (state.finished) return;
    const def = CARD_DEFS.find((c) => c.id === cardId);
    const m = state.market[cardId];
    const p = state.portfolio[cardId];
    const maxAfford = Math.floor(state.cash / m.price);
    const qty = qtyMode === 'max' ? maxAfford : Math.min(qtyMode, maxAfford);
    if (qty <= 0) { playSfx('warn'); notify('💸 現金不足，先收租或賣卡吧！'); return; }
    const cost = qty * m.price;
    p.rawCost = (p.rawCost * p.rawQty + cost) / (p.rawQty + qty);
    p.rawQty += qty;
    state.cash -= cost;
    pushLog(`買進 ${qty} 張 ${def.name} @ ${fmtUsd(m.price)}`);
    playSfx('buy');
    notify(`✅ 買進 ${qty} 張 ${def.name}`);
    render();
  }

  function sellRaw(cardId, qtyMode) {
    if (state.finished) return;
    const def = CARD_DEFS.find((c) => c.id === cardId);
    const m = state.market[cardId];
    const p = state.portfolio[cardId];
    if (p.rawQty <= 0) return;
    const qty = qtyMode === 'all' ? p.rawQty : Math.min(qtyMode, p.rawQty);
    const rev = qty * m.price;
    const profit = rev - qty * p.rawCost;
    if (profit > state.bestTradeProfit) { state.bestTradeProfit = profit; state.bestTradeLabel = `${def.name} ×${qty}`; }
    p.rawQty -= qty;
    if (p.rawQty === 0) p.rawCost = 0;
    state.cash += rev;
    pushLog(`賣出 ${qty} 張 ${def.name} (${profit >= 0 ? '+' : ''}${fmtUsd(profit)})`);
    playSfx('sell');
    notify(`💰 賣出獲利 ${profit >= 0 ? '+' : ''}${fmtUsd(profit)}`);
    render();
  }

  function sellPsa(cardId, idx) {
    if (state.finished) return;
    const def = CARD_DEFS.find((c) => c.id === cardId);
    const m = state.market[cardId];
    const p = state.portfolio[cardId];
    const slab = p.psa[idx];
    if (!slab) return;
    const rev = Math.round(m.price * slab.mult);
    const profit = rev - slab.cost;
    if (profit > state.bestTradeProfit) { state.bestTradeProfit = profit; state.bestTradeLabel = `PSA ${slab.grade} ${def.name}`; }
    p.psa.splice(idx, 1);
    state.cash += rev;
    pushLog(`售出 PSA ${slab.grade} ${def.name} (${fmtUsd(rev)})`);
    playSfx('sell');
    notify(`🏆 售出 PSA ${slab.grade}（${fmtUsd(rev)}）！`);
    render();
  }

  function sendToPsa(cardId) {
    if (state.finished) return;
    const def = CARD_DEFS.find((c) => c.id === cardId);
    const p = state.portfolio[cardId];
    if (p.rawQty <= 0 || state.cash < PSA_FEE) { playSfx('warn'); notify(`需要持股與 $${PSA_FEE} 鑑定費`); return; }
    state.cash -= PSA_FEE;
    const unitCost = p.rawCost + PSA_FEE;
    p.rawQty -= 1;
    if (p.rawQty === 0) p.rawCost = 0;
    state.gradingQueue.push({ cardId, daysLeft: PSA_DAYS, cost: unitCost });
    pushLog(`送評 PSA：${def.name}（${PSA_DAYS} 天回件）`);
    playSfx('buy');
    notify(`📦 已送評 ${def.name}！目前 PSA 10 機率 ${Math.round(calcPsa10Chance() * 100)}%`);
    render();
  }

  // Booster Pack Opening!
  function rollCardFromPool(pool) {
    const luckBoost = 1 + state.luck * 0.03; // Luck visibly boosts IR / SIR / GRAIL weights!
    const weighted = pool.map((item) => ({
      item,
      w: item.rarity === 'GRAIL' || item.rarity === 'SIR' || item.rarity === 'IR'
        ? item.weight * luckBoost
        : item.weight,
    }));
    const sum = weighted.reduce((s, x) => s + x.w, 0);
    let r = Math.random() * sum;
    for (const x of weighted) {
      r -= x.w;
      if (r <= 0) return x.item;
    }
    return weighted[0].item;
  }

  function openPacks(packId, count = 1) {
    if (state.finished) return;
    const pack = PACK_DEFS.find((p) => p.id === packId);
    if (!pack) return;
    const totalCost = pack.price * count;
    if (state.cash < totalCost) {
      playSfx('warn');
      notify(`💸 現金不足！拆 ${count} 包需 ${fmtUsd(totalCost)}`);
      return;
    }

    state.cash -= totalCost;
    state.packsOpened += count;
    const pulls = [];
    let instantCash = 0;
    let bigHit = null;
    const cardsToReveal = Math.min(10, count * 5);

    for (let i = 0; i < count * 5; i++) {
      let c = rollCardFromPool(pack.pool);
      // Guarantee at least 1 IR+ on a 5-pack bundle!
      if (count >= 5 && i === count * 5 - 1 && !pulls.some((x) => x.rarity === 'IR' || x.rarity === 'SIR' || x.rarity === 'GRAIL')) {
        const hits = pack.pool.filter((x) => x.rarity === 'IR' || x.rarity === 'SIR' || x.rarity === 'GRAIL');
        if (hits.length) c = hits[Math.floor(Math.random() * hits.length)];
      }

      if (c.marketId && state.portfolio[c.marketId]) {
        const p = state.portfolio[c.marketId];
        const mPrice = state.market[c.marketId].price;
        const unitCost = Math.round(totalCost / (count * 5));
        p.rawCost = (p.rawCost * p.rawQty + unitCost) / (p.rawQty + 1);
        p.rawQty += 1;
        pulls.push({ ...c, liveVal: mPrice, savedToPortfolio: true });
        if (c.rarity === 'GRAIL' || c.rarity === 'SIR') bigHit = c;
      } else {
        instantCash += c.val;
        pulls.push({ ...c, liveVal: c.val, savedToPortfolio: false });
        if (c.val >= 60 && !bigHit) bigHit = c;
      }
    }

    state.cash += instantCash;
    // Show highest-value cards first if opening 5 packs
    pulls.sort((a, b) => b.liveVal - a.liveVal);
    state.lastPulls = pulls.slice(0, cardsToReveal);
    state.lastPackName = `${pack.name} ×${count}`;

    const bestRec = loadBest();
    bestRec.packsOpened = (bestRec.packsOpened || 0) + count;
    saveBest(bestRec);

    if (bigHit) {
      playSfx('hit');
      pushLog(`神抽！拆 ${pack.name} 中 ${bigHit.name}`);
      notify(`🎉 神抽爆卡！開出 ${bigHit.name}（已自動入庫交易倉）！`);
    } else {
      playSfx('rip');
      pushLog(`拆 ${count} 包 ${pack.name}（散卡變現 +${fmtUsd(instantCash)}）`);
      notify(`🎴 拆開 ${count} 包完成！散卡自動變現 +${fmtUsd(instantCash)}`);
    }
    render();
  }

  // Real Estate Purchase
  function buyProperty(propId) {
    if (state.finished) return;
    const def = PROPERTY_DEFS.find((p) => p.id === propId);
    if (!def) return;
    if (state.cash < def.cost) {
      playSfx('warn');
      notify(`💸 現金不足！購買 ${def.name} 需 ${fmtUsd(def.cost)}`);
      return;
    }
    state.cash -= def.cost;
    state.properties[def.id] = (state.properties[def.id] || 0) + 1;
    playSfx('cash');
    pushLog(`購入資產：${def.name}（每日收租 +${fmtUsd(def.rent)}）`);
    notify(`🏢 恭喜入手 ${def.name}！每天自動發放現金流！`);
    render();
  }

  // Luxury Lifestyle ("吃香喝辣")
  function buyLifestyle(luxId) {
    if (state.finished) return;
    const def = LIFESTYLE_DEFS.find((x) => x.id === luxId);
    if (!def) return;
    if (!def.repeatable && state.luxuryOwned[def.id]) {
      notify('已享有這項尊榮體驗！');
      return;
    }
    if (state.cash < def.cost) {
      playSfx('warn');
      notify(`💸 現金不足！享受 ${def.name} 需 ${fmtUsd(def.cost)}`);
      return;
    }
    state.cash -= def.cost;
    state.luxuryOwned[def.id] = (state.luxuryOwned[def.id] || 0) + 1;
    state.luck = Math.min(60, state.luck + def.luck);
    state.rep = Math.min(160, state.rep + def.rep);
    state.mood = clamp(state.mood + 4, 10, 99);
    playSfx('hit');
    pushLog(`吃香喝辣：${def.name}（幸運+${def.luck}% 聲望+${def.rep}）`);
    notify(`🍾 ${def.name}！手氣與人脈大升級！`);
    render();
  }

  function nextDay() {
    if (state.finished) return;
    if (state.mode === 'season' && state.day >= SEASON_DAYS) {
      finishSeason();
      return;
    }
    state.day++;

    // 1. Automatic Passive Real Estate Cash Rent!
    const rentEarned = calcDailyRent();
    if (rentEarned > 0) {
      state.cash += rentEarned;
      pushLog(`自動入帳：房地產租金 +${fmtUsd(rentEarned)}`);
    }

    // 2. Market Event & Prices
    const ev = MARKET_EVENTS[Math.floor(Math.random() * MARKET_EVENTS.length)];
    state.event = ev;
    state.mood = clamp(state.mood + ev.moodDelta + Math.round((Math.random() - 0.5) * 6), 12, 95);
    const moodBias = (state.mood - 50) / 380;

    CARD_DEFS.forEach((c) => {
      const m = state.market[c.id];
      m.prevPrice = m.price;
      const evMult = ev.effects[c.id] || 1.0;
      const noise = 1 + (Math.random() * 2 - 1) * c.vol * 0.62;
      const revert = 1 + (c.basePrice - m.price) / (c.basePrice * 12);
      m.price = clamp(Math.round(m.price * evMult * noise * (1 + moodBias) * revert), Math.round(c.basePrice * 0.45), Math.round(c.basePrice * 2.8));
      m.history.push(m.price);
    });

    // 3. PSA Grading Return
    const psa10Prob = calcPsa10Chance();
    const done = [];
    state.gradingQueue = state.gradingQueue.filter((item) => {
      item.daysLeft--;
      if (item.daysLeft <= 0) { done.push(item); return false; }
      return true;
    });
    let got10 = false;
    done.forEach((item) => {
      const def = CARD_DEFS.find((c) => c.id === item.cardId);
      const roll = Math.random();
      const grade = roll < psa10Prob ? 10 : roll < psa10Prob + 0.34 ? 9 : 8;
      const mult = grade === 10 ? 2.45 : grade === 9 ? 1.4 : 1.05;
      if (grade === 10) got10 = true;
      state.portfolio[item.cardId].psa.push({ grade, mult, cost: item.cost });
      pushLog(`PSA 回件：${def.name} → PSA ${grade}`);
    });

    const metrics = calcMetrics();
    if (metrics.total > state.peakNet) state.peakNet = metrics.total;
    const dd = state.peakNet > 0 ? ((state.peakNet - metrics.total) / state.peakNet) * 100 : 0;
    if (dd > state.maxDrawdown) state.maxDrawdown = dd;

    if (got10) { playSfx('hit'); notify(`🎉 開出 PSA 10 Gem Mint！${rentEarned ? `並自動收租 +${fmtUsd(rentEarned)}` : ''}`); }
    else if (rentEarned > 0) { playSfx('cash'); notify(`💵 第 ${state.day} 日：房地產自動入帳 +${fmtUsd(rentEarned)}！`); }
    else playSfx('day');
    render();
  }

  function finishSeason() {
    state.gradingQueue.forEach((item) => {
      const roll = Math.random();
      const grade = roll < calcPsa10Chance() ? 10 : roll < 0.85 ? 9 : 8;
      const mult = grade === 10 ? 2.45 : grade === 9 ? 1.4 : 1.05;
      state.portfolio[item.cardId].psa.push({ grade, mult, cost: item.cost });
    });
    state.gradingQueue = [];
    state.finished = true;

    const m = calcMetrics();
    const g = m.roi >= 80 ? { grade: 'S+', label: '傳奇寶可夢帝國大亨', color: '#fbbf24' }
      : m.roi >= 45 ? { grade: 'S', label: '頂尖卡牌與地產贏家', color: '#ff7029' }
      : m.roi >= 20 ? { grade: 'A', label: '穩健獲利收藏家', color: '#22c55e' }
      : m.roi >= 0 ? { grade: 'B', label: '保本實習操盤手', color: '#38bdf8' }
      : { grade: 'C', label: '需加強現金流管理', color: '#f87171' };

    const best = loadBest();
    if (m.total > best.bestNet) {
      best.bestNet = Math.round(m.total);
      best.bestRoi = Number(m.roi.toFixed(1));
      best.bestGrade = g.grade;
      saveBest(best);
    }
    playSfx('hit');
    render();
  }

  function buildSparklineSvg(history, avgCost, width = 340, height = 92) {
    const padX = 8, padY = 12;
    const vals = avgCost > 0 ? history.concat([avgCost]) : history.slice();
    let minV = Math.min(...vals), maxV = Math.max(...vals);
    if (maxV - minV < 12) { minV -= 6; maxV += 6; }
    const range = maxV - minV;
    const toY = (v) => padY + ((maxV - v) / range) * (height - padY * 2);
    const toX = (i) => history.length <= 1 ? width / 2 : padX + (i / (history.length - 1)) * (width - padX * 2);
    const pts = history.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
    const up = history[history.length - 1] >= history[0];
    const stroke = up ? '#22c55e' : '#f87171';
    const areaPts = `${padX},${height - 2} ${pts} ${toX(history.length - 1).toFixed(1)},${height - 2}`;
    const avgLine = avgCost > 0
      ? `<line x1="${padX}" y1="${toY(avgCost).toFixed(1)}" x2="${width - padX}" y2="${toY(avgCost).toFixed(1)}" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4 3" /><text x="${width - padX - 2}" y="${Math.max(10, toY(avgCost) - 4).toFixed(1)}" fill="#fbbf24" font-size="9.5" text-anchor="end" font-weight="700">均價 ${fmtUsd(avgCost)}</text>`
      : '';
    return `<svg viewBox="0 0 ${width} ${height}" class="pt-chart-svg" preserveAspectRatio="none">
      <polygon points="${areaPts}" fill="${stroke}" fill-opacity="0.14" />
      <polyline points="${pts}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      ${avgLine}
      <circle cx="${toX(history.length - 1).toFixed(1)}" cy="${toY(history[history.length - 1]).toFixed(1)}" r="3.6" fill="${stroke}" stroke="#0f172a" stroke-width="1.5" />
    </svg>`;
  }

  function renderMarketTab(best) {
    const selDef = CARD_DEFS.find((c) => c.id === state.selectedId) || CARD_DEFS[0];
    const selM = state.market[selDef.id];
    const selP = state.portfolio[selDef.id];
    const selDelta = selM.price - selM.prevPrice;
    const selPct = selM.prevPrice > 0 ? (selDelta / selM.prevPrice) * 100 : 0;
    const maxBuy = Math.floor(state.cash / selM.price);
    const rawPnl = selP.rawQty > 0 ? selP.rawQty * (selM.price - selP.rawCost) : 0;

    const listHtml = CARD_DEFS.map((c) => {
      const m = state.market[c.id], p = state.portfolio[c.id];
      const dPct = m.prevPrice > 0 ? ((m.price - m.prevPrice) / m.prevPrice) * 100 : 0;
      const held = p.rawQty + p.psa.length;
      const pctCls = dPct > 0.05 ? 'pt-up' : dPct < -0.05 ? 'pt-dn' : 'pt-flat';
      const pctStr = dPct > 0.05 ? `▲ +${dPct.toFixed(1)}%` : dPct < -0.05 ? `▼ ${dPct.toFixed(1)}%` : '— 0.0%';
      return `<button type="button" class="pt-card-row ${c.id === selDef.id ? 'active' : ''}" data-card="${c.id}">
        <img src="${c.img}" alt="${c.name}" loading="lazy" />
        <div class="pt-card-meta">
          <div class="pt-card-top"><span class="pt-card-name">${c.name}</span><span class="pt-tag" style="color:${c.tagColor};border-color:${c.tagColor}55">${c.tag}</span></div>
          <div class="pt-card-bot"><span class="pt-price">${fmtUsd(m.price)}</span><span class="pt-pct ${pctCls}">${pctStr}</span>${held ? `<span class="pt-hold-badge">持有 ${held}</span>` : ''}</div>
        </div>
      </button>`;
    }).join('');

    const slabsHtml = selP.psa.length
      ? `<div class="pt-slabs"><div class="pt-sub-label">已鑑定 PSA（點選立即售出變現）：</div><div class="pt-slab-row">${selP.psa.map((s, idx) => {
          const val = Math.round(selM.price * s.mult);
          return `<button type="button" class="pt-slab-btn grade-${s.grade}" data-sell-psa="${idx}"><span>PSA ${s.grade}</span><strong>${fmtUsd(val)}</strong><small>${val - s.cost >= 0 ? '+' : ''}${fmtUsd(val - s.cost)}</small></button>`;
        }).join('')}</div></div>`
      : '';

    const pendingHtml = state.gradingQueue.length
      ? `<div class="pt-pending">📦 送評中：${state.gradingQueue.map((q) => `${CARD_DEFS.find((c) => c.id === q.cardId)?.name || ''}(${q.daysLeft}天)`).join('、')}</div>`
      : '';

    return `<div class="pt-body">
      <div class="pt-market-col">
        <div class="pt-col-head"><span>🇺🇸 真實 TCGplayer 市價基準 (USD)</span><small>最高 ${fmtUsd(best.bestNet)}</small></div>
        <div class="pt-card-list">${listHtml}</div>
      </div>
      <div class="pt-desk-col">
        <div class="pt-desk-head">
          <img class="pt-desk-card-img" src="${selDef.img}" alt="${selDef.name}" />
          <div class="pt-desk-title">
            <div class="pt-desk-name"><h3>${selDef.name}</h3><span class="pt-tag" style="color:${selDef.tagColor};border-color:${selDef.tagColor}66">${selDef.tag}</span></div>
            <small>${selDef.en}</small>
            <small style="color:#fde68a;margin-top:.18rem">目前 PSA 10 機率：${Math.round(calcPsa10Chance() * 100)}%（吃香喝辣可提升）</small>
          </div>
          <div class="pt-desk-price">
            <strong>${fmtUsd(selM.price)}</strong>
            <span class="${selDelta > 0 ? 'pt-up' : selDelta < 0 ? 'pt-dn' : 'pt-flat'}">${selDelta > 0 ? '▲' : selDelta < 0 ? '▼' : '—'} ${selDelta >= 0 ? '+' : ''}${selPct.toFixed(1)}%</span>
          </div>
        </div>
        <div class="pt-chart-box">${buildSparklineSvg(selM.history, selP.rawCost)}</div>
        <div class="pt-pos-bar">
          <div><small>未評級持有</small><strong>${selP.rawQty} 張</strong></div>
          <div><small>持有均價</small><strong>${selP.rawQty ? fmtUsd(selP.rawCost) : '—'}</strong></div>
          <div><small>未實現損益</small><strong class="${rawPnl > 0 ? 'pt-up' : rawPnl < 0 ? 'pt-dn' : ''}">${selP.rawQty ? `${rawPnl >= 0 ? '+' : ''}${fmtUsd(rawPnl)}` : '—'}</strong></div>
          <div><small>最高可買</small><strong>${maxBuy} 張</strong></div>
        </div>
        <div class="pt-actions">
          <button type="button" class="pt-btn-buy" data-action="buy-1" ${maxBuy < 1 ? 'disabled' : ''}>買進 1 張</button>
          <button type="button" class="pt-btn-buy" data-action="buy-3" ${maxBuy < 3 ? 'disabled' : ''}>買進 3 張</button>
          <button type="button" class="pt-btn-buy alt" data-action="buy-max" ${maxBuy < 1 ? 'disabled' : ''}>全押買進 (${maxBuy})</button>
          <button type="button" class="pt-btn-sell" data-action="sell-1" ${selP.rawQty < 1 ? 'disabled' : ''}>賣出 1 張</button>
          <button type="button" class="pt-btn-sell alt" data-action="sell-all" ${selP.rawQty < 1 ? 'disabled' : ''}>全部賣出</button>
          <button type="button" class="pt-btn-psa" data-action="psa" ${selP.rawQty < 1 || state.cash < PSA_FEE ? 'disabled' : ''}>💎 送評 PSA ($${PSA_FEE})</button>
        </div>
        ${slabsHtml}
        ${pendingHtml}
        <div class="pt-log"><div class="pt-sub-label">近期交易與現金流紀錄</div><ul>${state.tradeLog.map((l) => `<li>${l}</li>`).join('')}</ul></div>
      </div>
    </div>`;
  }

  function renderPacksTab() {
    const packsHtml = PACK_DEFS.map((p) => `
      <div class="pt-pack-card">
        <div class="pt-pack-art"><img src="${p.cover}" alt="${p.name}" loading="lazy" /></div>
        <div class="pt-pack-title">${p.name}</div>
        <p class="pt-pack-desc">${p.desc}</p>
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:auto">
          <span class="pt-pack-price">${fmtUsd(p.price)} / 包</span>
          <small style="color:#fde68a;font-size:.68rem;font-weight:700">幸運加成 +${Math.round(state.luck * 3)}%</small>
        </div>
        <div class="pt-pack-btns">
          <button type="button" class="pt-btn-rip" data-rip="${p.id}" data-qty="1" ${state.cash < p.price ? 'disabled' : ''}>🎴 拆 1 包</button>
          <button type="button" class="pt-btn-rip multi" data-rip="${p.id}" data-qty="5" ${state.cash < p.price * 5 ? 'disabled' : ''}>⚡ 5 連抽</button>
        </div>
      </div>`).join('');

    const revealHtml = state.lastPulls.length
      ? `<div class="pt-reveal-stage">
          <div class="pt-reveal-head">
            <strong style="font-size:.94rem;color:#fde68a">✨ 最新開包結果：${state.lastPackName}（大卡自動存入交易倉！）</strong>
            <span style="font-size:.74rem;color:#cbd5e1">累計已拆 ${state.packsOpened} 包</span>
          </div>
          <div class="pt-pull-grid">
            ${state.lastPulls.map((c, idx) => `
              <div class="pt-pull-card rarity-${c.rarity}" style="animation-delay:${idx * 0.05}s">
                <img src="${c.img}" alt="${c.name}" loading="lazy" />
                <span class="pt-pull-badge">${c.rarity}</span>
                <div class="pt-pull-name">${c.name}</div>
                <div class="pt-pull-val">${fmtUsd(c.liveVal)}</div>
                <div class="pt-pull-tag">${c.savedToPortfolio ? '📥 已入交易倉' : '💵 已換現金'}</div>
              </div>`).join('')}
          </div>
        </div>`
      : `<div class="pt-panel" style="text-align:center;color:#cbd5e1;font-size:.84rem;padding:1.3rem">👆 選擇上方任一款補充包立即撕開！抽到的 <strong>IR / SIR / GRAIL 大卡</strong> 會直接放進「交易市場」的持股裡，可以等漲價賣出或送評 PSA 翻倍！</div>`;

    return `<div class="pt-pack-grid">${packsHtml}</div>${revealHtml}`;
  }

  function renderPropertyTab() {
    const rent = calcDailyRent();
    const repBonus = Math.min(80, Math.round(state.rep * 0.5));
    return `<div class="pt-panel" style="margin-bottom:.75rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
      <div>
        <strong style="font-size:.96rem">🏢 房地產與被動現金流中心</strong>
        <p style="font-size:.76rem;color:#cbd5e1">每次點選「進入下一交易日」，下方資產會<strong>自動發放現金租金</strong>進你的帳戶！聲望加成目前 +${repBonus}%。</p>
      </div>
      <div style="text-align:right">
        <small style="font-size:.68rem;color:#94a3b8;display:block">每日自動入帳現金</small>
        <strong style="font-family:'Orbitron';font-size:1.25rem;color:#4ade80">+${fmtUsd(rent)} / 日</strong>
      </div>
    </div>
    <div class="pt-asset-grid">
      ${PROPERTY_DEFS.map((p) => {
        const count = state.properties[p.id] || 0;
        return `<div class="pt-asset-card ${count ? 'owned' : ''}">
          <div class="pt-asset-top"><span class="pt-asset-icon">${p.icon}</span>${count ? `<span class="pt-asset-count">擁有 ${count} 間</span>` : ''}</div>
          <h4>${p.name}</h4>
          <p>${p.desc}</p>
          <div class="pt-asset-yield">💰 每日租金 +${fmtUsd(p.rent)}（加成後 +${fmtUsd(p.rent * (1 + repBonus / 100))}）</div>
          <div class="pt-asset-foot">
            <span class="pt-asset-cost">${fmtUsd(p.cost)}</span>
            <button type="button" class="pt-btn-acquire" data-buy-prop="${p.id}" ${state.cash < p.cost ? 'disabled' : ''}>買入收租</button>
          </div>
        </div>`;
      }).join('')}
    </div>`;
  }

  function renderLifestyleTab() {
    return `<div class="pt-panel" style="margin-bottom:.75rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
      <div>
        <strong style="font-size:.96rem">🍾 吃香喝辣・生活享受與聲望人脈</strong>
        <p style="font-size:.76rem;color:#cbd5e1">賺了錢當然要享受！提升<strong>幸運值</strong>會直接提高「拆卡包神抽機率」與「PSA 10 機率」；提升<strong>聲望</strong>會讓房產租金更高！</p>
      </div>
      <div style="display:flex;gap:.9rem">
        <div><small style="font-size:.66rem;color:#94a3b8;display:block">幸運值 LUCK</small><strong style="font-family:'Orbitron';color:#fbbf24">+${state.luck}%</strong></div>
        <div><small style="font-size:.66rem;color:#94a3b8;display:block">聲望 REP</small><strong style="font-family:'Orbitron';color:#38bdf8">${state.rep}</strong></div>
      </div>
    </div>
    <div class="pt-asset-grid">
      ${LIFESTYLE_DEFS.map((x) => {
        const cnt = state.luxuryOwned[x.id] || 0;
        const locked = !x.repeatable && cnt > 0;
        return `<div class="pt-asset-card ${cnt ? 'lux-done' : ''}">
          <div class="pt-asset-top"><span class="pt-asset-icon">${x.icon}</span>${cnt ? `<span class="pt-asset-count" style="background:rgba(251,191,36,.24);color:#fde68a">${locked ? '已擁有' : `已享受 ${cnt} 次`}</span>` : ''}</div>
          <h4>${x.name}</h4>
          <p>${x.desc}</p>
          <div class="pt-asset-perk">✨ 幸運 +${x.luck}% ｜ 聲望 +${x.rep}</div>
          <div class="pt-asset-foot">
            <span class="pt-asset-cost">${fmtUsd(x.cost)}</span>
            <button type="button" class="pt-btn-acquire lux" data-buy-lux="${x.id}" ${locked || state.cash < x.cost ? 'disabled' : ''}>${locked ? '已享有' : '立即享受'}</button>
          </div>
        </div>`;
      }).join('')}
    </div>`;
  }

  function render() {
    if (!rootEl) return;
    const m = calcMetrics();
    const best = loadBest();
    const dayLabel = state.mode === 'season' ? `第 ${state.day} / ${SEASON_DAYS} 日` : `無限模式・第 ${state.day} 日`;
    const nextLabel = state.mode === 'season' && state.day >= SEASON_DAYS ? '🏁 結算成績 →' : '⏭ 下一天 (收租/變盤) →';
    const evCls = state.event.tone === 'bull' ? 'is-bull' : state.event.tone === 'bear' ? 'is-bear' : 'is-flat';

    let bodyHtml = '';
    if (state.tab === 'market') bodyHtml = renderMarketTab(best);
    else if (state.tab === 'packs') bodyHtml = renderPacksTab();
    else if (state.tab === 'property') bodyHtml = renderPropertyTab();
    else bodyHtml = renderLifestyleTab();

    let overlayHtml = '';
    if (state.finished) {
      const g = m.roi >= 80 ? { grade: 'S+', label: '傳奇寶可夢帝國大亨', color: '#fbbf24' }
        : m.roi >= 45 ? { grade: 'S', label: '頂尖卡牌與地產贏家', color: '#ff7029' }
        : m.roi >= 20 ? { grade: 'A', label: '穩健獲利收藏家', color: '#22c55e' }
        : m.roi >= 0 ? { grade: 'B', label: '保本實習操盤手', color: '#38bdf8' }
        : { grade: 'C', label: '需加強現金流管理', color: '#f87171' };
      overlayHtml = `<div class="pt-overlay"><div class="pt-result-box">
        <div class="pt-result-eyebrow">SEASON ${SEASON_DAYS} DAYS COMPLETE</div>
        <div class="pt-grade-badge" style="color:${g.color};border-color:${g.color}">${g.grade}</div>
        <h3>${g.label}</h3>
        <div class="pt-result-grid">
          <div><small>最終總資產</small><strong>${fmtUsd(m.total)}</strong><span>${fmtTwd(m.total)}</span></div>
          <div><small>總報酬率 ROI</small><strong class="${m.roi >= 0 ? 'pt-up' : 'pt-dn'}">${m.roi >= 0 ? '+' : ''}${m.roi.toFixed(1)}%</strong><span>本金 ${fmtUsd(START_CASH)}</span></div>
          <div><small>每日被動租金</small><strong>+${fmtUsd(m.dailyRent)}</strong><span>房產估值 ${fmtUsd(m.propVal)}</span></div>
          <div><small>拆包次數 / 幸運</small><strong>${state.packsOpened} 包</strong><span>幸運 +${state.luck}% · 聲望 ${state.rep}</span></div>
        </div>
        <div class="pt-result-actions">
          <button type="button" class="pt-btn-primary" data-action="restart-season">🔄 再戰 15 日賽季</button>
          <button type="button" class="pt-btn-ghost" data-action="continue-endless">♾️ 繼續無限玩下去</button>
        </div>
      </div></div>`;
    }

    rootEl.innerHTML = `<div class="pt-shell">
      <div class="pt-topbar">
        <div class="pt-title-wrap">
          <span class="pt-pill">🎮 內建完整版・真卡交易 × 拆卡包 × 房地產收租 × 吃香喝辣</span>
          <h2 class="pt-title">PokéTrade AI 卡牌帝國模擬器</h2>
          <div class="pt-mode-switch">
            <button type="button" class="pt-mode-btn ${state.mode === 'season' ? 'active' : ''}" data-action="mode-season">🏆 15 日賽季</button>
            <button type="button" class="pt-mode-btn ${state.mode === 'endless' ? 'active' : ''}" data-action="mode-endless">♾️ 無限自由玩</button>
            <button type="button" class="pt-mode-btn" data-action="restart-cur">↺ 重開</button>
          </div>
        </div>
        <div class="pt-kpis">
          <div class="pt-kpi"><small>總資產 Net Worth</small><strong>${fmtUsd(m.total)}</strong><span class="${m.roi >= 0 ? 'pt-up' : 'pt-dn'}">${m.roi >= 0 ? '+' : ''}${m.roi.toFixed(1)}% · ${fmtTwd(m.total)}</span></div>
          <div class="pt-kpi"><small>可用現金 Cash</small><strong>${fmtUsd(state.cash)}</strong><span>卡牌資產 ${fmtUsd(m.cardVal)}</span></div>
          <div class="pt-kpi"><small>房產每日現金流</small><strong class="pt-up">+${fmtUsd(m.dailyRent)}</strong><span>房產總值 ${fmtUsd(m.propVal)}</span></div>
          <div class="pt-kpi"><small>幸運 / 聲望</small><strong style="color:#fbbf24">+${state.luck}% / ${state.rep}</strong><span>已拆 ${state.packsOpened} 包</span></div>
        </div>
      </div>

      <div class="pt-tabs">
        <button type="button" class="pt-tab ${state.tab === 'market' ? 'active' : ''}" data-tab="market">📈 交易市場</button>
        <button type="button" class="pt-tab ${state.tab === 'packs' ? 'active' : ''}" data-tab="packs">🎴 拆卡包 (${state.packsOpened})</button>
        <button type="button" class="pt-tab ${state.tab === 'property' ? 'active' : ''}" data-tab="property">🏢 房地產收租</button>
        <button type="button" class="pt-tab ${state.tab === 'lifestyle' ? 'active' : ''}" data-tab="lifestyle">🍾 吃香喝辣</button>
      </div>

      <div class="pt-news ${evCls}">
        <div class="pt-news-left">
          <span class="pt-day-badge">${dayLabel}</span>
          <div><strong>📢 ${state.event.title}</strong><p>${state.event.desc}</p></div>
        </div>
        <button type="button" class="pt-btn-next" data-action="next-day" ${state.finished ? 'disabled' : ''}>${nextLabel}</button>
      </div>

      ${bodyHtml}

      <div class="pt-footer-bar">
        <span>💡 提示：價格對標真實 TCGplayer/PriceCharting 美金行情；拆到的神卡會自動入庫，買房每天收現金！</span>
        <button type="button" class="pt-link-btn" onclick="switchMusicScene('battle',true)">⚔️ 切換戰鬥配樂</button>
      </div>
      ${overlayHtml}
    </div>`;
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) { state.tab = tabBtn.dataset.tab; render(); return; }

    const cardBtn = e.target.closest('[data-card]');
    if (cardBtn) { state.selectedId = cardBtn.dataset.card; render(); return; }

    const ripBtn = e.target.closest('[data-rip]');
    if (ripBtn) { openPacks(ripBtn.dataset.rip, Number(ripBtn.dataset.qty || 1)); return; }

    const propBtn = e.target.closest('[data-buy-prop]');
    if (propBtn) { buyProperty(propBtn.dataset.buyProp); return; }

    const luxBtn = e.target.closest('[data-buy-lux]');
    if (luxBtn) { buyLifestyle(luxBtn.dataset.buyLux); return; }

    const sellPsaBtn = e.target.closest('[data-sell-psa]');
    if (sellPsaBtn) { sellPsa(state.selectedId, Number(sellPsaBtn.dataset.sellPsa)); return; }

    const actBtn = e.target.closest('[data-action]');
    if (!actBtn) return;
    const act = actBtn.dataset.action;
    if (act === 'buy-1') buyCard(state.selectedId, 1);
    else if (act === 'buy-3') buyCard(state.selectedId, 3);
    else if (act === 'buy-max') buyCard(state.selectedId, 'max');
    else if (act === 'sell-1') sellRaw(state.selectedId, 1);
    else if (act === 'sell-all') sellRaw(state.selectedId, 'all');
    else if (act === 'psa') sendToPsa(state.selectedId);
    else if (act === 'next-day') nextDay();
    else if (act === 'restart-cur') { state = createInitialState(state.mode); render(); }
    else if (act === 'restart-season' || act === 'mode-season') { state = createInitialState('season'); render(); }
    else if (act === 'mode-endless') { state = createInitialState('endless'); render(); }
    else if (act === 'continue-endless') { state.mode = 'endless'; state.finished = false; render(); }
  }

  function init() {
    rootEl = document.getElementById('poketradeInlineRoot');
    if (!rootEl) return;
    state = createInitialState('season');
    rootEl.addEventListener('click', handleClick);
    render();
  }

  global.PokeTradeInline = { init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
