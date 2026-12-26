// 寶可夢生態圖鑑資料庫 — 單頁式應用程式主程式 (純 JavaScript)
(function () {
  'use strict';

  const DB = window.POKEMON_DB || [];
  const DB_MAP = new Map(DB.map((p) => [p.id, p]));
  const GK_DB = window.GK_DB || [];
  const GK_MAP = new Map(GK_DB.map((g) => [g.id, g]));
  const CARDS_DB = window.HOT_CARDS_DB || [];
  const CARDS_MAP = new Map(CARDS_DB.map((c) => [c.id, c]));
  const EVENTS_DB = window.POKEMON_EVENTS_DB || [];
  const EVENTS_MAP = new Map(EVENTS_DB.map((e) => [e.id, e]));
  const USD_RATE = window.USD_TO_TWD || 32.5;
  const TYPES = window.POKEMON_TYPES || [];
  const TYPE_MAP = window.TYPE_MAP || {};

  const CARD_CATEGORIES = [
    { id: 'all', label: '全部熱門卡' },
    { id: 'eevee', label: '伊布家族（稜鏡進化）' },
    { id: 'rivals', label: '宿敵與火箭隊 (SV10)' },
    { id: 'swsh', label: '劍盾異圖高價神卡' },
    { id: '151_sv', label: '151 經典 / 超電皮卡丘 / 泡泡夢幻' }
  ];

  const GK_SCALES = [
    { id: 'all', label: '全部比例' },
    { id: '1/4', label: '1/4 比例' },
    { id: '1/6', label: '1/6 比例' },
    { id: '1/8', label: '1/8 比例' },
    { id: '1/12', label: '1/12 大場景' },
    { id: '場景組', label: '微縮場景組' }
  ];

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
    compare: 'pokedex_compare',
    gkWishlist: 'pokedex_gk_wishlist',
    cardWatchlist: 'pokedex_card_watchlist',
    savedEvents: 'pokedex_saved_events'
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
    gkWishlist: loadJsonStorage(STORAGE_KEYS.gkWishlist, ['gk-charizard-inferno', 'gk-rayquaza-sky']),
    gkSearch: '',
    gkScale: 'all',
    gkStatus: 'all',
    gkSort: 'default',
    gkFilteredList: GK_DB.slice(),
    battleTab: 'types',
    marketTab: 'all',
    marketCurrency: 'USD',
    cardSearch: '',
    cardCategory: 'all',
    cardSort: 'hot',
    cardFilteredList: CARDS_DB.slice(),
    cardWatchlist: loadJsonStorage(STORAGE_KEYS.cardWatchlist, ['sv8pt5-161', 'sv8-238', 'sv4pt5-232']),
    eventMode: 'all',
    eventFilteredList: EVENTS_DB.slice(),
    savedEvents: loadJsonStorage(STORAGE_KEYS.savedEvents, ['evt-gotour-kaohsiung-2027', 'evt-kogei-taipei-2027']),
    modalPokemonId: null,
    modalShiny: false,
    modalGkId: null,
    modalGkZoomed: false,
    modalCardId: null,
    modalEventId: null,
    filteredList: DB.slice()
  };

  // Validate persisted IDs against DB
  state.favorites = state.favorites.filter((id) => DB_MAP.has(id));
  state.team = state.team.filter((id) => DB_MAP.has(id)).slice(0, 6);
  state.compareIds = state.compareIds.filter((id) => DB_MAP.has(id)).slice(0, 3);
  state.gkWishlist = state.gkWishlist.filter((id) => GK_MAP.has(id));
  state.cardWatchlist = state.cardWatchlist.filter((id) => CARDS_MAP.has(id));
  state.savedEvents = state.savedEvents.filter((id) => EVENTS_MAP.has(id));
  if (state.compareIds.length === 0 && DB.length >= 3) {
    state.compareIds = [DB[0].id, DB[1].id, DB[2].id];
  }

  // DOM References
  const els = {
    navLinks: document.querySelectorAll('.nav-link'),
    views: {
      pokedex: document.getElementById('view-pokedex'),
      legends: document.getElementById('view-legends'),
      battle: document.getElementById('view-battle'),
      gk: document.getElementById('view-gk'),
      market: document.getElementById('view-market'),
      favorites: document.getElementById('view-favorites')
    },
    battleTabTypes: document.getElementById('battle-tab-types'),
    battleTabCompare: document.getElementById('battle-tab-compare'),
    battlePanelTypes: document.getElementById('battle-panel-types'),
    battlePanelCompare: document.getElementById('battle-panel-compare'),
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
    gkTotalCount: document.getElementById('gk-total-count'),
    gkWishlistMetric: document.getElementById('gk-wishlist-metric'),
    gkResetBtn: document.getElementById('gk-reset-btn'),
    gkEmptyResetBtn: document.getElementById('gk-empty-reset-btn'),
    gkSearchInput: document.getElementById('gk-search-input'),
    gkStatusSelect: document.getElementById('gk-status-select'),
    gkSortSelect: document.getElementById('gk-sort-select'),
    gkScaleFilters: document.getElementById('gk-scale-filters'),
    gkResultsSummary: document.getElementById('gk-results-summary'),
    gkGrid: document.getElementById('gk-grid'),
    gkEmptyState: document.getElementById('gk-empty-state'),
    gkFavCountNum: document.getElementById('gk-fav-count-num'),
    gkFavoritesGrid: document.getElementById('gk-favorites-grid'),
    gkFavoritesEmpty: document.getElementById('gk-favorites-empty'),
    marketCardCount: document.getElementById('market-card-count'),
    marketWatchlistTotal: document.getElementById('market-watchlist-total'),
    marketEventCount: document.getElementById('market-event-count'),
    currencyToggleBtn: document.getElementById('currency-toggle-btn'),
    marketCardsSection: document.getElementById('market-cards-section'),
    marketEventsSection: document.getElementById('market-events-section'),
    cardSearchInput: document.getElementById('card-search-input'),
    cardSortSelect: document.getElementById('card-sort-select'),
    cardResetBtn: document.getElementById('card-reset-btn'),
    cardCategoryFilters: document.getElementById('card-category-filters'),
    cardResultsSummary: document.getElementById('card-results-summary'),
    hotCardsGrid: document.getElementById('hot-cards-grid'),
    estCardSelect: document.getElementById('est-card-select'),
    estBuyUsd: document.getElementById('est-buy-usd'),
    estGradingUsd: document.getElementById('est-grading-usd'),
    estimatorOutput: document.getElementById('estimator-output'),
    taipeiLiveClock: document.getElementById('taipei-live-clock'),
    eventModeFilters: document.getElementById('event-mode-filters'),
    eventsList: document.getElementById('events-list'),
    cardFavCountNum: document.getElementById('card-fav-count-num'),
    cardFavSumLabel: document.getElementById('card-fav-sum-label'),
    cardFavoritesGrid: document.getElementById('card-favorites-grid'),
    cardFavoritesEmpty: document.getElementById('card-favorites-empty'),
    modal: document.getElementById('pokemon-modal'),
    modalBody: document.getElementById('modal-body'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalPrevBtn: document.getElementById('modal-prev-btn'),
    modalNextBtn: document.getElementById('modal-next-btn'),
    gkModal: document.getElementById('gk-modal'),
    gkModalBody: document.getElementById('gk-modal-body'),
    gkModalCloseBtn: document.getElementById('gk-modal-close-btn'),
    gkModalPrevBtn: document.getElementById('gk-modal-prev-btn'),
    gkModalNextBtn: document.getElementById('gk-modal-next-btn'),
    cardModal: document.getElementById('card-modal'),
    cardModalBody: document.getElementById('card-modal-body'),
    cardModalCloseBtn: document.getElementById('card-modal-close-btn'),
    cardModalPrevBtn: document.getElementById('card-modal-prev-btn'),
    cardModalNextBtn: document.getElementById('card-modal-next-btn'),
    eventModal: document.getElementById('event-modal'),
    eventModalBody: document.getElementById('event-modal-body'),
    eventModalCloseBtn: document.getElementById('event-modal-close-btn'),
    eventModalPrevBtn: document.getElementById('event-modal-prev-btn'),
    eventModalNextBtn: document.getElementById('event-modal-next-btn')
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

    if (head === 'gk' && parts[1]) {
      if (GK_MAP.has(parts[1])) {
        switchRoute('gk', false);
        openGkModal(parts[1], false);
        return;
      }
    }

    if (head === 'card' && parts[1]) {
      if (CARDS_MAP.has(parts[1])) {
        switchRoute('market', false);
        openCardModal(parts[1], false);
        return;
      }
    }

    if (head === 'event' && parts[1]) {
      if (EVENTS_MAP.has(parts[1])) {
        state.marketTab = 'events';
        switchRoute('market', false);
        openEventModal(parts[1], false);
        return;
      }
    }

    if (head === 'types') {
      state.battleTab = 'types';
      switchRoute('battle', false);
      return;
    }

    if (head === 'compare') {
      state.battleTab = 'compare';
      switchRoute('battle', false);
      return;
    }

    if (head === 'events') {
      state.marketTab = 'events';
      switchRoute('market', false);
      return;
    }

    const validRoutes = ['pokedex', 'legends', 'battle', 'gk', 'market', 'favorites'];
    const targetRoute = validRoutes.includes(head) ? head : 'pokedex';
    switchRoute(targetRoute, false);
  }

  function setBattleTab(tab) {
    state.battleTab = tab;
    const isTypes = tab === 'types';
    els.battleTabTypes.classList.toggle('is-active', isTypes);
    els.battleTabCompare.classList.toggle('is-active', !isTypes);
    els.battleTabTypes.setAttribute('aria-selected', String(isTypes));
    els.battleTabCompare.setAttribute('aria-selected', String(!isTypes));
    els.battlePanelTypes.classList.toggle('hidden', !isTypes);
    els.battlePanelCompare.classList.toggle('hidden', isTypes);
    if (isTypes) renderTypeCalculator();
    else renderCompareView();
  }

  function setMarketTab(tab) {
    state.marketTab = tab;
    document.querySelectorAll('[data-market-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.marketTab === tab);
    });
    els.marketCardsSection.classList.toggle('hidden', tab === 'events');
    els.marketEventsSection.classList.toggle('hidden', tab === 'cards');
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

    if (route === 'battle') {
      setBattleTab(state.battleTab);
    } else if (route === 'gk') {
      renderGkScaleFilters();
      renderGkGrid();
    } else if (route === 'market') {
      setMarketTab(state.marketTab);
      renderMarketView();
    } else if (route === 'favorites') {
      renderFavoritesView();
    }

    if (window.PokemonLegendsGame) {
      if (route === 'legends') window.PokemonLegendsGame.onViewEnter();
      else window.PokemonLegendsGame.onViewLeave();
    }

    if (window.PokemonBgm) {
      window.PokemonBgm.syncRouteScene(route);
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

  window.PokemonAppActions = {
    addFavorite(id) {
      if (!DB_MAP.has(id)) return;
      if (!state.favorites.includes(id)) {
        state.favorites.push(id);
        saveJsonStorage(STORAGE_KEYS.favorites, state.favorites);
        renderPokedexGrid();
        if (state.route === 'favorites') renderFavoritesView();
      }
    }
  };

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

    // GK Wishlist Grid inside Favorites View
    const gkFavList = state.gkWishlist.map((id) => GK_MAP.get(id)).filter(Boolean);
    els.gkFavCountNum.textContent = String(gkFavList.length);
    if (gkFavList.length === 0) {
      els.gkFavoritesGrid.innerHTML = '';
      els.gkFavoritesEmpty.classList.remove('hidden');
    } else {
      els.gkFavoritesEmpty.classList.add('hidden');
      els.gkFavoritesGrid.innerHTML = gkFavList.map(createGkCardHtml).join('');
    }

    // Card Watchlist Grid inside Favorites View
    const cardFavList = state.cardWatchlist.map((id) => CARDS_MAP.get(id)).filter(Boolean);
    const totalUsd = cardFavList.reduce((acc, c) => acc + c.usdMarket, 0);
    els.cardFavCountNum.textContent = String(cardFavList.length);
    els.cardFavSumLabel.textContent = formatMarketPrice(totalUsd);
    if (cardFavList.length === 0) {
      els.cardFavoritesGrid.innerHTML = '';
      els.cardFavoritesEmpty.classList.remove('hidden');
    } else {
      els.cardFavoritesEmpty.classList.add('hidden');
      els.cardFavoritesGrid.innerHTML = cardFavList.map(createHotCardHtml).join('');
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

  // US Card Trading Market & Taiwan Events Calendar
  function formatMarketPrice(usd) {
    if (state.marketCurrency === 'TWD') {
      const twd = Math.round(usd * USD_RATE);
      return `NT$ ${twd.toLocaleString('zh-TW')}`;
    }
    return `$${usd.toLocaleString('en-US')} USD`;
  }

  function toggleCardWatchlist(cardId) {
    const idx = state.cardWatchlist.indexOf(cardId);
    if (idx >= 0) {
      state.cardWatchlist.splice(idx, 1);
    } else {
      state.cardWatchlist.push(cardId);
    }
    saveJsonStorage(STORAGE_KEYS.cardWatchlist, state.cardWatchlist);
    renderMarketHeaderMetrics();
    if (state.route === 'market') renderHotCardsGrid();
    if (state.route === 'favorites') renderFavoritesView();
    if (state.modalCardId === cardId) renderCardModalBody(cardId);
  }

  function toggleSavedEvent(evtId) {
    const idx = state.savedEvents.indexOf(evtId);
    if (idx >= 0) {
      state.savedEvents.splice(idx, 1);
    } else {
      state.savedEvents.push(evtId);
    }
    saveJsonStorage(STORAGE_KEYS.savedEvents, state.savedEvents);
    renderEventsList();
    if (state.modalEventId === evtId) {
      renderEventModalBody(evtId);
    }
  }

  function renderMarketHeaderMetrics() {
    const watchTotalUsd = state.cardWatchlist
      .map((id) => CARDS_MAP.get(id))
      .filter(Boolean)
      .reduce((acc, c) => acc + c.usdMarket, 0);
    els.marketCardCount.textContent = String(CARDS_DB.length);
    els.marketWatchlistTotal.textContent = state.marketCurrency === 'TWD'
      ? `NT$ ${Math.round(watchTotalUsd * USD_RATE).toLocaleString('zh-TW')}`
      : `$${watchTotalUsd.toLocaleString('en-US')}`;
    els.marketEventCount.textContent = String(EVENTS_DB.length);
  }

  function renderCardCategoryFilters() {
    els.cardCategoryFilters.innerHTML = CARD_CATEGORIES.map((cat) => {
      const active = state.cardCategory === cat.id ? 'is-active' : '';
      return `<button type="button" class="seg-btn ${active}" data-card-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`;
    }).join('');
  }

  function computeFilteredCards() {
    const q = state.cardSearch.trim().toLowerCase();
    const list = CARDS_DB.filter((c) => {
      if (state.cardCategory !== 'all' && c.category !== state.cardCategory) return false;
      if (q) {
        const hay = `${c.nameZh} ${c.nameEn} ${c.setName} ${c.setNameZh} ${c.setCode} ${c.cardNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.cardSort === 'usd-desc') {
      list.sort((a, b) => b.usdMarket - a.usdMarket);
    } else if (state.cardSort === 'psa10-desc') {
      list.sort((a, b) => b.usdPsa10 - a.usdPsa10);
    } else if (state.cardSort === 'change-desc') {
      list.sort((a, b) => b.change30d - a.change30d);
    } else {
      list.sort((a, b) => a.hotRank - b.hotRank);
    }

    state.cardFilteredList = list;
  }

  function createHotCardHtml(c) {
    const isWatched = state.cardWatchlist.includes(c.id);
    return `
      <article class="tcg-card" data-card-id="${escapeHtml(c.id)}" tabindex="0" role="button" aria-label="檢視 ${escapeHtml(c.nameZh)} 美版行情">
        <div class="tcg-set-line">
          <span class="tcg-rank-text">熱度 #${c.hotRank} · ${escapeHtml(c.setCode)}</span>
          <button
            type="button"
            class="fav-icon-btn ${isWatched ? 'is-favorited' : ''}"
            data-card-watch="${escapeHtml(c.id)}"
            aria-label="${isWatched ? '取消追蹤' : '加入追蹤'} ${escapeHtml(c.nameZh)}"
            aria-pressed="${isWatched}"
          >
            ${heartSvg(isWatched)}
          </button>
        </div>

        <div class="tcg-card-stage">
          <img
            src="${escapeHtml(c.image)}"
            alt="${escapeHtml(c.nameZh)} (${escapeHtml(c.nameEn)})"
            class="tcg-card-img"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
        </div>

        <div>
          <h3 class="tcg-name">${escapeHtml(c.nameZh)}</h3>
          <p class="tcg-subname">${escapeHtml(c.nameEn)} · ${escapeHtml(c.setName)} ${escapeHtml(c.cardNumber)}</p>
        </div>

        <div class="tcg-price-matrix">
          <div class="tcg-price-col">
            <span class="tcg-price-label">TCGplayer 裸卡</span>
            <span class="tcg-price-val">${escapeHtml(formatMarketPrice(c.usdMarket))}</span>
          </div>
          <div class="tcg-price-col">
            <span class="tcg-price-label">PSA 10 鑑價</span>
            <span class="tcg-price-val">${escapeHtml(formatMarketPrice(c.usdPsa10))}</span>
          </div>
        </div>

        <div class="tcg-trend-row">
          <span class="trend-up">↑ +${c.change30d}%（30 日美區）</span>
          <span class="gk-dims-mini">週成交 ${c.volumeUs7d} 筆</span>
        </div>
      </article>
    `;
  }

  function renderHotCardsGrid() {
    computeFilteredCards();
    const list = state.cardFilteredList;
    const currencyNote = state.marketCurrency === 'TWD'
      ? `目前切換新台幣顯示（1 USD = ${USD_RATE} TWD）`
      : `美版原始美元報價（換算參考匯率 1 USD = ${USD_RATE} TWD）`;
    els.cardResultsSummary.textContent = `${currencyNote} · 顯示 ${list.length} / ${CARDS_DB.length} 張熱門卡牌`;
    els.hotCardsGrid.innerHTML = list.length
      ? list.map(createHotCardHtml).join('')
      : '<div class="empty-state" style="grid-column:1/-1;"><h3 class="empty-title">找不到符合條件的美版卡牌</h3><p class="empty-desc">請嘗試更改關鍵字或重設系列篩選。</p></div>';
  }

  function initEstimatorSelect() {
    if (!els.estCardSelect || els.estCardSelect.options.length > 0) return;
    els.estCardSelect.innerHTML = CARDS_DB.map((c) => (
      `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nameZh)} (${escapeHtml(c.setCode)}) - $${c.usdMarket} USD</option>`
    )).join('');
    if (CARDS_DB[0]) {
      els.estBuyUsd.value = String(CARDS_DB[0].usdMarket);
    }
    updateEstimatorOutput();
  }

  function updateEstimatorOutput() {
    const card = CARDS_MAP.get(els.estCardSelect.value) || CARDS_DB[0];
    if (!card) return;
    const buyUsd = Math.max(0, Number(els.estBuyUsd.value) || 0);
    const feeUsd = Math.max(0, Number(els.estGradingUsd.value) || 0);
    const totalCostUsd = buyUsd + feeUsd;
    const psa10NetUsd = card.usdPsa10 - totalCostUsd;
    const roiPct = totalCostUsd > 0 ? Math.round((psa10NetUsd / totalCostUsd) * 100) : 0;

    els.estimatorOutput.innerHTML = `
      <div class="est-stat-item">
        <span class="est-stat-label">總投入成本（含送評運保）</span>
        <span class="est-stat-value">${escapeHtml(formatMarketPrice(totalCostUsd))}</span>
      </div>
      <div class="est-stat-item">
        <span class="est-stat-label">美版 PSA 10 市價參考</span>
        <span class="est-stat-value">${escapeHtml(formatMarketPrice(card.usdPsa10))}</span>
      </div>
      <div class="est-stat-item">
        <span class="est-stat-label">若評得 PSA 10 潛在價差</span>
        <span class="est-stat-value" style="color:${psa10NetUsd >= 0 ? 'var(--good-color)' : 'var(--danger-color)'}">
          ${psa10NetUsd >= 0 ? '+' : ''}${escapeHtml(formatMarketPrice(psa10NetUsd))} (${roiPct}%)
        </span>
      </div>
    `;
  }

  function updateTaipeiClock() {
    if (!els.taipeiLiveClock) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('zh-TW', {
        timeZone: 'Asia/Taipei',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      els.taipeiLiveClock.textContent = fmt.format(now) + ' TST';
    } catch {
      els.taipeiLiveClock.textContent = 'UTC+8 台灣時間';
    }
  }

  function getEventTimingStatus(evt) {
    const nowMs = Date.now();
    const startMs = Date.parse(evt.startIso);
    const endMs = Date.parse(evt.endIso);
    if (nowMs >= startMs && nowMs <= endMs) {
      return { cls: 'is-live', text: '進行中（台灣時間）' };
    }
    if (nowMs < startMs) {
      const days = Math.max(1, Math.ceil((startMs - nowMs) / (1000 * 60 * 60 * 24)));
      return { cls: 'is-upcoming', text: `即將登場 · 倒數 ${days} 天` };
    }
    return { cls: 'is-ended', text: '已結束' };
  }

  function renderEventsList() {
    const list = EVENTS_DB.filter((evt) => {
      if (state.eventMode === 'offline' && evt.mode !== 'offline') return false;
      if (state.eventMode === 'online' && evt.mode !== 'online') return false;
      if (state.eventMode === 'saved' && !state.savedEvents.includes(evt.id)) return false;
      return true;
    });
    state.eventFilteredList = list;

    if (list.length === 0) {
      els.eventsList.innerHTML = '<div class="empty-state"><h3 class="empty-title">此分類尚無活動</h3><p class="empty-desc">請切換其他活動篩選條件，或點擊「加入活動提醒」訂閱活動。</p></div>';
      return;
    }

    els.eventsList.innerHTML = list.map((evt) => {
      const status = getEventTimingStatus(evt);
      const isSaved = state.savedEvents.includes(evt.id);
      const linkedPokes = evt.pokemonIds.map((pid) => DB_MAP.get(pid)).filter(Boolean);

      return `
        <article class="event-row-card" data-event-id="${escapeHtml(evt.id)}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(evt.title)} 活動詳情">
          <div>
            <div class="event-top-meta">
              <span class="event-status-label ${status.cls}">${escapeHtml(status.text)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(evt.modeLabel)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(evt.platform)}</span>
            </div>
            <h3 class="event-title">${escapeHtml(evt.title)}</h3>
            <p class="event-time-line">${escapeHtml(evt.timeDisplay)}</p>
            <p class="event-desc">${escapeHtml(evt.rewards)} ${escapeHtml(evt.note)}</p>
          </div>
          <div class="event-right-col">
            <div class="event-venue-box">
              <strong>地點 / 平台：</strong>${escapeHtml(evt.location)}
            </div>
            <div class="event-poke-strip">
              ${linkedPokes.map((p) => `
                <button type="button" class="example-poke-btn" data-open-id="${p.id}">
                  <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
                  <span>${escapeHtml(p.name)}</span>
                </button>
              `).join('')}
            </div>
            <div class="event-action-row">
              <button type="button" class="utility-btn" data-save-event="${escapeHtml(evt.id)}" style="min-height:36px;font-size:0.8125rem;">
                ${isSaved ? '✓ 已加入活動提醒' : '+ 加入我的活動提醒'}
              </button>
              <span class="event-detail-link">查看活動詳情 →</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderMarketView() {
    renderMarketHeaderMetrics();
    renderCardCategoryFilters();
    renderHotCardsGrid();
    initEstimatorSelect();
    updateTaipeiClock();
    renderEventsList();
  }

  // Taiwan Time Event Detail Modal
  function openEventModal(evtId, updateHash = true) {
    if (!EVENTS_MAP.has(evtId)) return;
    if (state.modalPokemonId !== null) closeModal();
    if (state.modalGkId !== null) closeGkModal();
    if (state.modalCardId !== null) closeCardModal();
    state.modalEventId = evtId;
    if (updateHash) {
      history.replaceState(null, '', `#/event/${evtId}`);
    }
    renderEventModalBody(evtId);
    els.eventModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeEventModal() {
    state.modalEventId = null;
    els.eventModal.classList.add('hidden');
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#/event/')) {
      history.replaceState(null, '', `#/${state.route}`);
    }
  }

  function navigateEventModal(delta) {
    if (!state.modalEventId) return;
    const pool = state.eventFilteredList.length ? state.eventFilteredList : EVENTS_DB;
    const idx = pool.findIndex((e) => e.id === state.modalEventId);
    const list = idx >= 0 ? pool : EVENTS_DB;
    const currentIdx = idx >= 0 ? idx : EVENTS_DB.findIndex((e) => e.id === state.modalEventId);
    const nextIdx = (currentIdx + delta + list.length) % list.length;
    openEventModal(list[nextIdx].id);
  }

  function renderEventModalBody(evtId) {
    const evt = EVENTS_MAP.get(evtId);
    if (!evt) return;
    const status = getEventTimingStatus(evt);
    const isSaved = state.savedEvents.includes(evt.id);
    const linkedPokes = evt.pokemonIds.map((pid) => DB_MAP.get(pid)).filter(Boolean);
    const scheduleRows = evt.scheduleBreakdown || [];
    const highlights = evt.highlights || [];

    els.eventModalBody.innerHTML = `
      <div class="event-modal-header">
        <p class="modal-id-line">
          <span class="event-status-label ${status.cls}">${escapeHtml(status.text)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(evt.modeLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(evt.platform)}</span>
        </p>
        <h2 id="event-modal-title" class="modal-name">${escapeHtml(evt.title)}</h2>
        <p class="event-time-line" style="margin:0;">${escapeHtml(evt.timeDisplay)}</p>
        <div class="modal-actions-row" style="margin:0.5rem 0 0;">
          <button type="button" class="primary-cta" data-event-modal-save="${escapeHtml(evt.id)}">
            ${isSaved ? '✓ 已加入我的活動提醒（點擊取消）' : '+ 加入我的活動提醒'}
          </button>
        </div>
      </div>

      <dl class="profile-dl">
        <div class="profile-dl-item">
          <dt>活動地點 / 參與平台</dt>
          <dd>${escapeHtml(evt.location)}</dd>
        </div>
        <div class="profile-dl-item">
          <dt>主辦單位 / 營運平台</dt>
          <dd>${escapeHtml(evt.organizer || evt.platform)}</dd>
        </div>
        <div class="profile-dl-item">
          <dt>參加費用與資格</dt>
          <dd>${escapeHtml(evt.cost || '依官方活動公告為準')}</dd>
        </div>
        <div class="profile-dl-item">
          <dt>核心獎勵與重點</dt>
          <dd>${escapeHtml(evt.rewards)}</dd>
        </div>
      </dl>

      <div class="modal-two-col">
        <div>
          <h3 class="calc-block-title">台灣時間 (UTC+8) 詳細流程表</h3>
          <table class="event-schedule-table">
            <thead>
              <tr><th>台灣時間</th><th>階段內容說明</th></tr>
            </thead>
            <tbody>
              ${scheduleRows.map((row) => `
                <tr>
                  <td>${escapeHtml(row.time)}</td>
                  <td>${escapeHtml(row.label)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div>
          <h3 class="calc-block-title">活動內容與限定亮點</h3>
          <ul class="gk-accessories-list">
            ${highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="evo-section">
        <h3 class="calc-block-title">台灣玩家參戰攻略與注意事項</h3>
        <div class="event-tips-box">
          ${escapeHtml(evt.tips || evt.note)}
        </div>
      </div>

      ${linkedPokes.length ? `
        <div class="evo-section">
          <h3 class="calc-block-title">本活動登場焦點寶可夢（點擊查看圖鑑檔案）</h3>
          <div class="calc-examples-list" style="margin-top:0.5rem;">
            ${linkedPokes.map((p) => `
              <button type="button" class="example-poke-btn" data-event-open-poke="${p.id}">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
                <span>${escapeHtml(p.paddedId)} ${escapeHtml(p.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }

  // Card Market Detail Modal
  function openCardModal(cardId, updateHash = true) {
    if (!CARDS_MAP.has(cardId)) return;
    if (state.modalPokemonId !== null) closeModal();
    if (state.modalGkId !== null) closeGkModal();
    if (state.modalEventId !== null) closeEventModal();
    state.modalCardId = cardId;
    if (updateHash) {
      history.replaceState(null, '', `#/card/${cardId}`);
    }
    renderCardModalBody(cardId);
    els.cardModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCardModal() {
    state.modalCardId = null;
    els.cardModal.classList.add('hidden');
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#/card/')) {
      history.replaceState(null, '', `#/${state.route}`);
    }
  }

  function navigateCardModal(delta) {
    if (!state.modalCardId) return;
    const pool = state.cardFilteredList.length ? state.cardFilteredList : CARDS_DB;
    const idx = pool.findIndex((c) => c.id === state.modalCardId);
    const list = idx >= 0 ? pool : CARDS_DB;
    const currentIdx = idx >= 0 ? idx : CARDS_DB.findIndex((c) => c.id === state.modalCardId);
    const nextIdx = (currentIdx + delta + list.length) % list.length;
    openCardModal(list[nextIdx].id);
  }

  function buildPriceSparklineSvg(values) {
    const w = 340;
    const h = 92;
    const pad = 12;
    const min = Math.min(...values) * 0.96;
    const max = Math.max(...values) * 1.04;
    const range = Math.max(1, max - min);
    const pts = values.map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / range) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="92" role="img" aria-label="近 30 日美版市場價格走勢圖">
        <polyline fill="none" stroke="var(--accent-primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
      </svg>
    `;
  }

  function renderCardModalBody(cardId) {
    const c = CARDS_MAP.get(cardId);
    if (!c) return;
    const isWatched = state.cardWatchlist.includes(c.id);
    const linkedPoke = DB_MAP.get(c.pokemonId);

    els.cardModalBody.innerHTML = `
      <div class="modal-hero-grid">
        <div class="card-modal-art-wrap">
          <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.nameZh)}" class="card-modal-img" referrerpolicy="no-referrer" />
        </div>

        <div>
          <p class="modal-id-line">
            <span>美區熱度第 ${c.hotRank} 名</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(c.setCode)} ${escapeHtml(c.setName)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(c.cardNumber)}</span>
          </p>
          <h2 id="card-modal-title" class="modal-name">${escapeHtml(c.nameZh)}</h2>
          <p class="modal-subnames">${escapeHtml(c.nameEn)} · ${escapeHtml(c.setNameZh)} · ${escapeHtml(c.rarity)}</p>

          <p class="modal-flavor">${escapeHtml(c.note)}</p>

          <div class="modal-actions-row">
            <button type="button" class="primary-cta" data-card-modal-watch="${escapeHtml(c.id)}">
              ${isWatched ? '✓ 已加入追蹤清單' : '+ 加入美版追蹤清單'}
            </button>
            ${linkedPoke ? `
              <button type="button" class="utility-btn" data-card-open-poke="${linkedPoke.id}">
                查看 ${escapeHtml(linkedPoke.name)} 圖鑑資料
              </button>
            ` : ''}
          </div>

          <dl class="profile-dl">
            <div class="profile-dl-item">
              <dt>TCGplayer 裸卡均價</dt>
              <dd>${escapeHtml(formatMarketPrice(c.usdMarket))}</dd>
            </div>
            <div class="profile-dl-item">
              <dt>美國最低上架參考</dt>
              <dd>${escapeHtml(formatMarketPrice(c.usdLow))}</dd>
            </div>
            <div class="profile-dl-item">
              <dt>PSA 9 鑑價市值</dt>
              <dd>${escapeHtml(formatMarketPrice(c.usdPsa9))}</dd>
            </div>
            <div class="profile-dl-item">
              <dt>PSA 10 鑑價市值</dt>
              <dd>${escapeHtml(formatMarketPrice(c.usdPsa10))}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="modal-two-col">
        <div>
          <h3 class="calc-block-title">近 30 日美區價格走勢（${c.change30d >= 0 ? '+' : ''}${c.change30d}%）</h3>
          <div style="background:var(--bg-canvas);border:1px solid var(--border-hairline);border-radius:var(--radius-md);padding:0.75rem 1rem;">
            ${buildPriceSparklineSvg(c.trendHistory)}
          </div>
        </div>

        <div>
          <h3 class="calc-block-title">美國近期代表性成交紀錄</h3>
          <table class="sales-table">
            <thead>
              <tr><th>交易平台</th><th>品相</th><th>時間</th><th>成交價</th></tr>
            </thead>
            <tbody>
              ${c.recentUsSales.map((s) => `
                <tr>
                  <td>${escapeHtml(s.platform)}</td>
                  <td>${escapeHtml(s.condition)}</td>
                  <td>${escapeHtml(s.timeLabel)}</td>
                  <td>${escapeHtml(formatMarketPrice(s.priceUsd))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // GK Statue Gallery & Inspection Modal
  function toggleGkWishlist(gkId) {
    const idx = state.gkWishlist.indexOf(gkId);
    if (idx >= 0) {
      state.gkWishlist.splice(idx, 1);
    } else {
      state.gkWishlist.push(gkId);
    }
    saveJsonStorage(STORAGE_KEYS.gkWishlist, state.gkWishlist);
    if (state.route === 'gk') renderGkGrid();
    if (state.route === 'favorites') renderFavoritesView();
    if (state.modalGkId === gkId) renderGkModalBody(gkId);
  }

  function renderGkScaleFilters() {
    els.gkScaleFilters.innerHTML = GK_SCALES.map((sc) => {
      const active = state.gkScale === sc.id ? 'is-active' : '';
      return `<button type="button" class="seg-btn ${active}" data-gk-scale="${escapeHtml(sc.id)}">${escapeHtml(sc.label)}</button>`;
    }).join('');
  }

  function computeFilteredGkList() {
    const q = state.gkSearch.trim().toLowerCase();
    const list = GK_DB.filter((g) => {
      if (state.gkScale !== 'all' && g.scale !== state.gkScale) return false;
      if (state.gkStatus === 'wishlist') {
        if (!state.gkWishlist.includes(g.id)) return false;
      } else if (state.gkStatus !== 'all' && g.status !== state.gkStatus) {
        return false;
      }
      if (q) {
        const linkedNames = g.pokemonIds.map((pid) => DB_MAP.get(pid)?.name || '').join(' ');
        const haystack = `${g.title} ${g.subtitle} ${g.studio} ${g.materials} ${linkedNames}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (state.gkSort === 'price-desc') {
      list.sort((a, b) => b.priceTwd - a.priceTwd);
    } else if (state.gkSort === 'price-asc') {
      list.sort((a, b) => a.priceTwd - b.priceTwd);
    } else if (state.gkSort === 'weight-desc') {
      list.sort((a, b) => b.weightKg - a.weightKg);
    }

    state.gkFilteredList = list;
  }

  function createGkCardHtml(g) {
    const isFav = state.gkWishlist.includes(g.id);
    return `
      <article class="gk-card" data-gk-id="${escapeHtml(g.id)}" tabindex="0" role="button" aria-label="鑑賞 ${escapeHtml(g.title)} GK 模型">
        <div class="gk-photo-frame">
          <img
            src="${escapeHtml(g.image)}"
            alt="${escapeHtml(g.title)} GK 雕像攝影"
            class="gk-photo"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
        </div>
        <div class="gk-card-body">
          <div class="gk-meta-row">
            <div class="gk-studio-line">
              <span>${escapeHtml(g.studio)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(g.scale)}</span>
            </div>
            <button
              type="button"
              class="fav-icon-btn ${isFav ? 'is-favorited' : ''}"
              data-gk-fav="${escapeHtml(g.id)}"
              aria-label="${isFav ? '取消收藏' : '加入收藏'} ${escapeHtml(g.title)}"
              aria-pressed="${isFav}"
            >
              ${heartSvg(isFav)}
            </button>
          </div>
          <h2 class="gk-title">${escapeHtml(g.title)}</h2>
          <p class="gk-subtitle">${escapeHtml(g.subtitle)}</p>
          <p class="gk-desc-excerpt">${escapeHtml(g.description)}</p>
          <div class="gk-card-footer">
            <span class="gk-price">NT$ ${g.priceTwd.toLocaleString('zh-TW')}</span>
            <span class="gk-status-text status-${escapeHtml(g.status)}">${escapeHtml(g.statusLabel)} · ${g.weightKg} kg</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderGkGrid() {
    computeFilteredGkList();
    const list = state.gkFilteredList;
    els.gkTotalCount.textContent = String(GK_DB.length);
    els.gkWishlistMetric.textContent = String(state.gkWishlist.length);
    els.gkResultsSummary.textContent = `正在顯示 ${list.length} / ${GK_DB.length} 件 GK 雕像`;

    if (list.length === 0) {
      els.gkGrid.innerHTML = '';
      els.gkEmptyState.classList.remove('hidden');
    } else {
      els.gkEmptyState.classList.add('hidden');
      els.gkGrid.innerHTML = list.map(createGkCardHtml).join('');
    }
  }

  function resetGkFilters() {
    state.gkSearch = '';
    state.gkScale = 'all';
    state.gkStatus = 'all';
    state.gkSort = 'default';
    els.gkSearchInput.value = '';
    els.gkStatusSelect.value = 'all';
    els.gkSortSelect.value = 'default';
    renderGkScaleFilters();
    renderGkGrid();
  }

  function openGkModal(gkId, updateHash = true) {
    if (!GK_MAP.has(gkId)) return;
    if (state.modalPokemonId !== null) closeModal();
    if (state.modalCardId !== null) closeCardModal();
    if (state.modalEventId !== null) closeEventModal();
    state.modalGkId = gkId;
    state.modalGkZoomed = false;
    if (updateHash) {
      history.replaceState(null, '', `#/gk/${gkId}`);
    }
    renderGkModalBody(gkId);
    els.gkModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeGkModal() {
    state.modalGkId = null;
    state.modalGkZoomed = false;
    els.gkModal.classList.add('hidden');
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#/gk/')) {
      history.replaceState(null, '', `#/${state.route}`);
    }
  }

  function navigateGkModal(delta) {
    if (!state.modalGkId) return;
    const pool = state.gkFilteredList.length ? state.gkFilteredList : GK_DB;
    const idx = pool.findIndex((g) => g.id === state.modalGkId);
    const list = idx >= 0 ? pool : GK_DB;
    const currentIdx = idx >= 0 ? idx : GK_DB.findIndex((g) => g.id === state.modalGkId);
    const nextIdx = (currentIdx + delta + list.length) % list.length;
    openGkModal(list[nextIdx].id);
  }

  function renderGkModalBody(gkId) {
    const g = GK_MAP.get(gkId);
    if (!g) return;
    const isFav = state.gkWishlist.includes(g.id);
    const linkedPokemon = g.pokemonIds.map((pid) => DB_MAP.get(pid)).filter(Boolean);

    els.gkModalBody.innerHTML = `
      <div class="gk-modal-hero">
        <div class="gk-modal-stage">
          <div class="gk-modal-photo-wrap ${state.modalGkZoomed ? 'is-zoomed' : ''}" id="gk-zoom-wrap" title="點擊切換放大檢視">
            <img
              src="${escapeHtml(g.image)}"
              alt="${escapeHtml(g.title)}"
              class="gk-modal-photo"
              referrerpolicy="no-referrer"
            />
          </div>
          <div class="gk-stage-bar">
            <span>點擊圖片可${state.modalGkZoomed ? '還原比例' : '放大檢視塗裝細節'}</span>
            <button type="button" id="gk-zoom-btn" class="utility-btn" style="min-height:32px;padding:0.25rem 0.75rem;font-size:0.75rem;">
              ${state.modalGkZoomed ? '還原 100%' : '放大 1.4×'}
            </button>
          </div>
        </div>

        <div>
          <p class="modal-id-line">
            <span>${escapeHtml(g.studio)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(g.scale)} 比例</span>
            <span aria-hidden="true">·</span>
            <span class="gk-status-text status-${escapeHtml(g.status)}">${escapeHtml(g.statusLabel)}</span>
          </p>
          <h2 id="gk-modal-title" class="modal-name">${escapeHtml(g.title)}</h2>
          <p class="modal-subnames">${escapeHtml(g.subtitle)}</p>

          <p class="modal-flavor">${escapeHtml(g.description)}</p>

          <div class="modal-actions-row">
            <button type="button" class="primary-cta" data-gk-modal-fav="${escapeHtml(g.id)}">
              ${isFav ? '♥ 已加入 GK 收藏櫃' : '♡ 加入 GK 收藏櫃'}
            </button>
          </div>

          <dl class="gk-specs-list">
            <div class="gk-spec-row">
              <dt>參考售價</dt>
              <dd>NT$ ${g.priceTwd.toLocaleString('zh-TW')}</dd>
            </div>
            <div class="gk-spec-row">
              <dt>尺寸規格</dt>
              <dd>${escapeHtml(g.dimensions)}（約 ${g.weightKg} kg）</dd>
            </div>
            <div class="gk-spec-row">
              <dt>限定體數</dt>
              <dd>${escapeHtml(g.edition)}</dd>
            </div>
            <div class="gk-spec-row">
              <dt>材質工藝</dt>
              <dd>${escapeHtml(g.materials)}</dd>
            </div>
            <div class="gk-spec-row">
              <dt>燈光配置</dt>
              <dd>${escapeHtml(g.lighting)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="modal-two-col">
        <div>
          <h3 class="calc-block-title">配件與工藝亮點</h3>
          <ul class="gk-accessories-list">
            ${g.accessories.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h3 class="calc-block-title">關聯圖鑑寶可夢（點擊查看生態資料）</h3>
          <div class="calc-examples-list" style="margin-top:0.5rem;">
            ${linkedPokemon.map((p) => `
              <button type="button" class="example-poke-btn" data-gk-open-poke="${p.id}">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
                <span>${escapeHtml(p.paddedId)} ${escapeHtml(p.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Specimen Detail Modal
  function openModal(id, updateHash = true) {
    if (!DB_MAP.has(id)) return;
    if (state.modalGkId !== null) closeGkModal();
    if (state.modalCardId !== null) closeCardModal();
    if (state.modalEventId !== null) closeEventModal();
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

      ${(() => {
        const relatedGk = GK_DB.filter((g) => g.pokemonIds.includes(p.id));
        if (!relatedGk.length) return '';
        return `
          <div class="evo-section">
            <h3 class="calc-block-title">相關 GK 雕像模型館藏</h3>
            <div class="linked-gk-grid">
              ${relatedGk.map((g) => `
                <button type="button" class="linked-gk-btn" data-open-gk="${escapeHtml(g.id)}">
                  <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)}" referrerpolicy="no-referrer" />
                  <div class="linked-gk-info">
                    <span class="linked-gk-name">${escapeHtml(g.title)}</span>
                    <span class="linked-gk-meta">${escapeHtml(g.studio)} · ${escapeHtml(g.scale)} · NT$ ${g.priceTwd.toLocaleString('zh-TW')}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      })()}

      ${(() => {
        const relatedCards = CARDS_DB.filter((c) => c.pokemonId === p.id);
        if (!relatedCards.length) return '';
        return `
          <div class="evo-section">
            <h3 class="calc-block-title">美版熱門高價卡牌行情</h3>
            <div class="linked-gk-grid">
              ${relatedCards.map((c) => `
                <button type="button" class="linked-gk-btn" data-open-card="${escapeHtml(c.id)}">
                  <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.nameZh)}" style="width:52px;height:72px;object-fit:contain;" referrerpolicy="no-referrer" />
                  <div class="linked-gk-info">
                    <span class="linked-gk-name">${escapeHtml(c.nameZh)}</span>
                    <span class="linked-gk-meta">${escapeHtml(c.setCode)} ${escapeHtml(c.cardNumber)} · 裸卡 $${c.usdMarket} / PSA 10 $${c.usdPsa10}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      })()}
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
    els.battlePanelTypes.addEventListener('click', (e) => {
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
      const gkJump = e.target.closest('[data-open-gk]');
      if (gkJump) {
        openGkModal(gkJump.dataset.openGk);
        return;
      }
      const cardJump = e.target.closest('[data-open-card]');
      if (cardJump) {
        openCardModal(cardJump.dataset.openCard);
        return;
      }
      const openBtn = e.target.closest('[data-open-id]');
      if (openBtn) {
        openModal(Number(openBtn.dataset.openId));
      }
    });

    // Battle sub-tabs events
    els.battleTabTypes.addEventListener('click', () => setBattleTab('types'));
    els.battleTabCompare.addEventListener('click', () => setBattleTab('compare'));

    // Market & Taiwan Events events
    document.querySelectorAll('[data-market-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setMarketTab(btn.dataset.marketTab));
    });

    els.currencyToggleBtn.addEventListener('click', () => {
      state.marketCurrency = state.marketCurrency === 'USD' ? 'TWD' : 'USD';
      const isTwd = state.marketCurrency === 'TWD';
      els.currencyToggleBtn.textContent = isTwd ? '切換原始美元 (USD)' : '切換新台幣 (NT$)';
      els.currencyToggleBtn.setAttribute('aria-pressed', String(isTwd));
      renderMarketHeaderMetrics();
      renderHotCardsGrid();
      updateEstimatorOutput();
      if (state.route === 'favorites') renderFavoritesView();
      if (state.modalCardId) renderCardModalBody(state.modalCardId);
    });

    els.cardSearchInput.addEventListener('input', (e) => {
      state.cardSearch = e.target.value;
      renderHotCardsGrid();
    });

    els.cardSortSelect.addEventListener('change', (e) => {
      state.cardSort = e.target.value;
      renderHotCardsGrid();
    });

    els.cardCategoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-card-cat]');
      if (!btn) return;
      state.cardCategory = btn.dataset.cardCat;
      renderCardCategoryFilters();
      renderHotCardsGrid();
    });

    els.cardResetBtn.addEventListener('click', () => {
      state.cardSearch = '';
      state.cardCategory = 'all';
      state.cardSort = 'hot';
      els.cardSearchInput.value = '';
      els.cardSortSelect.value = 'hot';
      renderCardCategoryFilters();
      renderHotCardsGrid();
    });

    els.estCardSelect.addEventListener('change', () => {
      const card = CARDS_MAP.get(els.estCardSelect.value);
      if (card) els.estBuyUsd.value = String(card.usdMarket);
      updateEstimatorOutput();
    });
    els.estBuyUsd.addEventListener('input', updateEstimatorOutput);
    els.estGradingUsd.addEventListener('input', updateEstimatorOutput);

    function handleCardGridClick(e) {
      const watchBtn = e.target.closest('[data-card-watch]');
      if (watchBtn) {
        e.stopPropagation();
        toggleCardWatchlist(watchBtn.dataset.cardWatch);
        return;
      }
      const cardEl = e.target.closest('.tcg-card');
      if (cardEl) {
        openCardModal(cardEl.dataset.cardId);
      }
    }

    function handleCardGridKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const cardEl = e.target.closest('.tcg-card');
        if (cardEl && !e.target.closest('button')) {
          e.preventDefault();
          openCardModal(cardEl.dataset.cardId);
        }
      }
    }

    els.hotCardsGrid.addEventListener('click', handleCardGridClick);
    els.hotCardsGrid.addEventListener('keydown', handleCardGridKeydown);
    els.cardFavoritesGrid.addEventListener('click', handleCardGridClick);
    els.cardFavoritesGrid.addEventListener('keydown', handleCardGridKeydown);

    els.eventModeFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-event-mode]');
      if (!btn) return;
      state.eventMode = btn.dataset.eventMode;
      els.eventModeFilters.querySelectorAll('.seg-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.eventMode === state.eventMode);
      });
      renderEventsList();
    });

    els.eventsList.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-save-event]');
      if (saveBtn) {
        e.stopPropagation();
        toggleSavedEvent(saveBtn.dataset.saveEvent);
        return;
      }
      const openEl = e.target.closest('[data-open-id]');
      if (openEl) {
        e.stopPropagation();
        openModal(Number(openEl.dataset.openId));
        return;
      }
      const eventCard = e.target.closest('.event-row-card[data-event-id]');
      if (eventCard) {
        openEventModal(eventCard.dataset.eventId);
      }
    });

    els.eventsList.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const eventCard = e.target.closest('.event-row-card[data-event-id]');
        if (eventCard && !e.target.closest('button')) {
          e.preventDefault();
          openEventModal(eventCard.dataset.eventId);
        }
      }
    });

    els.eventModalCloseBtn.addEventListener('click', closeEventModal);
    els.eventModalPrevBtn.addEventListener('click', () => navigateEventModal(-1));
    els.eventModalNextBtn.addEventListener('click', () => navigateEventModal(1));
    els.eventModal.addEventListener('click', (e) => {
      if (e.target === els.eventModal) closeEventModal();
    });

    els.eventModalBody.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-event-modal-save]');
      if (saveBtn) {
        toggleSavedEvent(saveBtn.dataset.eventModalSave);
        return;
      }
      const pokeBtn = e.target.closest('[data-event-open-poke]');
      if (pokeBtn) {
        const pid = Number(pokeBtn.dataset.eventOpenPoke);
        closeEventModal();
        openModal(pid);
      }
    });

    els.cardModalCloseBtn.addEventListener('click', closeCardModal);
    els.cardModalPrevBtn.addEventListener('click', () => navigateCardModal(-1));
    els.cardModalNextBtn.addEventListener('click', () => navigateCardModal(1));
    els.cardModal.addEventListener('click', (e) => {
      if (e.target === els.cardModal) closeCardModal();
    });

    els.cardModalBody.addEventListener('click', (e) => {
      const watchBtn = e.target.closest('[data-card-modal-watch]');
      if (watchBtn) {
        toggleCardWatchlist(watchBtn.dataset.cardModalWatch);
        return;
      }
      const openPokeBtn = e.target.closest('[data-card-open-poke]');
      if (openPokeBtn) {
        const pid = Number(openPokeBtn.dataset.cardOpenPoke);
        closeCardModal();
        openModal(pid);
      }
    });

    // GK Gallery & Modal events
    els.gkSearchInput.addEventListener('input', (e) => {
      state.gkSearch = e.target.value;
      renderGkGrid();
    });

    els.gkStatusSelect.addEventListener('change', (e) => {
      state.gkStatus = e.target.value;
      renderGkGrid();
    });

    els.gkSortSelect.addEventListener('change', (e) => {
      state.gkSort = e.target.value;
      renderGkGrid();
    });

    els.gkScaleFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gk-scale]');
      if (!btn) return;
      state.gkScale = btn.dataset.gkScale;
      renderGkScaleFilters();
      renderGkGrid();
    });

    els.gkResetBtn.addEventListener('click', resetGkFilters);
    els.gkEmptyResetBtn.addEventListener('click', resetGkFilters);

    function handleGkGridClick(e) {
      const favBtn = e.target.closest('[data-gk-fav]');
      if (favBtn) {
        e.stopPropagation();
        toggleGkWishlist(favBtn.dataset.gkFav);
        return;
      }
      const card = e.target.closest('.gk-card');
      if (card) {
        openGkModal(card.dataset.gkId);
      }
    }

    function handleGkGridKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.gk-card');
        if (card && !e.target.closest('button')) {
          e.preventDefault();
          openGkModal(card.dataset.gkId);
        }
      }
    }

    els.gkGrid.addEventListener('click', handleGkGridClick);
    els.gkGrid.addEventListener('keydown', handleGkGridKeydown);
    els.gkFavoritesGrid.addEventListener('click', handleGkGridClick);
    els.gkFavoritesGrid.addEventListener('keydown', handleGkGridKeydown);

    els.gkModalCloseBtn.addEventListener('click', closeGkModal);
    els.gkModalPrevBtn.addEventListener('click', () => navigateGkModal(-1));
    els.gkModalNextBtn.addEventListener('click', () => navigateGkModal(1));
    els.gkModal.addEventListener('click', (e) => {
      if (e.target === els.gkModal) closeGkModal();
    });

    els.gkModalBody.addEventListener('click', (e) => {
      if (e.target.closest('#gk-zoom-wrap') || e.target.id === 'gk-zoom-btn') {
        state.modalGkZoomed = !state.modalGkZoomed;
        const wrap = document.getElementById('gk-zoom-wrap');
        const btn = document.getElementById('gk-zoom-btn');
        if (wrap) wrap.classList.toggle('is-zoomed', state.modalGkZoomed);
        if (btn) btn.textContent = state.modalGkZoomed ? '還原 100%' : '放大 1.4×';
        return;
      }
      const favBtn = e.target.closest('[data-gk-modal-fav]');
      if (favBtn) {
        toggleGkWishlist(favBtn.dataset.gkModalFav);
        return;
      }
      const pokeBtn = e.target.closest('[data-gk-open-poke]');
      if (pokeBtn) {
        const pid = Number(pokeBtn.dataset.gkOpenPoke);
        closeGkModal();
        openModal(pid);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (state.modalEventId !== null) {
        if (e.key === 'Escape') closeEventModal();
        else if (e.key === 'ArrowLeft') navigateEventModal(-1);
        else if (e.key === 'ArrowRight') navigateEventModal(1);
        return;
      }
      if (state.modalCardId !== null) {
        if (e.key === 'Escape') closeCardModal();
        else if (e.key === 'ArrowLeft') navigateCardModal(-1);
        else if (e.key === 'ArrowRight') navigateCardModal(1);
        return;
      }
      if (state.modalGkId !== null) {
        if (e.key === 'Escape') closeGkModal();
        else if (e.key === 'ArrowLeft') navigateGkModal(-1);
        else if (e.key === 'ArrowRight') navigateGkModal(1);
        return;
      }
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
    renderGkScaleFilters();
    renderGkGrid();
    renderMarketView();
    setInterval(updateTaipeiClock, 1000);
    bindEvents();
    handleHashChange();
  }

  init();
})();
