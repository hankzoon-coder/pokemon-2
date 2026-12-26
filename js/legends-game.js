// 洗翠生態實境捕獲遊戲 — 仿《寶可夢傳說 阿爾宙斯》玩法 (純 JavaScript HTML5 Canvas)
(function () {
  'use strict';

  const DB = window.POKEMON_DB || [];
  const DB_MAP = new Map(DB.map((p) => [p.id, p]));
  const TYPE_MAP = window.TYPE_MAP || {};

  const LOGICAL_W = 960;
  const LOGICAL_H = 540;
  const ROUND_SECONDS = 120;
  const SAVE_KEY = 'pokedex_legends_records';

  const ZONES = {
    obsidian: {
      id: 'obsidian',
      name: '黑曜原野・翠綠草原',
      subtitle: '適合新手訓練家潛行練習，常見關都與神奧初期夥伴與頭目卡比獸。',
      bgBase: '#213B29',
      bgAccent: '#2B4C35',
      grassColor: '#193121',
      grassBlade: '#4D8E5A',
      waterColor: '#2B5B78',
      rockColor: '#4D555E',
      wildIds: [25, 133, 123, 722, 447, 1, 4, 7, 821, 906],
      alphaIds: [143, 6, 212, 724]
    },
    mirelands: {
      id: 'mirelands',
      name: '紅蓮濕地・靈霧水域',
      subtitle: '幽靈與水屬性棲息的霧氣沼澤，夜間頻繁現蹤索羅亞與頭目耿鬼。',
      bgBase: '#233238',
      bgAccent: '#2B3E44',
      grassColor: '#1A282D',
      grassBlade: '#4E7B73',
      waterColor: '#23495E',
      rockColor: '#484D56',
      wildIds: [129, 92, 258, 656, 704, 197, 570, 778, 280],
      alphaIds: [130, 94, 571, 706, 282]
    },
    coronet: {
      id: 'coronet',
      name: '天冠山麓・時空裂縫',
      subtitle: '高難度雪嶺遺跡，盤踞準傳說頭目與稀有降臨的帝牙盧卡、阿爾宙斯！',
      bgBase: '#242C3D',
      bgAccent: '#2E394E',
      grassColor: '#1A2130',
      grassBlade: '#6F88A8',
      waterColor: '#365578',
      rockColor: '#5B6474',
      wildIds: [443, 374, 471, 479, 246, 996, 633, 37],
      alphaIds: [445, 448, 376, 483, 484, 487, 493]
    }
  };

  const TOOLS = [
    { id: 'pokeball', name: '精靈球', key: '1', img: './images/items/poke-ball.png', catchMult: 1.0, speed: 620, range: 260, desc: '標準球種 · 無限補給' },
    { id: 'heavy', name: '沉重球', key: '2', img: './images/items/ultra-ball.png', catchMult: 1.55, speed: 460, range: 175, desc: '近距高捕獲 · 偷襲倍率更高' },
    { id: 'feather', name: '飛羽球', key: '3', img: './images/items/great-ball.png', catchMult: 1.25, speed: 840, range: 390, desc: '超遠高速 · 專抓警戒遠距離目標' },
    { id: 'berry', name: '樹果誘餌', key: '4', img: './images/items/master-ball.png', catchMult: 0, speed: 520, range: 280, desc: '吸引野生寶可夢進食轉身' }
  ];

  const PARTNER_PRESETS = [448, 445, 6, 282];

  const TYPE_MOVE_NAMES = {
    normal: '電光一閃',
    fire: '閃焰衝鋒',
    water: '水之波動',
    electric: '十萬伏特',
    grass: '飛葉快刀',
    ice: '冰凍光束',
    fighting: '波導彈',
    poison: '污泥炸彈',
    ground: '大地之力',
    flying: '空氣斬',
    psychic: '精神強念',
    bug: '十字剪',
    rock: '尖石攻擊',
    ghost: '暗影球',
    dragon: '龍之波動',
    dark: '惡之波動',
    steel: '加農光炮',
    fairy: '魔法閃耀'
  };

  function loadRecords() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : { bestScore: 0, totalCaught: 0, shinyCount: 0, alphaCount: 0 };
    } catch {
      return { bestScore: 0, totalCaught: 0, shinyCount: 0, alphaCount: 0 };
    }
  }

  function saveRecords(rec) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(rec));
    } catch {
      // Ignore storage errors
    }
  }

  const imageCache = new Map();
  function getImage(src) {
    if (!src) return null;
    if (imageCache.has(src)) return imageCache.get(src);
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = src;
    imageCache.set(src, img);
    return img;
  }

  // 預先載入精靈球圖示
  TOOLS.forEach((t) => getImage(t.img));

  function playSfx(name) {
    if (window.PokemonBgm && typeof window.PokemonBgm.playSfx === 'function') {
      window.PokemonBgm.playSfx(name);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function dist(ax, ay, bx, by) {
    return Math.hypot(bx - ax, by - ay);
  }

  function getStarRank(pts) {
    if (pts >= 2200) return '5★ 銀河隊傳說調查員';
    if (pts >= 1500) return '4★ 精英探索隊長';
    if (pts >= 900) return '3★ 資深調查員';
    if (pts >= 450) return '2★ 正式探索隊員';
    if (pts >= 150) return '1★ 見習調查員';
    return '0★ 新進銀河隊員';
  }

  // DOM 節點
  const dom = {
    view: document.getElementById('view-legends'),
    canvas: document.getElementById('legends-canvas'),
    titleOverlay: document.getElementById('legends-title-overlay'),
    summaryOverlay: document.getElementById('legends-summary-overlay'),
    battleOverlay: document.getElementById('legends-battle-overlay'),
    hudZoneName: document.getElementById('legends-hud-zone'),
    hudHpBar: document.getElementById('legends-hud-hp'),
    hudScore: document.getElementById('legends-hud-score'),
    hudTimer: document.getElementById('legends-hud-timer'),
    hudCaught: document.getElementById('legends-hud-caught'),
    hudStealth: document.getElementById('legends-hud-stealth'),
    toolBar: document.getElementById('legends-tool-bar'),
    battleLaunchBtn: document.getElementById('legends-battle-launch-btn'),
    dashBtn: document.getElementById('legends-dash-btn'),
    pauseBtn: document.getElementById('legends-pause-btn'),
    startBtn: document.getElementById('legends-start-btn'),
    zoneSelectGroup: document.getElementById('legends-zone-select'),
    partnerSelectGroup: document.getElementById('legends-partner-select'),
    modeEndlessCheck: document.getElementById('legends-endless-check'),
    recordBestText: document.getElementById('legends-best-record'),
    summaryTitle: document.getElementById('legends-summary-title'),
    summaryStats: document.getElementById('legends-summary-stats'),
    summaryList: document.getElementById('legends-summary-caught-list'),
    restartBtn: document.getElementById('legends-restart-btn'),
    backMenuBtn: document.getElementById('legends-back-menu-btn'),
    touchPad: document.getElementById('legends-touch-pad')
  };

  if (!dom.canvas) return;
  const ctx = dom.canvas.getContext('2d');

  const game = {
    state: 'TITLE_MENU', // 'TITLE_MENU' | 'PLAYING' | 'BATTLE' | 'PAUSED' | 'ROUND_SUMMARY' | 'GAME_OVER'
    zoneId: 'obsidian',
    partnerId: 448,
    endless: false,
    toolIdx: 0,
    score: 0,
    timeLeft: ROUND_SECONDS,
    backStrikes: 0,
    caughtLog: [],
    records: loadRecords(),
    keys: new Set(),
    touchVec: { x: 0, y: 0 },
    mouse: { x: LOGICAL_W * 0.6, y: LOGICAL_H * 0.5, active: false },
    trainer: {
      x: 160,
      y: LOGICAL_H / 2,
      facing: 0,
      hp: 5,
      maxHp: 5,
      invuln: 0,
      dashTimer: 0,
      dashCooldown: 0,
      dashVx: 0,
      dashVy: 0,
      inGrass: false
    },
    terrain: {
      grassPatches: [],
      ponds: [],
      rocks: []
    },
    wilds: [],
    balls: [],
    berries: [],
    hazards: [],
    popups: [],
    spawnCooldown: 0,
    rafId: null,
    lastTs: 0,
    uidCounter: 1,
    battle: null
  };

  function getPartnerCandidates() {
    let team = [];
    try {
      const raw = localStorage.getItem('pokedex_team');
      if (raw) team = JSON.parse(raw).filter((id) => DB_MAP.has(id));
    } catch {
      team = [];
    }
    const merged = [...new Set([...team, ...PARTNER_PRESETS])].filter((id) => DB_MAP.has(id)).slice(0, 6);
    return merged.map((id) => DB_MAP.get(id));
  }

  function buildTerrain(zoneId) {
    const patches = [
      { x: 120, y: 110, rx: 86, ry: 54 },
      { x: 350, y: 170, rx: 94, ry: 58 },
      { x: 640, y: 120, rx: 98, ry: 52 },
      { x: 240, y: 390, rx: 92, ry: 56 },
      { x: 540, y: 380, rx: 105, ry: 56 },
      { x: 800, y: 310, rx: 86, ry: 68 }
    ];
    const ponds = zoneId === 'mirelands'
      ? [
          { x: 480, y: 265, rx: 92, ry: 54 },
          { x: 760, y: 145, rx: 66, ry: 44 }
        ]
      : zoneId === 'obsidian'
        ? [{ x: 750, y: 430, rx: 88, ry: 46 }]
        : [{ x: 470, y: 270, rx: 62, ry: 38 }];
    const rocks = [
      { x: 260, y: 255, r: 24 },
      { x: 620, y: 265, r: 26 },
      { x: 430, y: 88, r: 22 },
      { x: 710, y: 410, r: 20 }
    ];
    game.terrain = { grassPatches: patches, ponds, rocks };
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function spawnWildPokemon(forceAlpha = false) {
    const zone = ZONES[game.zoneId] || ZONES.obsidian;
    const isAlpha = forceAlpha || (Math.random() < 0.24 && game.wilds.filter((w) => w.isAlpha).length < 2);
    const speciesId = isAlpha ? pickRandom(zone.alphaIds) : pickRandom(zone.wildIds);
    const poke = DB_MAP.get(speciesId) || DB[0];
    if (!poke) return;

    // 避免生成在玩家太近的位置
    let sx = 240 + Math.random() * (LOGICAL_W - 300);
    let sy = 70 + Math.random() * (LOGICAL_H - 140);
    for (let tries = 0; tries < 8; tries++) {
      if (dist(sx, sy, game.trainer.x, game.trainer.y) > 210) break;
      sx = 220 + Math.random() * (LOGICAL_W - 280);
      sy = 70 + Math.random() * (LOGICAL_H - 140);
    }

    const isShiny = Math.random() < 0.08;
    const maxHp = isAlpha ? Math.round((poke.stats.hp + 95) * 1.65) : Math.round(poke.stats.hp + 55);
    const facing = Math.random() * Math.PI * 2;
    const baseImg = isShiny ? poke.shinyImage : poke.image;
    getImage(baseImg);

    game.wilds.push({
      uid: game.uidCounter++,
      poke,
      isAlpha,
      isShiny,
      level: isAlpha ? 42 + Math.floor(Math.random() * 18) : 14 + Math.floor(Math.random() * 18),
      hp: maxHp,
      maxHp,
      x: sx,
      y: sy,
      vx: 0,
      vy: 0,
      facing,
      radius: isAlpha ? 34 : 25,
      state: 'calm', // 'calm' | 'curious' | 'aggro' | 'eating' | 'capturing'
      alertTimer: 0,
      wanderTimer: 0.6 + Math.random() * 2,
      attackCooldown: 1.8,
      eatTimer: 0,
      captureState: null // { ballTool, wobblesLeft, timer, success, isBackStrike }
    });
  }

  function addPopup(x, y, text, color) {
    game.popups.push({
      x,
      y,
      text,
      color: color || '#FFFFFF',
      life: 1.35,
      maxLife: 1.35
    });
  }

  function resetExpeditionState() {
    const zone = ZONES[game.zoneId] || ZONES.obsidian;
    buildTerrain(zone.id);
    game.score = 0;
    game.timeLeft = ROUND_SECONDS;
    game.backStrikes = 0;
    game.caughtLog = [];
    game.wilds = [];
    game.balls = [];
    game.berries = [];
    game.hazards = [];
    game.popups = [];
    game.battle = null;
    game.spawnCooldown = 0.8;

    game.trainer = {
      x: 115,
      y: LOGICAL_H / 2,
      facing: 0,
      hp: 5,
      maxHp: 5,
      invuln: 0,
      dashTimer: 0,
      dashCooldown: 0,
      dashVx: 0,
      dashVy: 0,
      inGrass: false
    };

    for (let i = 0; i < 6; i++) {
      spawnWildPokemon(i === 5);
    }
  }

  function startExpedition() {
    resetExpeditionState();
    game.state = 'PLAYING';
    dom.titleOverlay.classList.add('hidden');
    dom.summaryOverlay.classList.add('hidden');
    dom.battleOverlay.classList.add('hidden');
    updateHudDom();
    startLoop();
  }

  function finishExpedition(reason) {
    if (game.state === 'ROUND_SUMMARY' || game.state === 'GAME_OVER') return;
    game.state = reason === 'ko' ? 'GAME_OVER' : 'ROUND_SUMMARY';
    dom.battleOverlay.classList.add('hidden');

    // 更新本地最高紀錄
    const alphaCaught = game.caughtLog.filter((c) => c.isAlpha).length;
    const shinyCaught = game.caughtLog.filter((c) => c.isShiny).length;
    game.records.bestScore = Math.max(game.records.bestScore || 0, game.score);
    game.records.totalCaught = (game.records.totalCaught || 0) + game.caughtLog.length;
    game.records.alphaCount = (game.records.alphaCount || 0) + alphaCaught;
    game.records.shinyCount = (game.records.shinyCount || 0) + shinyCaught;
    saveRecords(game.records);
    renderTitleSelectors();

    dom.summaryTitle.textContent = reason === 'ko'
      ? '體力歸零！緊急撤回祝慶村基地營'
      : '洗翠生態調查完成！調查報告已彙整';

    dom.summaryStats.innerHTML = `
      <div class="legends-sum-stat"><span>調查得分</span><strong>${game.score.toLocaleString('zh-TW')} 分</strong></div>
      <div class="legends-sum-stat"><span>銀河隊稱號</span><strong>${escapeHtml(getStarRank(game.score))}</strong></div>
      <div class="legends-sum-stat"><span>本次捕獲 / 背後突襲</span><strong>${game.caughtLog.length} 隻 · ${game.backStrikes} 次突襲</strong></div>
      <div class="legends-sum-stat"><span>頭目 / 異色收穫</span><strong>${alphaCaught} 頭目 · ${shinyCaught} 異色</strong></div>
    `;

    if (game.caughtLog.length === 0) {
      dom.summaryList.innerHTML = '<p class="empty-desc" style="margin:0;">本次尚未成功捕獲寶可夢。提示：躲進深色草叢潛行，或投擲「樹果誘餌」吸引目標後從背後丟球捕獲率大幅提升！</p>';
    } else {
      dom.summaryList.innerHTML = game.caughtLog.map((item) => {
        const p = item.poke;
        return `
          <div class="legends-caught-chip">
            <img src="${escapeHtml(item.isShiny ? p.shinyImage : p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
            <div class="legends-caught-info">
              <div class="legends-caught-name">${escapeHtml(p.name)} ${item.isAlpha ? '【頭目】' : ''} ${item.isShiny ? '✦異色' : ''}</div>
              <div class="legends-caught-meta">Lv.${item.level} · +${item.points} 分</div>
            </div>
            <button type="button" class="utility-btn" data-legends-collect="${p.id}" style="min-height:32px;padding:0.25rem 0.625rem;font-size:0.75rem;">
              + 收錄圖鑑收藏
            </button>
          </div>
        `;
      }).join('');
    }

    dom.summaryOverlay.classList.remove('hidden');
    updateHudDom();
  }

  function triggerDash() {
    if (game.state !== 'PLAYING') return;
    const t = game.trainer;
    if (t.dashCooldown > 0 || t.dashTimer > 0) return;

    let dx = 0;
    let dy = 0;
    if (game.keys.has('KeyW') || game.keys.has('ArrowUp')) dy -= 1;
    if (game.keys.has('KeyS') || game.keys.has('ArrowDown')) dy += 1;
    if (game.keys.has('KeyA') || game.keys.has('ArrowLeft')) dx -= 1;
    if (game.keys.has('KeyD') || game.keys.has('ArrowRight')) dx += 1;
    if (dx === 0 && dy === 0) {
      dx = game.touchVec.x || Math.cos(t.facing);
      dy = game.touchVec.y || Math.sin(t.facing);
    }
    const len = Math.hypot(dx, dy) || 1;
    t.dashVx = (dx / len) * 520;
    t.dashVy = (dy / len) * 520;
    t.dashTimer = 0.24;
    t.dashCooldown = 0.85;
    t.invuln = Math.max(t.invuln, 0.34);
    playSfx('dash');
    addPopup(t.x, t.y - 28, '翻滾閃避！', '#A7F3D0');
  }

  function throwAt(targetX, targetY) {
    if (game.state !== 'PLAYING') return;
    const t = game.trainer;
    const tool = TOOLS[game.toolIdx] || TOOLS[0];
    const angle = Math.atan2(targetY - t.y, targetX - t.x);
    t.facing = angle;

    const rawDist = dist(t.x, t.y, targetX, targetY);
    const clampedDist = clamp(rawDist, 45, tool.range);
    const flightTime = clamp(clampedDist / tool.speed, 0.16, 0.56);
    const endX = clamp(t.x + Math.cos(angle) * clampedDist, 24, LOGICAL_W - 24);
    const endY = clamp(t.y + Math.sin(angle) * clampedDist, 24, LOGICAL_H - 24);

    if (tool.id === 'berry') {
      playSfx('throw');
      game.berries.push({
        startX: t.x,
        startY: t.y,
        x: t.x,
        y: t.y,
        endX,
        endY,
        elapsed: 0,
        flightTime,
        landed: false,
        life: 8.5
      });
      return;
    }

    playSfx('throw');
    game.balls.push({
      tool,
      startX: t.x,
      startY: t.y,
      x: t.x,
      y: t.y,
      endX,
      endY,
      elapsed: 0,
      flightTime,
      vx: Math.cos(angle),
      vy: Math.sin(angle)
    });
  }

  function computeCatchChance(w, tool, isBackStrike) {
    const hpFactor = 1 + (1 - w.hp / w.maxHp) * 2.1;
    let base = w.isAlpha ? 0.21 : 0.52;
    if (w.poke.rarity === 'legendary' || w.poke.rarity === 'mythical') {
      base = 0.18;
    }
    let prob = base * tool.catchMult * hpFactor;
    if (isBackStrike) prob *= 1.85;
    if (w.state === 'eating') prob *= 1.4;
    if (w.state === 'aggro' && w.hp / w.maxHp > 0.75) prob *= 0.55;
    return clamp(prob, 0.08, 0.96);
  }

  function recordCapture(w, isBackStrike) {
    let pts = w.isAlpha ? 320 : 110;
    if (w.poke.rarity === 'pseudo') pts += 90;
    if (w.poke.rarity === 'legendary' || w.poke.rarity === 'mythical') pts += 240;
    if (w.isShiny) pts += 260;
    if (isBackStrike) pts += 60;

    game.score += pts;
    game.caughtLog.unshift({
      poke: w.poke,
      level: w.level,
      isAlpha: w.isAlpha,
      isShiny: w.isShiny,
      points: pts
    });

    playSfx('catch');
    addPopup(
      w.x,
      w.y - 34,
      `捕獲 ${w.poke.name}！+${pts}`,
      w.isShiny ? '#FBBF24' : '#4ADE80'
    );
    updateHudDom();
  }

  // ===== 洗翠行動順回合制對戰系統（剛猛／迅疾） =====
  function getPartnerMoves(partner) {
    const t1 = partner.types[0] || 'normal';
    const t2 = partner.types[1] || (t1 === 'normal' ? 'fighting' : 'normal');
    return [
      {
        name: TYPE_MOVE_NAMES[t1] || '強力衝擊',
        type: t1,
        power: 72,
        desc: '本系屬性主力招式'
      },
      {
        name: TYPE_MOVE_NAMES[t2] || '電光一閃',
        type: t2,
        power: 62,
        desc: '第二屬性牽制招式'
      },
      {
        name: '能量回復・守備架勢',
        type: t1,
        power: 0,
        healPct: 0.35,
        desc: '回復夥伴 35% 體力並重整架勢'
      }
    ];
  }

  function startBattleWithWild(wild) {
    if (!wild || wild.state === 'capturing') return;
    const partner = DB_MAP.get(game.partnerId) || DB[0];
    if (!partner) return;

    const partnerMaxHp = Math.round((partner.stats.hp + 85) * 1.4);
    game.state = 'BATTLE';
    game.battle = {
      wild,
      partner,
      partnerHp: partnerMaxHp,
      partnerMaxHp,
      style: 'normal', // 'agile' | 'normal' | 'strong'
      moves: getPartnerMoves(partner),
      turnBusy: false,
      queue: buildTurnPreview(partner, wild.poke, 'normal'),
      logs: [
        `你派出了 ${partner.name}！面對野生的${wild.isAlpha ? '頭目 ' : ''}${wild.poke.name}（Lv.${wild.level}）！`,
        '提示：使用「迅疾」可搶先連續行動，使用「剛猛」可大幅提升傷害並壓低血量後丟球捕獲！'
      ]
    };
    dom.battleOverlay.classList.remove('hidden');
    renderBattleOverlay();
  }

  function findNearestEngageableWild() {
    let best = null;
    let bestD = 310;
    for (const w of game.wilds) {
      if (w.state === 'capturing') continue;
      const d = dist(game.trainer.x, game.trainer.y, w.x, w.y);
      if (d < bestD) {
        bestD = d;
        best = w;
      }
    }
    return best;
  }

  function buildTurnPreview(partner, enemyPoke, style) {
    const pSpe = partner.stats.spe * (style === 'agile' ? 1.45 : style === 'strong' ? 0.72 : 1.0);
    const eSpe = enemyPoke.stats.spe;
    const order = [];
    if (style === 'agile' && pSpe >= eSpe * 0.9) {
      order.push('玩家', '玩家 (迅疾連段)', '對手', '玩家');
    } else if (style === 'strong') {
      order.push('玩家 (剛猛)', '對手', '對手 (反擊)', '玩家');
    } else if (pSpe >= eSpe) {
      order.push('玩家', '對手', '玩家', '對手');
    } else {
      order.push('對手', '玩家', '對手', '玩家');
    }
    return order;
  }

  function executeBattleMove(moveIdx) {
    const b = game.battle;
    if (!b || b.turnBusy) return;
    const move = b.moves[moveIdx];
    if (!move) return;

    b.turnBusy = true;
    const style = b.style;
    if (style === 'agile') playSfx('agile');
    else if (style === 'strong') playSfx('strong');
    else playSfx('throw');

    const styleMult = style === 'strong' ? 1.45 : style === 'agile' ? 0.74 : 1.0;
    const styleLabel = style === 'strong' ? '【剛猛】' : style === 'agile' ? '【迅疾】' : '';

    if (move.healPct) {
      const heal = Math.round(b.partnerMaxHp * move.healPct * (style === 'strong' ? 1.3 : 1));
      b.partnerHp = Math.min(b.partnerMaxHp, b.partnerHp + heal);
      b.logs.unshift(`${b.partner.name} 使用了 ${styleLabel}${move.name}，回復了 ${heal} HP！`);
    } else {
      const atkStat = Math.max(b.partner.stats.atk, b.partner.stats.spa);
      const defStat = Math.max(b.wild.poke.stats.def, b.wild.poke.stats.spd);
      const stab = b.partner.types.includes(move.type) ? 1.35 : 1.0;
      const eff = window.getEffectivenessMultiplier
        ? window.getEffectivenessMultiplier(move.type, b.wild.poke.types)
        : 1;
      const dmg = Math.max(
        6,
        Math.round(((move.power * (atkStat / Math.max(40, defStat)) * 0.42) + 12) * stab * eff * styleMult)
      );
      b.wild.hp = Math.max(1, b.wild.hp - dmg);
      const effText = eff >= 2 ? '（效果絕佳！）' : eff <= 0.5 && eff > 0 ? '（效果不好…）' : eff === 0 ? '（幾乎無效！）' : '';
      b.logs.unshift(`${b.partner.name} 使出 ${styleLabel}${move.name}，造成 ${dmg} 點傷害！${effText}`);
    }

    b.logs = b.logs.slice(0, 5);
    renderBattleOverlay();

    // 迅疾有機會跳過對手反擊一次（高速度差）
    const skipEnemy = style === 'agile' && b.partner.stats.spe >= b.wild.poke.stats.spe * 0.95 && Math.random() < 0.65;

    window.setTimeout(() => {
      if (!game.battle || game.state !== 'BATTLE') return;
      if (skipEnemy) {
        b.logs.unshift(`⚡ 迅疾招式生效！${b.partner.name} 搶先取得連續行動機會！`);
        b.logs = b.logs.slice(0, 5);
        b.turnBusy = false;
        renderBattleOverlay();
        return;
      }

      // 對手反擊（剛猛會承受較大破綻）
      const eAtk = Math.max(b.wild.poke.stats.atk, b.wild.poke.stats.spa);
      const pDef = Math.max(b.partner.stats.def, b.partner.stats.spd);
      const hits = style === 'strong' ? 2 : 1;
      let totalTaken = 0;
      for (let h = 0; h < hits; h++) {
        const rawDmg = Math.max(8, Math.round((56 * (eAtk / Math.max(40, pDef)) * 0.34 + 8) * (b.wild.isAlpha ? 1.28 : 1)));
        totalTaken += rawDmg;
      }
      b.partnerHp = Math.max(0, b.partnerHp - totalTaken);
      playSfx('hit');
      b.logs.unshift(
        hits === 2
          ? `${b.wild.poke.name} 趁著剛猛後的破綻連續反擊，造成 ${totalTaken} 點傷害！`
          : `${b.wild.poke.name} 發動反擊，造成 ${totalTaken} 點傷害！`
      );
      b.logs = b.logs.slice(0, 5);

      if (b.partnerHp <= 0) {
        b.logs.unshift(`${b.partner.name} 體力耗盡退回球中！你趕緊掩護撤離對戰。`);
        b.logs = b.logs.slice(0, 5);
        renderBattleOverlay();
        window.setTimeout(() => {
          if (game.state === 'BATTLE') {
            exitBattleToField();
          }
        }, 900);
        return;
      }

      b.turnBusy = false;
      renderBattleOverlay();
    }, 460);
  }

  function attemptBattleCapture(ballIdx) {
    const b = game.battle;
    if (!b || b.turnBusy) return;
    const tool = TOOLS[ballIdx] || TOOLS[0];
    b.turnBusy = true;
    playSfx('throw');

    const prob = computeCatchChance(b.wild, tool, false);
    const pct = Math.round(prob * 100);
    b.logs.unshift(`你對血量剩 ${Math.round((b.wild.hp / b.wild.maxHp) * 100)}% 的 ${b.wild.poke.name} 投出${tool.name}（成功率約 ${pct}%）…`);
    b.logs = b.logs.slice(0, 5);
    renderBattleOverlay();

    window.setTimeout(() => {
      if (!game.battle || game.state !== 'BATTLE') return;
      playSfx('wobble');
      window.setTimeout(() => {
        if (!game.battle || game.state !== 'BATTLE') return;
        if (Math.random() < prob) {
          recordCapture(b.wild, false);
          game.wilds = game.wilds.filter((w) => w.uid !== b.wild.uid);
          game.battle = null;
          game.state = 'PLAYING';
          dom.battleOverlay.classList.add('hidden');
          updateHudDom();
        } else {
          playSfx('escape');
          b.logs.unshift(`${b.wild.poke.name} 掙脫了${tool.name}！嘗試再壓低血量或換用高級／沉重球！`);
          b.logs = b.logs.slice(0, 5);
          b.turnBusy = false;
          renderBattleOverlay();
        }
      }, 420);
    }, 360);
  }

  function exitBattleToField() {
    if (!game.battle) return;
    const w = game.battle.wild;
    w.state = 'calm';
    w.attackCooldown = 2.0;
    game.battle = null;
    game.state = 'PLAYING';
    dom.battleOverlay.classList.add('hidden');
    updateHudDom();
  }

  function renderBattleOverlay() {
    const b = game.battle;
    if (!b) return;
    const wildHpPct = Math.round((b.wild.hp / b.wild.maxHp) * 100);
    const partnerHpPct = Math.round((b.partnerHp / b.partnerMaxHp) * 100);
    const catchEst = Math.round(computeCatchChance(b.wild, TOOLS[game.toolIdx === 3 ? 0 : game.toolIdx], false) * 100);

    dom.battleOverlay.innerHTML = `
      <div class="legends-battle-card">
        <div class="legends-battle-top">
          <div>
            <p class="hero-kicker" style="margin:0 0 0.25rem;">洗翠行動順對戰 · 剛猛與迅疾</p>
            <h3 style="margin:0;font-family:var(--font-serif);font-size:1.25rem;">
              ${b.partner.name} vs ${b.wild.isAlpha ? '頭目 ' : ''}${escapeHtml(b.wild.poke.name)}
            </h3>
          </div>
          <div class="legends-turn-strip" aria-label="行動順序預告">
            <span>行動序：</span>
            ${b.queue.map((slot, i) => `<span class="legends-turn-node ${i === 0 ? 'is-now' : ''}">${escapeHtml(slot)}</span>`).join(' → ')}
          </div>
        </div>

        <div class="legends-combatants">
          <div class="legends-combatant-box">
            <img src="${escapeHtml(b.partner.image)}" alt="${escapeHtml(b.partner.name)}" referrerpolicy="no-referrer" />
            <div style="flex:1;min-width:0;">
              <div class="legends-hp-head">
                <strong>我方：${escapeHtml(b.partner.name)}</strong>
                <span>${b.partnerHp} / ${b.partnerMaxHp} HP</span>
              </div>
              <div class="legends-hp-track"><div class="legends-hp-fill is-ally" style="width:${partnerHpPct}%"></div></div>
            </div>
          </div>

          <div class="legends-combatant-box">
            <img src="${escapeHtml(b.wild.isShiny ? b.wild.poke.shinyImage : b.wild.poke.image)}" alt="${escapeHtml(b.wild.poke.name)}" referrerpolicy="no-referrer" />
            <div style="flex:1;min-width:0;">
              <div class="legends-hp-head">
                <strong>${b.wild.isAlpha ? '🔴 頭目 ' : '野生 '}${escapeHtml(b.wild.poke.name)} Lv.${b.wild.level}</strong>
                <span>${b.wild.hp} / ${b.wild.maxHp} HP</span>
              </div>
              <div class="legends-hp-track"><div class="legends-hp-fill ${wildHpPct <= 30 ? 'is-low' : ''}" style="width:${wildHpPct}%"></div></div>
            </div>
          </div>
        </div>

        <div class="legends-style-row">
          <span>架勢切換：</span>
          <button type="button" class="seg-btn ${b.style === 'agile' ? 'is-active' : ''}" data-battle-style="agile">⚡ 迅疾（威力 0.74× · 搶先連段）</button>
          <button type="button" class="seg-btn ${b.style === 'normal' ? 'is-active' : ''}" data-battle-style="normal">● 一般架勢（標準）</button>
          <button type="button" class="seg-btn ${b.style === 'strong' ? 'is-active' : ''}" data-battle-style="strong">🔥 剛猛（威力 1.45× · 後段延遲）</button>
        </div>

        <div class="legends-moves-grid">
          ${b.moves.map((m, idx) => `
            <button type="button" class="legends-move-btn" data-battle-move="${idx}" ${b.turnBusy ? 'disabled' : ''}>
              <span class="legends-move-title">${escapeHtml(m.name)}</span>
              <span class="legends-move-meta">${escapeHtml(TYPE_MAP[m.type]?.name || m.type)} · ${escapeHtml(m.desc)}</span>
            </button>
          `).join('')}
        </div>

        <div class="legends-battle-actions">
          <div class="legends-battle-balls">
            <button type="button" class="primary-cta" data-battle-catch="0" ${b.turnBusy ? 'disabled' : ''}>
              丟精靈球（約 ${catchEst}%）
            </button>
            <button type="button" class="utility-btn" data-battle-catch="1" ${b.turnBusy ? 'disabled' : ''}>
              丟沉重球
            </button>
            <button type="button" class="utility-btn" data-battle-catch="2" ${b.turnBusy ? 'disabled' : ''}>
              丟飛羽球
            </button>
          </div>
          <button type="button" class="utility-btn" data-battle-flee="1">撤回原野移動</button>
        </div>

        <div class="legends-battle-log" aria-live="polite">
          ${b.logs.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
        </div>
      </div>
    `;
  }

  // ===== 主遊戲物理與 AI 更新 =====
  function updatePlaying(dt) {
    const t = game.trainer;
    if (!game.endless) {
      game.timeLeft = Math.max(0, game.timeLeft - dt);
      if (game.timeLeft <= 0) {
        finishExpedition('timeup');
        return;
      }
    }

    if (t.invuln > 0) t.invuln = Math.max(0, t.invuln - dt);
    if (t.dashCooldown > 0) t.dashCooldown = Math.max(0, t.dashCooldown - dt);

    // 移動控制
    if (t.dashTimer > 0) {
      t.dashTimer = Math.max(0, t.dashTimer - dt);
      t.x += t.dashVx * dt;
      t.y += t.dashVy * dt;
    } else {
      let mx = 0;
      let my = 0;
      if (game.keys.has('KeyW') || game.keys.has('ArrowUp')) my -= 1;
      if (game.keys.has('KeyS') || game.keys.has('ArrowDown')) my += 1;
      if (game.keys.has('KeyA') || game.keys.has('ArrowLeft')) mx -= 1;
      if (game.keys.has('KeyD') || game.keys.has('ArrowRight')) mx += 1;
      if (mx === 0 && my === 0) {
        mx = game.touchVec.x;
        my = game.touchVec.y;
      }
      if (mx !== 0 || my !== 0) {
        const len = Math.hypot(mx, my);
        const speed = 215;
        t.x += (mx / len) * speed * dt;
        t.y += (my / len) * speed * dt;
        if (!game.mouse.active) {
          t.facing = Math.atan2(my, mx);
        }
      }
    }

    // 地形碰撞與草叢潛行判定
    t.x = clamp(t.x, 26, LOGICAL_W - 26);
    t.y = clamp(t.y, 26, LOGICAL_H - 26);

    for (const rock of game.terrain.rocks) {
      const d = dist(t.x, t.y, rock.x, rock.y);
      const minD = rock.r + 16;
      if (d < minD && d > 0.01) {
        const push = (minD - d) / d;
        t.x += (t.x - rock.x) * push;
        t.y += (t.y - rock.y) * push;
      }
    }

    t.inGrass = game.terrain.grassPatches.some((g) => {
      const nx = (t.x - g.x) / g.rx;
      const ny = (t.y - g.y) / g.ry;
      return nx * nx + ny * ny <= 1;
    });

    // 補充野生寶可夢
    game.spawnCooldown -= dt;
    if (game.wilds.length < 6 && game.spawnCooldown <= 0) {
      spawnWildPokemon(false);
      game.spawnCooldown = 2.6;
    }

    // 更新樹果誘餌
    for (let i = game.berries.length - 1; i >= 0; i--) {
      const b = game.berries[i];
      if (!b.landed) {
        b.elapsed += dt;
        const p = Math.min(1, b.elapsed / b.flightTime);
        b.x = b.startX + (b.endX - b.startX) * p;
        b.y = b.startY + (b.endY - b.startY) * p;
        if (p >= 1) {
          b.landed = true;
          playSfx('berry');
          addPopup(b.x, b.y - 14, '樹果落地吸引中', '#FDE047');
        }
      } else {
        b.life -= dt;
        if (b.life <= 0) {
          game.berries.splice(i, 1);
        }
      }
    }

    // 更新投出的精靈球
    for (let i = game.balls.length - 1; i >= 0; i--) {
      const ball = game.balls[i];
      ball.elapsed += dt;
      const p = Math.min(1, ball.elapsed / ball.flightTime);
      ball.x = ball.startX + (ball.endX - ball.startX) * p;
      ball.y = ball.startY + (ball.endY - ball.startY) * p;

      let hitWild = null;
      for (const w of game.wilds) {
        if (w.state === 'capturing') continue;
        if (dist(ball.x, ball.y, w.x, w.y) <= w.radius + 13) {
          hitWild = w;
          break;
        }
      }

      if (hitWild) {
        const dot = Math.cos(hitWild.facing) * ball.vx + Math.sin(hitWild.facing) * ball.vy;
        const isBackStrike = dot > 0.2;
        if (isBackStrike) {
          game.backStrikes += 1;
          addPopup(hitWild.x, hitWild.y - 44, '背後突襲！捕獲率大幅提升！', '#FACC15');
        }
        const chance = computeCatchChance(hitWild, ball.tool, isBackStrike);
        hitWild.state = 'capturing';
        hitWild.captureState = {
          tool: ball.tool,
          wobblesLeft: 2 + Math.floor(Math.random() * 2),
          timer: 0.45,
          success: Math.random() < chance,
          isBackStrike
        };
        playSfx('wobble');
        game.balls.splice(i, 1);
        continue;
      }

      if (p >= 1) {
        game.balls.splice(i, 1);
      }
    }

    // 更新野生與頭目寶可夢 AI
    for (let i = game.wilds.length - 1; i >= 0; i--) {
      const w = game.wilds[i];
      if (w.state === 'capturing') {
        const cs = w.captureState;
        cs.timer -= dt;
        if (cs.timer <= 0) {
          if (cs.wobblesLeft > 0) {
            cs.wobblesLeft -= 1;
            cs.timer = 0.46;
            playSfx('wobble');
          } else if (cs.success) {
            recordCapture(w, cs.isBackStrike);
            game.wilds.splice(i, 1);
          } else {
            playSfx('escape');
            addPopup(w.x, w.y - 34, `${w.poke.name} 掙脫了！`, '#FCA5A5');
            w.captureState = null;
            w.state = 'aggro';
            w.alertTimer = 4.5;
          }
        }
        continue;
      }

      // 檢查是否有附近誘餌
      let nearestBerry = null;
      let berryDist = 175;
      for (const b of game.berries) {
        if (!b.landed) continue;
        const d = dist(w.x, w.y, b.x, b.y);
        if (d < berryDist) {
          berryDist = d;
          nearestBerry = b;
        }
      }

      const dPlayer = dist(w.x, w.y, t.x, t.y);
      const detectRadius = t.inGrass ? (w.isAlpha ? 95 : 68) : (w.isAlpha ? 245 : 175);

      if (nearestBerry && w.state !== 'aggro') {
        w.state = 'eating';
        w.facing = Math.atan2(nearestBerry.y - w.y, nearestBerry.x - w.x);
        if (berryDist > 26) {
          w.x += Math.cos(w.facing) * 78 * dt;
          w.y += Math.sin(w.facing) * 78 * dt;
        }
      } else if (dPlayer <= detectRadius) {
        w.state = 'aggro';
        w.alertTimer = 4.2;
      } else if (w.state === 'aggro') {
        w.alertTimer -= dt;
        if (w.alertTimer <= 0 || dPlayer > 330) {
          w.state = 'calm';
        }
      } else if (dPlayer <= detectRadius * 1.25 && !t.inGrass) {
        w.state = 'curious';
        w.facing = Math.atan2(t.y - w.y, t.x - w.x);
      } else {
        w.state = 'calm';
      }

      if (w.state === 'aggro') {
        w.facing = Math.atan2(t.y - w.y, t.x - w.x);
        const chaseSpd = w.isAlpha ? 105 : 88;
        w.x += Math.cos(w.facing) * chaseSpd * dt;
        w.y += Math.sin(w.facing) * chaseSpd * dt;

        // 頭目或敵意寶可夢發射能量彈幕攻擊玩家
        w.attackCooldown -= dt;
        if (w.attackCooldown <= 0 && dPlayer < 290) {
          w.attackCooldown = w.isAlpha ? 1.55 : 2.35;
          const speed = w.isAlpha ? 245 : 195;
          game.hazards.push({
            x: w.x,
            y: w.y,
            vx: Math.cos(w.facing) * speed,
            vy: Math.sin(w.facing) * speed,
            r: w.isAlpha ? 12 : 8,
            color: TYPE_MAP[w.poke.types[0]]?.color || '#EF4444',
            life: 1.8
          });
        }

        // 近身衝撞判定
        if (dPlayer < w.radius + 14 && t.invuln <= 0) {
          damageTrainer();
        }
      } else if (w.state === 'calm') {
        w.wanderTimer -= dt;
        if (w.wanderTimer <= 0) {
          w.wanderTimer = 1.6 + Math.random() * 2.4;
          w.facing += (Math.random() - 0.5) * 2.2;
        }
        w.x += Math.cos(w.facing) * 34 * dt;
        w.y += Math.sin(w.facing) * 34 * dt;
      }

      w.x = clamp(w.x, 42, LOGICAL_W - 42);
      w.y = clamp(w.y, 48, LOGICAL_H - 42);
    }

    // 更新能量彈幕攻擊
    for (let i = game.hazards.length - 1; i >= 0; i--) {
      const h = game.hazards[i];
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      h.life -= dt;
      if (t.invuln <= 0 && dist(h.x, h.y, t.x, t.y) <= h.r + 14) {
        damageTrainer();
        game.hazards.splice(i, 1);
        continue;
      }
      if (h.life <= 0 || h.x < 0 || h.x > LOGICAL_W || h.y < 0 || h.y > LOGICAL_H) {
        game.hazards.splice(i, 1);
      }
    }

    // 更新浮動提示文字
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const p = game.popups[i];
      p.life -= dt;
      p.y -= 26 * dt;
      if (p.life <= 0) game.popups.splice(i, 1);
    }

    updateHudDom();
  }

  function damageTrainer() {
    const t = game.trainer;
    t.hp = Math.max(0, t.hp - 1);
    t.invuln = 1.3;
    playSfx('hit');
    addPopup(t.x, t.y - 32, '受到攻擊！-1 護盾', '#F87171');
    updateHudDom();
    if (t.hp <= 0) {
      finishExpedition('ko');
    }
  }

  // ===== Canvas 2D 原野渲染 =====
  function renderFieldCanvas() {
    const zone = ZONES[game.zoneId] || ZONES.obsidian;
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 1. 底層原野地形色塊
    ctx.fillStyle = zone.bgBase;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 地形柔和區塊紋理
    ctx.fillStyle = zone.bgAccent;
    ctx.beginPath();
    ctx.ellipse(220, 160, 180, 95, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(680, 340, 210, 110, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // 2. 水域池塘
    for (const pond of game.terrain.ponds) {
      ctx.save();
      ctx.fillStyle = zone.waterColor;
      ctx.beginPath();
      ctx.ellipse(pond.x, pond.y, pond.rx, pond.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // 3. 潛行用深色長草叢
    for (const g of game.terrain.grassPatches) {
      ctx.save();
      ctx.fillStyle = zone.grassColor;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.rx, g.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = zone.grassBlade;
      ctx.lineWidth = 2;
      for (let bx = -g.rx * 0.65; bx <= g.rx * 0.65; bx += 22) {
        for (let by = -g.ry * 0.45; by <= g.ry * 0.45; by += 20) {
          ctx.beginPath();
          ctx.moveTo(g.x + bx, g.y + by + 5);
          ctx.lineTo(g.x + bx - 3, g.y + by - 6);
          ctx.moveTo(g.x + bx + 4, g.y + by + 5);
          ctx.lineTo(g.x + bx + 7, g.y + by - 5);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 4. 岩石障礙
    for (const rock of game.terrain.rocks) {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(rock.x + 3, rock.y + 6, rock.r, rock.r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = zone.rockColor;
      ctx.beginPath();
      ctx.arc(rock.x, rock.y, rock.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // 5. 樹果誘餌
    for (const b of game.berries) {
      ctx.save();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(b.x, b.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(b.x - 2, b.y - 10, 4, 4);
      ctx.restore();
    }

    // 6. 瞄準射程參考線（僅 PLAYING 時顯示）
    if (game.state === 'PLAYING' && game.mouse.active) {
      const t = game.trainer;
      const tool = TOOLS[game.toolIdx] || TOOLS[0];
      const ang = Math.atan2(game.mouse.y - t.y, game.mouse.x - t.x);
      const d = clamp(dist(t.x, t.y, game.mouse.x, game.mouse.y), 45, tool.range);
      const ax = clamp(t.x + Math.cos(ang) * d, 24, LOGICAL_W - 24);
      const ay = clamp(t.y + Math.sin(ang) * d, 24, LOGICAL_H - 24);

      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = tool.id === 'berry' ? 'rgba(250, 204, 21, 0.55)' : 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(t.x, t.y);
      ctx.lineTo(ax, ay);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(ax, ay, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 7. 野生／頭目寶可夢渲染
    for (const w of game.wilds) {
      ctx.save();

      if (w.state === 'capturing') {
        const wobbleAng = Math.sin(performance.now() * 0.018) * 0.28;
        const bImg = getImage(w.captureState.tool.img);
        ctx.translate(w.x, w.y);
        ctx.rotate(wobbleAng);
        if (bImg && bImg.complete && bImg.naturalWidth > 0) {
          ctx.drawImage(bImg, -16, -16, 32, 32);
        } else {
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.arc(0, 0, 12, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        continue;
      }

      // 背後突襲可命中扇區提示（玩家靠近時低調提示面朝方向）
      const fx = Math.cos(w.facing);
      const fy = Math.sin(w.facing);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(w.x, w.y + w.radius * 0.65, w.radius * 0.8, w.radius * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();

      // 頭目紅色氣場光環 / 異色金色微光
      if (w.isAlpha) {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius + 6, 0, Math.PI * 2);
        ctx.stroke();
      } else if (w.isShiny) {
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius + 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 面向小箭頭（讓玩家判讀「背後突襲」角度）
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.arc(w.x + fx * (w.radius + 3), w.y + fy * (w.radius + 3), 3.5, 0, Math.PI * 2);
      ctx.fill();

      const img = getImage(w.isShiny ? w.poke.shinyImage : w.poke.image);
      const size = w.isAlpha ? 76 : 54;
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, w.x - size / 2, w.y - size / 2, size, size);
      } else {
        ctx.fillStyle = TYPE_MAP[w.poke.types[0]]?.color || '#CBD5E1';
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      // 名字與狀態標籤
      ctx.font = '600 12px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      const labelText = `${w.isAlpha ? '頭目 ' : ''}${w.poke.name}${w.isShiny ? ' ✦' : ''}`;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      const tw = ctx.measureText(labelText).width + 12;
      ctx.fillRect(w.x - tw / 2, w.y + w.radius + 6, tw, 18);
      ctx.fillStyle = w.isAlpha ? '#FCA5A5' : '#F8FAFC';
      ctx.fillText(labelText, w.x, w.y + w.radius + 19);

      // 血條（若有損血）
      if (w.hp < w.maxHp) {
        const bw = 46;
        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(w.x - bw / 2, w.y - w.radius - 14, bw, 5);
        ctx.fillStyle = w.hp / w.maxHp <= 0.3 ? '#EF4444' : '#4ADE80';
        ctx.fillRect(w.x - bw / 2, w.y - w.radius - 14, bw * (w.hp / w.maxHp), 5);
      }

      // 警戒符號 (! / ? / ♥)
      if (w.state === 'aggro') {
        ctx.font = '700 16px sans-serif';
        ctx.fillStyle = '#EF4444';
        ctx.fillText('!', w.x, w.y - w.radius - 18);
      } else if (w.state === 'curious') {
        ctx.font = '700 15px sans-serif';
        ctx.fillStyle = '#FACC15';
        ctx.fillText('?', w.x, w.y - w.radius - 18);
      } else if (w.state === 'eating') {
        ctx.font = '700 14px sans-serif';
        ctx.fillStyle = '#F472B6';
        ctx.fillText('♥', w.x, w.y - w.radius - 18);
      }

      ctx.restore();
    }

    // 8. 能量彈幕
    for (const h of game.hazards) {
      ctx.save();
      ctx.fillStyle = h.color;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // 9. 飛行中的精靈球
    for (const ball of game.balls) {
      ctx.save();
      const arcLift = Math.sin((ball.elapsed / ball.flightTime) * Math.PI) * 26;
      const bImg = getImage(ball.tool.img);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(ball.x, ball.y + 8, 8, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      if (bImg && bImg.complete && bImg.naturalWidth > 0) {
        ctx.drawImage(bImg, ball.x - 13, ball.y - 13 - arcLift, 26, 26);
      } else {
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y - arcLift, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 10. 訓練家主角（含草叢潛行隱蔽效果 & 無敵閃爍）
    const t = game.trainer;
    ctx.save();
    if (t.invuln > 0 && Math.floor(t.invuln * 14) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    } else if (t.inGrass) {
      ctx.globalAlpha = 0.68;
    }

    // 潛行保護圈
    if (t.inGrass) {
      ctx.strokeStyle = '#86EFAC';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(t.x, t.y, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 主角投影與和風調查服造型
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(t.x, t.y + 14, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1E3A5F';
    ctx.beginPath();
    ctx.arc(t.x, t.y, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 銀河隊紅白頭巾點綴
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(t.x, t.y - 3, 6, Math.PI, 0);
    ctx.fill();

    // 面向標記
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(t.x + Math.cos(t.facing) * 14, t.y + Math.sin(t.facing) * 14, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 11. 浮動提示文字
    for (const p of game.popups) {
      ctx.save();
      ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.font = '700 13px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillText(p.text, p.x + 1, p.y + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }
  }

  function updateHudDom() {
    if (!dom.hudScore) return;
    const zone = ZONES[game.zoneId] || ZONES.obsidian;
    dom.hudZoneName.textContent = zone.name;
    dom.hudScore.textContent = `${game.score.toLocaleString('zh-TW')} 分（${getStarRank(game.score).split(' ')[0]}）`;
    dom.hudTimer.textContent = game.endless ? '自由探索模式' : `${Math.ceil(game.timeLeft)} 秒`;
    dom.hudCaught.textContent = `${game.caughtLog.length} 隻`;

    const hearts = [];
    for (let i = 0; i < game.trainer.maxHp; i++) {
      hearts.push(i < game.trainer.hp ? '◆' : '◇');
    }
    dom.hudHpBar.textContent = hearts.join(' ');
    dom.hudStealth.textContent = game.trainer.inGrass ? '潛行隱藏中（警戒縮小）' : '顯露身形（小心野生攻擊）';

    dom.toolBar.querySelectorAll('[data-legends-tool]').forEach((btn) => {
      const idx = Number(btn.dataset.legendsTool);
      btn.classList.toggle('is-active', idx === game.toolIdx);
    });
  }

  function renderTitleSelectors() {
    if (!dom.zoneSelectGroup || !dom.partnerSelectGroup) return;

    dom.zoneSelectGroup.innerHTML = Object.values(ZONES).map((z) => {
      const active = z.id === game.zoneId ? 'is-active' : '';
      return `
        <button type="button" class="legends-choice-card ${active}" data-legends-zone="${escapeHtml(z.id)}">
          <div class="legends-choice-title">${escapeHtml(z.name)}</div>
          <div class="legends-choice-desc">${escapeHtml(z.subtitle)}</div>
        </button>
      `;
    }).join('');

    const candidates = getPartnerCandidates();
    if (!candidates.some((p) => p.id === game.partnerId) && candidates[0]) {
      game.partnerId = candidates[0].id;
    }

    dom.partnerSelectGroup.innerHTML = candidates.map((p) => {
      const active = p.id === game.partnerId ? 'is-active' : '';
      return `
        <button type="button" class="example-poke-btn ${active}" data-legends-partner="${p.id}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
          <span>${escapeHtml(p.name)}</span>
        </button>
      `;
    }).join('');

    if (dom.recordBestText) {
      dom.recordBestText.textContent = `最高調査分 ${game.records.bestScore || 0} · 累計捕獲 ${game.records.totalCaught || 0} 隻（頭目 ${game.records.alphaCount || 0} / 異色 ${game.records.shinyCount || 0}）`;
    }
  }

  function loop(ts) {
    if (!game.lastTs) game.lastTs = ts;
    const dt = Math.min(0.05, (ts - game.lastTs) / 1000);
    game.lastTs = ts;

    if (game.state === 'PLAYING') {
      updatePlaying(dt);
      renderFieldCanvas();
    } else if (game.state === 'TITLE_MENU' || game.state === 'PAUSED' || game.state === 'BATTLE') {
      renderFieldCanvas();
    }

    if (game.state === 'PLAYING' || game.state === 'BATTLE') {
      game.rafId = window.requestAnimationFrame(loop);
    } else {
      game.rafId = null;
    }
  }

  function startLoop() {
    if (game.rafId !== null) return;
    game.lastTs = 0;
    game.rafId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (game.rafId !== null) {
      window.cancelAnimationFrame(game.rafId);
      game.rafId = null;
    }
  }

  function getCanvasCoords(clientX, clientY) {
    const rect = dom.canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
      y: ((clientY - rect.top) / rect.height) * LOGICAL_H
    };
  }

  function bindEvents() {
    dom.zoneSelectGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-legends-zone]');
      if (!btn) return;
      game.zoneId = btn.dataset.legendsZone;
      buildTerrain(game.zoneId);
      renderTitleSelectors();
      renderFieldCanvas();
    });

    dom.partnerSelectGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-legends-partner]');
      if (!btn) return;
      game.partnerId = Number(btn.dataset.legendsPartner);
      renderTitleSelectors();
    });

    dom.modeEndlessCheck.addEventListener('change', (e) => {
      game.endless = e.target.checked;
    });

    dom.startBtn.addEventListener('click', startExpedition);
    dom.restartBtn.addEventListener('click', startExpedition);
    dom.backMenuBtn.addEventListener('click', () => {
      stopLoop();
      game.state = 'TITLE_MENU';
      dom.summaryOverlay.classList.add('hidden');
      dom.battleOverlay.classList.add('hidden');
      dom.titleOverlay.classList.remove('hidden');
      renderTitleSelectors();
      renderFieldCanvas();
    });

    dom.toolBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-legends-tool]');
      if (!btn) return;
      game.toolIdx = Number(btn.dataset.legendsTool);
      updateHudDom();
    });

    dom.dashBtn.addEventListener('click', triggerDash);

    dom.battleLaunchBtn.addEventListener('click', () => {
      if (game.state !== 'PLAYING') return;
      const target = findNearestEngageableWild();
      if (!target) {
        addPopup(game.trainer.x, game.trainer.y - 30, '附近 300m 內無野生寶可夢！', '#FDE047');
        return;
      }
      startBattleWithWild(target);
    });

    dom.pauseBtn.addEventListener('click', () => {
      if (game.state === 'PLAYING') {
        game.state = 'PAUSED';
        dom.pauseBtn.textContent = '繼續調查';
        stopLoop();
      } else if (game.state === 'PAUSED') {
        game.state = 'PLAYING';
        dom.pauseBtn.textContent = '暫停';
        startLoop();
      }
    });

    dom.canvas.addEventListener('mousemove', (e) => {
      const pt = getCanvasCoords(e.clientX, e.clientY);
      game.mouse.x = pt.x;
      game.mouse.y = pt.y;
      game.mouse.active = true;
    });

    dom.canvas.addEventListener('mouseleave', () => {
      game.mouse.active = false;
    });

    dom.canvas.addEventListener('click', (e) => {
      if (game.state !== 'PLAYING') return;
      const pt = getCanvasCoords(e.clientX, e.clientY);
      throwAt(pt.x, pt.y);
    });

    dom.canvas.addEventListener('contextmenu', (e) => {
      if (game.state !== 'PLAYING') return;
      e.preventDefault();
      const prevTool = game.toolIdx;
      game.toolIdx = 3; // 樹果誘餌
      const pt = getCanvasCoords(e.clientX, e.clientY);
      throwAt(pt.x, pt.y);
      game.toolIdx = prevTool;
      updateHudDom();
    });

    dom.battleOverlay.addEventListener('click', (e) => {
      const styleBtn = e.target.closest('[data-battle-style]');
      if (styleBtn && game.battle && !game.battle.turnBusy) {
        game.battle.style = styleBtn.dataset.battleStyle;
        game.battle.queue = buildTurnPreview(game.battle.partner, game.battle.wild.poke, game.battle.style);
        renderBattleOverlay();
        return;
      }
      const moveBtn = e.target.closest('[data-battle-move]');
      if (moveBtn) {
        executeBattleMove(Number(moveBtn.dataset.battleMove));
        return;
      }
      const catchBtn = e.target.closest('[data-battle-catch]');
      if (catchBtn) {
        attemptBattleCapture(Number(catchBtn.dataset.battleCatch));
        return;
      }
      if (e.target.closest('[data-battle-flee]')) {
        exitBattleToField();
      }
    });

    dom.summaryList.addEventListener('click', (e) => {
      const collectBtn = e.target.closest('[data-legends-collect]');
      if (!collectBtn) return;
      const pid = Number(collectBtn.dataset.legendsCollect);
      if (window.PokemonAppActions && typeof window.PokemonAppActions.addFavorite === 'function') {
        window.PokemonAppActions.addFavorite(pid);
        collectBtn.textContent = '✓ 已收錄至圖鑑收藏';
        collectBtn.disabled = true;
      }
    });

    // 手機／平板虛擬方向鍵
    if (dom.touchPad) {
      const setTouchDir = (dir) => {
        if (dir === 'up') game.touchVec = { x: 0, y: -1 };
        else if (dir === 'down') game.touchVec = { x: 0, y: 1 };
        else if (dir === 'left') game.touchVec = { x: -1, y: 0 };
        else if (dir === 'right') game.touchVec = { x: 1, y: 0 };
        else game.touchVec = { x: 0, y: 0 };
      };
      dom.touchPad.addEventListener('pointerdown', (e) => {
        const btn = e.target.closest('[data-dir]');
        if (btn) setTouchDir(btn.dataset.dir);
      });
      const clearDir = () => { game.touchVec = { x: 0, y: 0 }; };
      dom.touchPad.addEventListener('pointerup', clearDir);
      dom.touchPad.addEventListener('pointercancel', clearDir);
      dom.touchPad.addEventListener('pointerleave', clearDir);
    }

    document.addEventListener('keydown', (e) => {
      if (!dom.view || !dom.view.classList.contains('is-active')) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;

      game.keys.add(e.code);

      if (game.state === 'PLAYING') {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'Space') {
          triggerDash();
        } else if (e.code === 'Digit1') {
          game.toolIdx = 0; updateHudDom();
        } else if (e.code === 'Digit2') {
          game.toolIdx = 1; updateHudDom();
        } else if (e.code === 'Digit3') {
          game.toolIdx = 2; updateHudDom();
        } else if (e.code === 'Digit4' || e.code === 'KeyE') {
          game.toolIdx = 3; updateHudDom();
        } else if (e.code === 'KeyR') {
          const target = findNearestEngageableWild();
          if (target) startBattleWithWild(target);
        }
      }
    });

    document.addEventListener('keyup', (e) => {
      game.keys.delete(e.code);
    });
  }

  function onViewEnter() {
    renderTitleSelectors();
    if (game.state === 'TITLE_MENU') {
      buildTerrain(game.zoneId);
      renderFieldCanvas();
    } else if (game.state === 'PLAYING' || game.state === 'BATTLE') {
      startLoop();
    }
  }

  function onViewLeave() {
    game.keys.clear();
    stopLoop();
  }

  window.PokemonLegendsGame = {
    onViewEnter,
    onViewLeave
  };

  buildTerrain(game.zoneId);
  renderTitleSelectors();
  renderFieldCanvas();
  bindEvents();
})();
