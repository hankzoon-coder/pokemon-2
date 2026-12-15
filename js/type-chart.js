// 18 種寶可夢屬性定義與第六世代起通用屬性相剋表 (純 JavaScript)
window.POKEMON_TYPES = [
  { key: 'normal', name: '一般', color: '#8A897C' },
  { key: 'fire', name: '火', color: '#D6512B' },
  { key: 'water', name: '水', color: '#2F7ED8' },
  { key: 'grass', name: '草', color: '#469A4A' },
  { key: 'electric', name: '電', color: '#D49B1A' },
  { key: 'ice', name: '冰', color: '#3E9EA8' },
  { key: 'fighting', name: '格鬥', color: '#B8392D' },
  { key: 'poison', name: '毒', color: '#8C4399' },
  { key: 'ground', name: '地面', color: '#B9873C' },
  { key: 'flying', name: '飛行', color: '#697EC9' },
  { key: 'psychic', name: '超能力', color: '#D94476' },
  { key: 'bug', name: '蟲', color: '#7D9624' },
  { key: 'rock', name: '岩石', color: '#9E8A42' },
  { key: 'ghost', name: '幽靈', color: '#614D87' },
  { key: 'dragon', name: '龍', color: '#5844C9' },
  { key: 'dark', name: '惡', color: '#5B4B41' },
  { key: 'steel', name: '鋼', color: '#687C94' },
  { key: 'fairy', name: '妖精', color: '#C45B8E' }
];

window.TYPE_MAP = Object.fromEntries(window.POKEMON_TYPES.map((t) => [t.key, t]));

// 攻擊屬性 -> { 防禦屬性: 倍率 } (僅列出非 1 倍的相剋關係)
window.TYPE_EFFECTIVENESS = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, grass: 0.5, electric: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, grass: 0.5, electric: 2, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { grass: 2, electric: 0.5, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

window.getTypeMultiplier = function (attackType, defendTypes) {
  const chart = window.TYPE_EFFECTIVENESS[attackType] || {};
  let multiplier = 1;
  for (const defType of defendTypes) {
    if (!defType) continue;
    const factor = chart[defType];
    if (factor !== undefined) {
      multiplier *= factor;
    }
  }
  return multiplier;
};

window.getDefensiveProfile = function (defendTypes) {
  const profile = {
    x4: [],
    x2: [],
    x1: [],
    x05: [],
    x025: [],
    x0: []
  };

  for (const atk of window.POKEMON_TYPES) {
    const mult = window.getTypeMultiplier(atk.key, defendTypes);
    if (mult === 4) profile.x4.push(atk);
    else if (mult === 2) profile.x2.push(atk);
    else if (mult === 0.5) profile.x05.push(atk);
    else if (mult === 0.25) profile.x025.push(atk);
    else if (mult === 0) profile.x0.push(atk);
    else profile.x1.push(atk);
  }
  return profile;
};
