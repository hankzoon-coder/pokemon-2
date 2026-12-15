// 寶可夢生態圖鑑資料庫 — 單頁式應用程式主程式 (純 JavaScript)
(function () {
  'use strict';

  const DB = window.POKEMON_DB || [];
  const DB_MAP = new Map(DB.map((p) => [p.id, p]));
  const TYPES = window.POKEMON_TYPES || [];
  const TYPE_MAP = window.TYPE_MAP || {};

  const GENERATIONS = [
    { id: 'all', label: '全部世代' },
    { id: 1, label: '1 · 關都' },
    { id: 2, label: '2 · 城都' },
    { id: 3, label: '3 · 豐緣' },
    { id: 4, label: '4 · 神奧' },
    { id: 5, label: '5 · 合眾' },
    { id: 6, label: '6 · 卡洛斯' },
    { id: 7, label: '7 · 阿羅拉' },
    { id: 8, label: '8 · 伽勒爾' },
    { id: 9, label: '9 · 帕底亞' }
  ];

  const RARITY_LABELS = {
    standard: '一般',
    pseudo: '準傳說',
    legendary: '傳說',
    mythical: '幻之寶可夢'
  };

  const STAT_LABELS = [
    { key: 'hp', label: 'HP' },
    { key: 'atk', label: '攻擊' },
    { key: 'def', label: '防禦' },
    { key: 'spa', label: '特攻' },
    { key: 'spd', label: '特防' },
    { key: 'spe', label: '速度' }
  ];

  const TEAM_BALLS = [
    './images/items/poke-ball.png',
    './images/items/great-ball.png',
    './images/items/ultra-ball.png',
    './images/items/premier-ball.png',
    './images/items/luxury-ball.png',
    './images/items/master-ball.png'
  ];

  const COMPARE_COLORS = ['#C83E37', '#2F7ED8', '#469A4A'];

  const STORAGE_KEYS = {
    theme: 'pokedex_theme',
    favorites: 'pokedex_favorites',
    team: 'pokedex_team',
    compare: 'pokedex_compare'
  };

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJsonStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  const state = {
    route: 'pokedex',
    search: '',
    generation: 'all',
    selectedType: 'all',
    rarity: 'all',
    sort: 'id-asc',
    calcType1: 'fire',
    calcType2: 'flying',
    favorites: loadJsonStorage(STORAGE_KEYS.favorites, [25, 133, 448]),
    team: loadJsonStorage(STORAGE_KEYS.team, [6, 9, 25, 448]),
    compareIds: loadJsonStorage(STORAGE_KEYS.compare, [6, 9, 3]),
    modalPokemonId: null,
    modalShiny: false,
    filteredList: DB.slice()
  };

  // Validate persisted IDs against DB
  state.favorites = state.favorites.filter((id) => DB_MAP.has(id));
  state.team = state.team.filter((id) => DB_MAP.has(id)).slice(0, 6);
  state.compareIds = state.compareIds.filter((id) => DB_MAP.has(id)).slice(0, 3);
  if (state.compareIds.length === 0 && DB.length >= 3) {
    state.compareIds = [DB[0].id, DB[1].id, DB[2].id];
  }

  // DOM References
  const els = {
    navLinks: document.querySelectorAll('.nav-link'),
    views: {
      pokedex: document.getElementById('view-pokedex'),
      types: document.getElementById('view-types'),
      compare: document.getElementById('view-compare'),
      favorites: document.getElementById('view-favorites')
    },
    randomBtn: document.getElementById('random-explore-btn'),
    themeBtn: document.getElementById('theme-toggle-btn'),
    resetTopBtn: document.getElementById('reset-filters-top-btn'),
    metricTotal: document.getElementById('metric-total-count'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    raritySelect: document.getElementById('rarity-select'),
    sortSelect: document.getElementById('sort-select'),
    genFilters: document.getElementById('generation-filters'),
    typeFilters: document.getElementById('type-filters'),
    resultsSummary: document.getElementById('results-summary'),
    compareTrayText: document.getElementById('compare-tray-text'),
    pokemonGrid: document.getElementById('pokemon-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    calcType1: document.getElementById('calc-type-1'),
    calcType2: document.getElementById('calc-type-2'),
    calcResultsPanel: document.getElementById('calc-results-panel'),
    matrixTable: document.getElementById('type-matrix-table'),
    matrixReadout: document.getElementById('matrix-readout'),
    compareSelectorsGrid: document.getElementById('compare-selectors-grid'),
    radarChartContainer: document.getElementById('radar-chart-container'),
    radarLegend: document.getElementById('radar-legend'),
    compareTableContainer: document.getElementById('compare-table-container'),
    teamSlotsGrid: document.getElementById('team-slots-grid'),
    teamCoveragePanel: document.getElementById('team-coverage-panel'),
    clearTeamBtn: document.getElementById('clear-team-btn'),
    favoritesCountNum: document.getElementById('favorites-count-num'),
    favoritesGrid: document.getElementById('favorites-grid'),
    favoritesEmpty: document.getElementById('favorites-empty'),
    modal: document.getElementById('pokemon-modal'),
    modalBody: document.getElementById('modal-body'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalPrevBtn: document.getElementById('modal-prev-btn'),
    modalNextBtn: document.getElementById('modal-next-btn')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTypeItem(typeKey) {
    const t = TYPE_MAP[typeKey];
    if (!t) return '';
    return `<span class="inline-type-item"><span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)}</span>`;
  }

  function heartSvg(filled) {
    if (filled) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    els.themeBtn.textContent = isDark ? '淺色主題' : '深色主題';
    els.themeBtn.setAttribute('aria-pressed', String(isDark));
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }

  function initTheme() {
    let saved = 'light';
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    } catch {
      saved = 'light';
    }
    applyTheme(saved);
  }

  // SPA Hash Router
  function handleHashChange() {
    const rawHash = window.location.hash || '#/pokedex';
    const clean = rawHash.replace(/^#\/?/, '');
    const parts = clean.split('/');
    const head = parts[0] || 'pokedex';

    if (head === 'pokemon' && parts[1]) {
      const id = Number(parts[1]);
      if (DB_MAP.has(id)) {
        switchRoute('pokedex', false);
        openModal(id, false);
        return;
      }
    }

    const validRoutes = ['pokedex', 'types', 'compare', 'favorites'];
    const targetRoute = validRoutes.includes(head) ? head : 'pokedex';
    switchRoute(targetRoute, false);
  }

  function switchRoute(route, updateHash = true) {
    state.route = route;
    if (updateHash) {
      window.location.hash = `#/${route}`;
    }

    for (const [key, section] of Object.entries(els.views)) {
      section.classList.toggle('is-active', key === route);
    }

    els.navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.route === route);
    });

    if (route === 'types') {
      renderTypeCalculator();
    } else if (route === 'compare') {
      renderCompareView();
    } else if (route === 'favorites') {
      renderFavoritesView();
    }
  }

  // Filter & Grid Rendering (Pokedex View)
  function renderGenerationFilters() {
    els.genFilters.innerHTML = GENERATIONS.map((gen) => {
      const active = String(state.generation) === String(gen.id) ? 'is-active' : '';
      return `<button type="button" class="seg-btn ${active}" data-gen="${gen.id}">${escapeHtml(gen.label)}</button>`;
    }).join('');
  }

  function renderTypeFilters() {
    const allBtn = `<button type="button" class="type-filter-btn ${state.selectedType === 'all' ? 'is-active' : ''}" data-type="all">全部屬性</button>`;
    const typeBtns = TYPES.map((t) => {
      const active = state.selectedType === t.key ? 'is-active' : '';
      return `<button type="button" class="type-filter-btn ${active}" data-type="${t.key}">
        <span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)}
      </button>`;
    }).join('');
    els.typeFilters.innerHTML = allBtn + typeBtns;
  }

  function computeFilteredList() {
    const q = state.search.trim().toLowerCase();
    const list = DB.filter((p) => {
      if (state.generation !== 'all' && p.generation !== Number(state.generation)) {
        return false;
      }
      if (state.selectedType !== 'all' && !p.types.includes(state.selectedType)) {
        return false;
      }
      if (state.rarity !== 'all' && p.rarity !== state.rarity) {
        return false;
      }
      if (q) {
        const cleanQ = q.replace(/^#/, '');
        const matchName = p.name.toLowerCase().includes(q)
          || p.nameEn.toLowerCase().includes(q)
          || p.nameJa.toLowerCase().includes(q)
          || p.genus.toLowerCase().includes(q);
        const matchId = String(p.id).includes(cleanQ) || p.paddedId.toLowerCase().includes(q);
        const matchAbility = p.abilities.some((ab) => ab.name.toLowerCase().includes(q));
        if (!matchName && !matchId && !matchAbility) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      switch (state.sort) {
        case 'id-desc':
          return b.id - a.id;
        case 'total-desc':
          return b.stats.total - a.stats.total || a.id - b.id;
        case 'hp-desc':
          return b.stats.hp - a.stats.hp || a.id - b.id;
        case 'atk-desc':
          return b.stats.atk - a.stats.atk || a.id - b.id;
        case 'spa-desc':
          return b.stats.spa - a.stats.spa || a.id - b.id;
        case 'spe-desc':
          return b.stats.spe - a.stats.spe || a.id - b.id;
        case 'weight-desc':
          return b.weight - a.weight || a.id - b.id;
        case 'id-asc':
        default:
          return a.id - b.id;
      }
    });

    state.filteredList = list;
  }

  function createPokemonCardHtml(p) {
    const isFav = state.favorites.includes(p.id);
    const isCompared = state.compareIds.includes(p.id);
    const rarityLabel = p.rarity !== 'standard' ? RARITY_LABELS[p.rarity] : '';

    return `
      <article class="pokemon-card" data-id="${p.id}" tabindex="0" role="button" aria-label="檢視 ${escapeHtml(p.name)} 圖鑑資料">
        <div class="card-top-row">
          <div class="card-meta-line">
            <span class="card-number">${escapeHtml(p.paddedId)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(p.region)}</span>
          </div>
          <button
            type="button"
            class="fav-icon-btn ${isFav ? 'is-favorited' : ''}"
            data-action="toggle-fav"
            data-id="${p.id}"
            aria-label="${isFav ? '取消收藏' : '加入收藏'} ${escapeHtml(p.name)}"
            aria-pressed="${isFav}"
          >
            ${heartSvg(isFav)}
          </button>
        </div>

        <div class="card-artwork-stage">
          <img
            src="${escapeHtml(p.image)}"
            alt="${escapeHtml(p.name)} 官方立繪"
            class="card-artwork"
            loading="lazy"
            referrerpolicy="no-referrer"
            onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden');"
          />
          <div class="artwork-fallback hidden">
            <span>${escapeHtml(p.paddedId)}</span>
            <span>${escapeHtml(p.name)}</span>
          </div>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h2 class="card-name">${escapeHtml(p.name)}</h2>
            ${rarityLabel ? `<span class="card-rarity-label">${escapeHtml(rarityLabel)}</span>` : ''}
          </div>
          <p class="card-subname">${escapeHtml(p.nameEn)} · ${escapeHtml(p.genus)}</p>
          <div class="card-types-inline">
            ${p.types.map((t) => renderTypeItem(t)).join('<span aria-hidden="true">·</span>')}
          </div>
        </div>

        <div class="card-footer-row">
          <span class="card-stat-total">種族值 ${p.stats.total} · ${p.height}m</span>
          <button
            type="button"
            class="card-compare-btn ${isCompared ? 'is-selected' : ''}"
            data-action="toggle-compare"
            data-id="${p.id}"
          >
            ${isCompared ? '✓ 已選對比' : '+ 加入對比'}
          </button>
        </div>
      </article>
    `;
  }

  function renderPokedexGrid() {
    computeFilteredList();
    const list = state.filteredList;

    els.metricTotal.textContent = String(DB.length);
    els.resultsSummary.textContent = `正在顯示 ${list.length} / ${DB.length} 隻寶可夢`;
    els.compareTrayText.textContent = `對比清單：已選 ${state.compareIds.length} / 3 隻`;

    if (list.length === 0) {
      els.pokemonGrid.innerHTML = '';
      els.emptyState.classList.remove('hidden');
    } else {
      els.emptyState.classList.add('hidden');
      els.pokemonGrid.innerHTML = list.map(createPokemonCardHtml).join('');
    }
  }

  function resetAllFilters() {
    state.search = '';
    state.generation = 'all';
    state.selectedType = 'all';
    state.rarity = 'all';
    state.sort = 'id-asc';

    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    els.raritySelect.value = 'all';
    els.sortSelect.value = 'id-asc';

    renderGenerationFilters();
    renderTypeFilters();
    renderPokedexGrid();
  }

  // Favorites, Team & Compare Mutations
  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
    } else {
      state.favorites.push(id);
    }
    saveJsonStorage(STORAGE_KEYS.favorites, state.favorites);
    renderPokedexGrid();
    if (state.route === 'favorites') renderFavoritesView();
    if (state.modalPokemonId === id) renderModalBody(id);
  }

  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx >= 0) {
      if (state.compareIds.length > 1) {
        state.compareIds.splice(idx, 1);
      }
    } else {
      if (state.compareIds.length >= 3) {
        state.compareIds.shift();
      }
      state.compareIds.push(id);
    }
    saveJsonStorage(STORAGE_KEYS.compare, state.compareIds);
    renderPokedexGrid();
    if (state.route === 'compare') renderCompareView();
    if (state.modalPokemonId === id) renderModalBody(id);
  }

  function toggleTeamMember(id) {
    const idx = state.team.indexOf(id);
    if (idx >= 0) {
      state.team.splice(idx, 1);
    } else {
      if (state.team.length >= 6) {
        state.team.shift();
      }
      state.team.push(id);
    }
    saveJsonStorage(STORAGE_KEYS.team, state.team);
    if (state.route === 'favorites') renderFavoritesView();
    if (state.modalPokemonId === id) renderModalBody(id);
  }

  // Type Calculator & 18x18 Matrix View
  function renderTypeCalculator() {
    els.calcType1.innerHTML = TYPES.map((t) => {
      const active = state.calcType1 === t.key ? 'is-active' : '';
      return `<button type="button" class="type-filter-btn ${active}" data-calc-slot="1" data-type="${t.key}">
        <span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)}
      </button>`;
    }).join('');

    const noneBtn = `<button type="button" class="type-filter-btn ${!state.calcType2 ? 'is-active' : ''}" data-calc-slot="2" data-type="">無（單屬性）</button>`;
    els.calcType2.innerHTML = noneBtn + TYPES.map((t) => {
      const active = state.calcType2 === t.key ? 'is-active' : '';
      const disabled = t.key === state.calcType1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : '';
      return `<button type="button" class="type-filter-btn ${active}" data-calc-slot="2" data-type="${t.key}" ${disabled}>
        <span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)}
      </button>`;
    }).join('');

    const activeTypes = [state.calcType1];
    if (state.calcType2 && state.calcType2 !== state.calcType1) {
      activeTypes.push(state.calcType2);
    }
    const profile = window.getDefensiveProfile(activeTypes);

    const matchingExamples = DB.filter((p) => {
      if (activeTypes.length === 1) {
        return p.types.length === 1 && p.types[0] === activeTypes[0];
      }
      return p.types.length === 2 && p.types.includes(activeTypes[0]) && p.types.includes(activeTypes[1]);
    }).slice(0, 6);

    const tiers = [
      { label: '4× 致命弱點', list: profile.x4, cls: 'is-weak' },
      { label: '2× 弱點', list: profile.x2, cls: 'is-weak' },
      { label: '½ 抗性減半', list: profile.x05, cls: 'is-resist' },
      { label: '¼ 極強抗性', list: profile.x025, cls: 'is-resist' },
      { label: '0× 完全無效', list: profile.x0, cls: 'is-immune' },
      { label: '1× 一般傷害', list: profile.x1, cls: '' }
    ].filter((tier) => tier.list.length > 0);

    els.calcResultsPanel.innerHTML = `
      <div class="calc-target-header">
        <h3 class="calc-target-title">防禦屬性組合分析</h3>
        <div class="card-types-inline">
          ${activeTypes.map((t) => renderTypeItem(t)).join('<span aria-hidden="true">·</span>')}
        </div>
      </div>
      <div class="calc-tier-list">
        ${tiers.map((tier) => `
          <div class="calc-tier-row">
            <span class="tier-label ${tier.cls}">${tier.label}</span>
            <div class="tier-types-wrap">
              ${tier.list.map((t) => `
                <span class="type-chip-inline">
                  <span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)}
                </span>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="calc-examples-row">
        <p class="calc-examples-label">資料庫中擁有此屬性組合的代表寶可夢：</p>
        <div class="calc-examples-list">
          ${matchingExamples.length
            ? matchingExamples.map((p) => `
              <button type="button" class="example-poke-btn" data-open-id="${p.id}">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
                <span>${escapeHtml(p.name)}</span>
              </button>
            `).join('')
            : '<span class="card-subname">資料庫暫無完全符合此雙屬性的收錄物種</span>'}
        </div>
      </div>
    `;

    renderTypeMatrix();
  }

  function renderTypeMatrix() {
    const headerCells = TYPES.map((def) => `<th scope="col" title="${escapeHtml(def.name)}">${escapeHtml(def.name.slice(0, 2))}</th>`).join('');
    const rows = TYPES.map((atk) => {
      const cells = TYPES.map((def) => {
        const mult = window.getTypeMultiplier(atk.key, [def.key]);
        let cls = 'mult-1';
        let label = '';
        if (mult === 2) {
          cls = 'mult-2';
          label = '2×';
        } else if (mult === 0.5) {
          cls = 'mult-05';
          label = '½';
        } else if (mult === 0) {
          cls = 'mult-0';
          label = '0';
        }
        return `<td class="matrix-cell ${cls}" data-atk="${atk.key}" data-def="${def.key}" data-mult="${mult}">${label}</td>`;
      }).join('');

      return `
        <tr>
          <th scope="row" class="row-header">
            <span class="inline-type-item"><span class="type-swatch" style="background-color:${atk.color}"></span>${escapeHtml(atk.name)}</span>
          </th>
          ${cells}
        </tr>
      `;
    }).join('');

    els.matrixTable.innerHTML = `
      <thead>
        <tr>
          <th class="corner-cell">攻 ↓ / 防 →</th>
          ${headerCells}
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    `;
  }

  // Compare View & SVG Radar Chart
  function renderCompareView() {
    const optionsHtml = DB.map((p) => `<option value="${p.id}">${escapeHtml(p.paddedId)} ${escapeHtml(p.name)}</option>`).join('');

    els.compareSelectorsGrid.innerHTML = [0, 1, 2].map((slotIdx) => {
      const currentId = state.compareIds[slotIdx] || DB[slotIdx]?.id || DB[0].id;
      const poke = DB_MAP.get(currentId);
      const color = COMPARE_COLORS[slotIdx];

      return `
        <div class="compare-slot-card">
          <div class="compare-slot-top">
            <span class="compare-slot-label">對比欄位 ${slotIdx + 1}</span>
            <span class="radar-legend-line" style="background-color:${color}"></span>
          </div>
          <select class="compare-select" data-compare-slot="${slotIdx}" aria-label="選擇對比欄位 ${slotIdx + 1} 寶可夢">
            ${optionsHtml.replace(`value="${currentId}"`, `value="${currentId}" selected`)}
          </select>
          ${poke ? `
            <div class="compare-preview-mini">
              <img src="${escapeHtml(poke.image)}" alt="${escapeHtml(poke.name)}" referrerpolicy="no-referrer" />
              <div class="compare-preview-info">
                <h3>${escapeHtml(poke.name)}</h3>
                <p>${poke.types.map((t) => TYPE_MAP[t]?.name).join(' · ')} · 種族值 ${poke.stats.total}</p>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const selectedPokemon = state.compareIds.map((id) => DB_MAP.get(id)).filter(Boolean);
    renderRadarChart(selectedPokemon);
    renderCompareTable(selectedPokemon);
  }

  function renderRadarChart(pokemonList) {
    const size = 320;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 112;
    const maxStat = 180;
    const rings = [60, 120, 180];

    const angles = STAT_LABELS.map((_, idx) => (-Math.PI / 2) + (idx * 2 * Math.PI) / 6);

    function pointAt(angle, ratio) {
      const r = maxR * Math.min(ratio, 1.05);
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    }

    const ringPolygons = rings.map((val) => {
      const pts = angles.map((a) => pointAt(a, val / maxStat).map((n) => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />`;
    }).join('');

    const axisLines = angles.map((a, idx) => {
      const [x2, y2] = pointAt(a, 1);
      const [lx, ly] = pointAt(a, 1.19);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-secondary)" font-size="12" font-weight="600">${STAT_LABELS[idx].label}</text>
      `;
    }).join('');

    const dataPolygons = pokemonList.map((poke, idx) => {
      const color = COMPARE_COLORS[idx % COMPARE_COLORS.length];
      const pts = STAT_LABELS.map((s, sIdx) => {
        const val = poke.stats[s.key];
        return pointAt(angles[sIdx], val / maxStat).map((n) => n.toFixed(1)).join(',');
      }).join(' ');
      return `
        <polygon points="${pts}" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2.2" stroke-linejoin="round" />
      `;
    }).join('');

    els.radarChartContainer.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" width="320" height="320" role="img" aria-label="六圍種族值比較雷達圖">
        ${ringPolygons}
        ${axisLines}
        ${dataPolygons}
      </svg>
    `;

    els.radarLegend.innerHTML = pokemonList.map((poke, idx) => `
      <span class="radar-legend-item">
        <span class="radar-legend-line" style="background-color:${COMPARE_COLORS[idx]}"></span>
        <span>${escapeHtml(poke.name)}（${poke.stats.total}）</span>
      </span>
    `).join('');
  }

  function renderCompareTable(pokemonList) {
    const rows = [
      ...STAT_LABELS.map((s) => ({
        label: s.label,
        values: pokemonList.map((p) => p.stats[s.key]),
        highlightMax: true
      })),
      {
        label: '種族值總和',
        values: pokemonList.map((p) => p.stats.total),
        highlightMax: true
      },
      {
        label: '身高 (m)',
        values: pokemonList.map((p) => p.height),
        highlightMax: false
      },
      {
        label: '體重 (kg)',
        values: pokemonList.map((p) => p.weight),
        highlightMax: false
      }
    ];

    const headerCols = pokemonList.map((p) => `<th>${escapeHtml(p.name)}</th>`).join('');
    const bodyRows = rows.map((row) => {
      const maxVal = Math.max(...row.values);
      const cells = row.values.map((v) => {
        const isBest = row.highlightMax && v === maxVal && new Set(row.values).size > 1;
        return `<td class="${isBest ? 'is-best' : ''}">${v}</td>`;
      }).join('');
      return `<tr><td>${escapeHtml(row.label)}</td>${cells}</tr>`;
    }).join('');

    els.compareTableContainer.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr><th>能力項目</th>${headerCols}</tr>
        </thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  }

  // Favorites & Team View
  function renderFavoritesView() {
    // 6-slot team
    const slotsHtml = [];
    for (let i = 0; i < 6; i++) {
      const id = state.team[i];
      const poke = id ? DB_MAP.get(id) : null;
      const ballImg = TEAM_BALLS[i];

      if (poke) {
        slotsHtml.push(`
          <div class="team-slot-card">
            <img src="${ballImg}" alt="精靈球槽位 ${i + 1}" class="team-slot-ball" />
            <img src="${escapeHtml(poke.image)}" alt="${escapeHtml(poke.name)}" class="team-slot-art" data-open-id="${poke.id}" referrerpolicy="no-referrer" />
            <h3 class="team-slot-name">${escapeHtml(poke.name)}</h3>
            <span class="team-slot-types">${poke.types.map((t) => TYPE_MAP[t]?.name).join(' / ')}</span>
            <button type="button" class="team-slot-remove" data-remove-team="${poke.id}">移出隊伍</button>
          </div>
        `);
      } else {
        slotsHtml.push(`
          <div class="team-slot-card is-empty">
            <img src="${ballImg}" alt="空精靈球槽位 ${i + 1}" class="team-slot-ball" style="opacity:0.45;" />
            <span>槽位 ${i + 1}（未指派）</span>
          </div>
        `);
      }
    }
    els.teamSlotsGrid.innerHTML = slotsHtml.join('');

    // Team Defensive Coverage Analysis
    const activeTeam = state.team.map((id) => DB_MAP.get(id)).filter(Boolean);
    if (activeTeam.length === 0) {
      els.teamCoveragePanel.innerHTML = `
        <h3 class="calc-block-title">全隊屬性弱點與聯防分析</h3>
        <p class="section-desc">目前隊伍為空。點擊任一寶可夢檔案中的「加入對戰隊伍」，系統將自動計算 18 種屬性的隊伍聯防評分。</p>
      `;
    } else {
      const cells = TYPES.map((atkType) => {
        let weakCount = 0;
        let resistCount = 0;
        for (const member of activeTeam) {
          const mult = window.getTypeMultiplier(atkType.key, member.types);
          if (mult >= 2) weakCount++;
          else if (mult <= 0.5) resistCount++;
        }
        let statusCls = '';
        if (weakCount >= 3 && resistCount === 0) statusCls = 'has-danger';
        else if (resistCount >= 2 && weakCount <= 1) statusCls = 'has-safe';

        return `
          <div class="coverage-cell ${statusCls}">
            <span class="inline-type-item"><span class="type-swatch" style="background-color:${atkType.color}"></span>${escapeHtml(atkType.name)}</span>
            <span>弱 ${weakCount} / 抗 ${resistCount}</span>
          </div>
        `;
      }).join('');

      els.teamCoveragePanel.innerHTML = `
        <h3 class="calc-block-title">全隊屬性弱點與聯防分析（目前 ${activeTeam.length} 隻成員）</h3>
        <p class="matrix-hint">紅框標示「3 隻以上弱點且無人抗性」的高風險屬性；綠框代表聯防充足。</p>
        <div class="coverage-grid">${cells}</div>
      `;
    }

    // Favorites Grid
    const favList = state.favorites.map((id) => DB_MAP.get(id)).filter(Boolean);
    els.favoritesCountNum.textContent = String(favList.length);
    if (favList.length === 0) {
      els.favoritesGrid.innerHTML = '';
      els.favoritesEmpty.classList.remove('hidden');
    } else {
      els.favoritesEmpty.classList.add('hidden');
      els.favoritesGrid.innerHTML = favList.map(createPokemonCardHtml).join('');
    }
  }

  // Specimen Detail Modal
  function openModal(id, updateHash = true) {
    if (!DB_MAP.has(id)) return;
    state.modalPokemonId = id;
    state.modalShiny = false;
    if (updateHash) {
      history.replaceState(null, '', `#/pokemon/${id}`);
    }
    renderModalBody(id);
    els.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    state.modalPokemonId = null;
    els.modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#/pokemon/')) {
      history.replaceState(null, '', `#/${state.route}`);
    }
  }

  function navigateModal(delta) {
    if (state.modalPokemonId === null) return;
    const pool = state.filteredList.length ? state.filteredList : DB;
    const idx = pool.findIndex((p) => p.id === state.modalPokemonId);
    const currentIdx = idx >= 0 ? idx : DB.findIndex((p) => p.id === state.modalPokemonId);
    const list = idx >= 0 ? pool : DB;
    const nextIdx = (currentIdx + delta + list.length) % list.length;
    openModal(list[nextIdx].id);
  }

  function renderModalBody(id) {
    const p = DB_MAP.get(id);
    if (!p) return;

    const isFav = state.favorites.includes(p.id);
    const inTeam = state.team.includes(p.id);
    const inCompare = state.compareIds.includes(p.id);
    const imgSrc = state.modalShiny ? p.shinyImage : p.image;
    const defProfile = window.getDefensiveProfile(p.types);
    const weakList = [...defProfile.x4.map((t) => ({ ...t, mult: '4×' })), ...defProfile.x2.map((t) => ({ ...t, mult: '2×' }))];
    const resistList = [
      ...defProfile.x025.map((t) => ({ ...t, mult: '¼' })),
      ...defProfile.x05.map((t) => ({ ...t, mult: '½' })),
      ...defProfile.x0.map((t) => ({ ...t, mult: '0×' }))
    ];

    const evoHtml = p.evolutionStages && p.evolutionStages.length > 0
      ? p.evolutionStages.map((stage, stageIdx) => {
        const nodes = stage.map((node) => {
          const target = DB_MAP.get(node.id);
          if (!target) return '';
          const isCur = target.id === p.id ? 'is-current' : '';
          return `
            <button type="button" class="evo-node-btn ${isCur}" data-open-id="${target.id}">
              <img src="${escapeHtml(target.image)}" alt="${escapeHtml(target.name)}" referrerpolicy="no-referrer" />
              <span class="evo-node-name">${escapeHtml(target.name)}</span>
              ${node.trigger ? `<span class="evo-node-trigger">${escapeHtml(node.trigger)}</span>` : '<span class="evo-node-trigger">初始型態</span>'}
            </button>
          `;
        }).join('');
        return (stageIdx > 0 ? '<span class="evo-arrow" aria-hidden="true">→</span>' : '') + `<div class="evo-stage-group">${nodes}</div>`;
      }).join('')
      : '';

    els.modalBody.innerHTML = `
      <div class="modal-hero-grid">
        <div class="modal-stage">
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(p.name)} ${state.modalShiny ? '異色型態' : '一般型態'}"
            class="modal-artwork"
            referrerpolicy="no-referrer"
          />
          <button type="button" id="modal-shiny-btn" class="shiny-toggle-btn ${state.modalShiny ? 'is-shiny' : ''}">
            ${state.modalShiny ? '✦ 異色型態（切換一般）' : '✦ 切換異色（色違）型態'}
          </button>
        </div>

        <div>
          <p class="modal-id-line">
            <span class="card-number">${escapeHtml(p.paddedId)}</span>
            <span aria-hidden="true">·</span>
            <span>第 ${p.generation} 世代（${escapeHtml(p.region)}）</span>
            ${p.rarity !== 'standard' ? `<span aria-hidden="true">·</span><span class="card-rarity-label">${escapeHtml(RARITY_LABELS[p.rarity])}</span>` : ''}
          </p>
          <h2 id="modal-pokemon-name" class="modal-name">${escapeHtml(p.name)}</h2>
          <p class="modal-subnames">${escapeHtml(p.nameEn)} · ${escapeHtml(p.nameJa)} · ${escapeHtml(p.genus)}</p>

          <div class="card-types-inline" style="margin-bottom: 1rem;">
            ${p.types.map((t) => renderTypeItem(t)).join('<span aria-hidden="true">·</span>')}
          </div>

          <p class="modal-flavor">${escapeHtml(p.flavorText)}</p>

          <div class="modal-actions-row">
            <button type="button" class="primary-cta" data-modal-action="team">
              ${inTeam ? '✓ 已在對戰隊伍（移出）' : '+ 加入對戰隊伍'}
            </button>
            <button type="button" class="utility-btn" data-modal-action="fav">
              ${isFav ? '♥ 已收藏圖鑑' : '♡ 加入個人收藏'}
            </button>
            <button type="button" class="utility-btn" data-modal-action="compare">
              ${inCompare ? '✓ 已在能力對比清單' : '+ 加入能力對比'}
            </button>
          </div>

          <dl class="profile-dl">
            <div class="profile-dl-item">
              <dt>身高 / 體重</dt>
              <dd>${p.height} m / ${p.weight} kg</dd>
            </div>
            <div class="profile-dl-item">
              <dt>蛋群分類</dt>
              <dd>${escapeHtml(p.eggGroups.join('、'))}</dd>
            </div>
            <div class="profile-dl-item">
              <dt>基礎捕獲率</dt>
              <dd>${p.captureRate} / 255</dd>
            </div>
            <div class="profile-dl-item">
              <dt>初始親密度</dt>
              <dd>${p.baseHappiness}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="modal-two-col">
        <div>
          <h3 class="calc-block-title">基礎能力種族值</h3>
          <div class="stat-bars-list">
            ${STAT_LABELS.map((s) => {
              const val = p.stats[s.key];
              const pct = Math.min(100, Math.round((val / 180) * 100));
              return `
                <div class="stat-bar-row">
                  <span class="stat-bar-label">${s.label}</span>
                  <span class="stat-bar-val">${val}</span>
                  <div class="stat-bar-track">
                    <div class="stat-bar-fill" style="width:${pct}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="stat-total-summary">
            <span>種族值總和（BST）</span>
            <span>${p.stats.total}</span>
          </div>
        </div>

        <div>
          <h3 class="calc-block-title">特性與屬性弱點</h3>
          <div class="ability-list" style="margin-bottom:1.25rem;">
            ${p.abilities.map((ab) => `
              <div class="ability-item">
                <p class="ability-title">${escapeHtml(ab.name)}${ab.isHidden ? '<span class="ability-hidden-tag">隱藏特性</span>' : ''}</p>
                <p class="ability-desc">${escapeHtml(ab.desc || '此特性於對戰中提供特殊被動效果。')}</p>
              </div>
            `).join('')}
          </div>

          <div class="calc-tier-list">
            <div class="calc-tier-row">
              <span class="tier-label is-weak">弱點傷害</span>
              <div class="tier-types-wrap">
                ${weakList.map((t) => `<span class="type-chip-inline"><span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)} ${t.mult}</span>`).join('')}
              </div>
            </div>
            <div class="calc-tier-row">
              <span class="tier-label is-resist">抗性 / 無效</span>
              <div class="tier-types-wrap">
                ${resistList.map((t) => `<span class="type-chip-inline"><span class="type-swatch" style="background-color:${t.color}"></span>${escapeHtml(t.name)} ${t.mult}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      ${evoHtml ? `
        <div class="evo-section">
          <h3 class="calc-block-title">進化脈絡圖譜</h3>
          <div class="evo-chain-row">${evoHtml}</div>
        </div>
      ` : ''}
    `;
  }

  // Event Binding
  function bindEvents() {
    window.addEventListener('hashchange', handleHashChange);

    els.themeBtn.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
    });

    els.randomBtn.addEventListener('click', () => {
      if (!DB.length) return;
      const randomPoke = DB[Math.floor(Math.random() * DB.length)];
      openModal(randomPoke.id);
    });

    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      els.clearSearchBtn.classList.toggle('hidden', !state.search);
      renderPokedexGrid();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.search = '';
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      renderPokedexGrid();
      els.searchInput.focus();
    });

    els.raritySelect.addEventListener('change', (e) => {
      state.rarity = e.target.value;
      renderPokedexGrid();
    });

    els.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderPokedexGrid();
    });

    els.genFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gen]');
      if (!btn) return;
      state.generation = btn.dataset.gen;
      renderGenerationFilters();
      renderPokedexGrid();
    });

    els.typeFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-type]');
      if (!btn) return;
      state.selectedType = btn.dataset.type;
      renderTypeFilters();
      renderPokedexGrid();
    });

    els.resetTopBtn.addEventListener('click', resetAllFilters);
    els.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Delegated card grid clicks (both main pokedex grid & favorites grid)
    function handleGridClick(e) {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const id = Number(actionBtn.dataset.id);
        if (actionBtn.dataset.action === 'toggle-fav') {
          toggleFavorite(id);
        } else if (actionBtn.dataset.action === 'toggle-compare') {
          toggleCompare(id);
        }
        return;
      }

      const card = e.target.closest('.pokemon-card');
      if (card) {
        openModal(Number(card.dataset.id));
      }
    }

    function handleGridKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.pokemon-card');
        if (card && !e.target.closest('button')) {
          e.preventDefault();
          openModal(Number(card.dataset.id));
        }
      }
    }

    els.pokemonGrid.addEventListener('click', handleGridClick);
    els.pokemonGrid.addEventListener('keydown', handleGridKeydown);
    els.favoritesGrid.addEventListener('click', handleGridClick);
    els.favoritesGrid.addEventListener('keydown', handleGridKeydown);

    // Type calculator events
    els.views.types.addEventListener('click', (e) => {
      const calcBtn = e.target.closest('[data-calc-slot]');
      if (calcBtn) {
        const slot = calcBtn.dataset.calcSlot;
        const typeKey = calcBtn.dataset.type;
        if (slot === '1') {
          state.calcType1 = typeKey;
          if (state.calcType2 === typeKey) state.calcType2 = '';
        } else {
          state.calcType2 = typeKey;
        }
        renderTypeCalculator();
        return;
      }

      const openBtn = e.target.closest('[data-open-id]');
      if (openBtn) {
        openModal(Number(openBtn.dataset.openId));
        return;
      }

      const cell = e.target.closest('.matrix-cell');
      if (cell) {
        updateMatrixReadout(cell);
      }
    });

    els.matrixTable.addEventListener('mouseover', (e) => {
      const cell = e.target.closest('.matrix-cell');
      if (cell) updateMatrixReadout(cell);
    });

    // Compare view events
    els.compareSelectorsGrid.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-compare-slot]');
      if (!sel) return;
      const slot = Number(sel.dataset.compareSlot);
      state.compareIds[slot] = Number(sel.value);
      saveJsonStorage(STORAGE_KEYS.compare, state.compareIds);
      renderCompareView();
      renderPokedexGrid();
    });

    // Favorites & Team events
    els.clearTeamBtn.addEventListener('click', () => {
      state.team = [];
      saveJsonStorage(STORAGE_KEYS.team, state.team);
      renderFavoritesView();
    });

    els.teamSlotsGrid.addEventListener('click', (e) => {
      const rmBtn = e.target.closest('[data-remove-team]');
      if (rmBtn) {
        toggleTeamMember(Number(rmBtn.dataset.removeTeam));
        return;
      }
      const openEl = e.target.closest('[data-open-id]');
      if (openEl) {
        openModal(Number(openEl.dataset.openId));
      }
    });

    // Modal events
    els.modalCloseBtn.addEventListener('click', closeModal);
    els.modalPrevBtn.addEventListener('click', () => navigateModal(-1));
    els.modalNextBtn.addEventListener('click', () => navigateModal(1));
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeModal();
    });

    els.modalBody.addEventListener('click', (e) => {
      if (e.target.id === 'modal-shiny-btn') {
        state.modalShiny = !state.modalShiny;
        renderModalBody(state.modalPokemonId);
        return;
      }
      const mAction = e.target.closest('[data-modal-action]');
      if (mAction) {
        const act = mAction.dataset.modalAction;
        if (act === 'fav') toggleFavorite(state.modalPokemonId);
        else if (act === 'team') toggleTeamMember(state.modalPokemonId);
        else if (act === 'compare') toggleCompare(state.modalPokemonId);
        return;
      }
      const openBtn = e.target.closest('[data-open-id]');
      if (openBtn) {
        openModal(Number(openBtn.dataset.openId));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (state.modalPokemonId === null) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') navigateModal(-1);
      else if (e.key === 'ArrowRight') navigateModal(1);
    });
  }

  function updateMatrixReadout(cell) {
    els.matrixTable.querySelectorAll('.matrix-cell.is-highlighted').forEach((el) => {
      el.classList.remove('is-highlighted');
    });
    cell.classList.add('is-highlighted');

    const atkName = TYPE_MAP[cell.dataset.atk]?.name || '';
    const defName = TYPE_MAP[cell.dataset.def]?.name || '';
    const mult = Number(cell.dataset.mult);
    let desc = '造成一般傷害 (1×)';
    if (mult === 2) desc = '效果絕佳 (2× 傷害)';
    else if (mult === 0.5) desc = '效果不好 (0.5× 傷害)';
    else if (mult === 0) desc = '沒有效果 (0× 免疫)';

    els.matrixReadout.textContent = `【${atkName}屬性】攻擊【${defName}屬性】→ ${desc}`;
  }

  // Initialization
  function init() {
    initTheme();
    renderGenerationFilters();
    renderTypeFilters();
    renderPokedexGrid();
    bindEvents();
    handleHashChange();
  }

  init();
})();
