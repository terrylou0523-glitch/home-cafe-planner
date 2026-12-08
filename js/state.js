import {
  STORAGE_KEY,
  LEGACY_STORAGE_KEY,
  ALL_DAYS,
  INGREDIENT_META,
  DEFAULT_TARGETS,
  containsShrimp,
  containsAlcohol,
  containsTomato
} from './constants.js';
import { BASE_RECIPES, getEffectiveRecipe } from './recipes.js';

export function buildDefaultPantry() {
  const pantry = {};
  Object.entries(INGREDIENT_META).forEach(([name, meta]) => {
    if (meta.defaultPantry) pantry[name] = true;
  });
  return pantry;
}

export function createInitialState() {
  return {
    activeDays: ['tue', 'wed', 'thu', 'fri'],
    dietMode: 'balanced',
    gfSweetMode: 'alternate',
    liteSwap: false,
    plan: {},
    checkedItems: {},
    pantryItems: buildDefaultPantry(),
    favorites: {},
    customRecipes: [],
    targets: {
      bf: { ...DEFAULT_TARGETS.bf },
      gf: { ...DEFAULT_TARGETS.gf }
    }
  };
}

export let state = createInitialState();

export function parseMinsFromDevice(deviceStr) {
  const match = String(deviceStr || '').match(/(\d+(?:\.\d+)?)\s*(?:分鐘|min|m\b)/i);
  if (match) {
    const mins = Math.round(Number(match[1]));
    return Math.min(10, Math.max(1, mins));
  }
  return 6;
}

export function isValidCustomRecipe(recipe) {
  if (!recipe || !recipe.name || !recipe.cat) return false;
  const textFields = [
    recipe.name,
    recipe.tag,
    recipe.device,
    recipe.steps,
    recipe.tips,
    ...(recipe.portions || []),
    ...(recipe.detailedSteps || []).flatMap((s) => [s?.title, s?.detail]),
    ...(recipe.ingredients || [])
  ];
  if (textFields.some(containsShrimp) || textFields.some(containsTomato)) return false;

  if (recipe.cat === 'bf') {
    if (textFields.some(containsAlcohol)) return false;
    if (!(Number(recipe.caffeine) > 0)) return false;
  }

  if (recipe.cat === 'gf') {
    if (Number(recipe.sugar) > 5) return false;
    if (!(Number(recipe.caffeine) > 0)) return false;
  }

  return true;
}

export function sanitizeState(raw, fallbackPantry = false) {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;

  const validDayKeys = new Set(ALL_DAYS.map((d) => d.key));
  const activeDays = Array.isArray(raw.activeDays)
    ? raw.activeDays.filter((k) => validDayKeys.has(k))
    : base.activeDays;
  const sortedActiveDays = activeDays.length
    ? [...new Set(activeDays)].sort(
        (a, b) => ALL_DAYS.findIndex((d) => d.key === a) - ALL_DAYS.findIndex((d) => d.key === b)
      )
    : base.activeDays;

  const dietMode = ['protein', 'balanced', 'indulge'].includes(raw.dietMode)
    ? raw.dietMode
    : base.dietMode;
  const gfSweetMode = ['alternate', 'unsweetened', 'light'].includes(raw.gfSweetMode)
    ? raw.gfSweetMode
    : base.gfSweetMode;

  const customRecipes = Array.isArray(raw.customRecipes)
    ? raw.customRecipes
        .filter(isValidCustomRecipe)
        .map((r) => ({
          ...r,
          mins: r.cat === 'food' ? (r.mins || parseMinsFromDevice(r.device)) : 4,
          usesMilkCarafe: r.usesMilkCarafe ?? /奶壺|LatteCrema/i.test(r.device || ''),
          needsHotMelt: r.needsHotMelt ?? (r.ingredients || []).some((i) => /朱古力醬|可可粉|白朱古力/i.test(i)),
          needsWhisk: r.needsWhisk ?? (r.ingredients || []).some((i) => /茶粉/.test(i))
        }))
    : [];

  const checkedItems = {};
  if (raw.checkedItems && typeof raw.checkedItems === 'object') {
    Object.entries(raw.checkedItems).forEach(([k, v]) => {
      if (v && !containsShrimp(k) && !containsTomato(k)) checkedItems[k] = true;
    });
  }

  let pantryItems = {};
  if (raw.pantryItems && typeof raw.pantryItems === 'object') {
    Object.entries(raw.pantryItems).forEach(([k, v]) => {
      if (v && !containsShrimp(k) && !containsTomato(k)) pantryItems[k] = true;
    });
  } else if (fallbackPantry) {
    pantryItems = buildDefaultPantry();
  }

  const favorites = {};
  if (raw.favorites && typeof raw.favorites === 'object') {
    Object.entries(raw.favorites).forEach(([k, v]) => {
      if (v) favorites[k] = true;
    });
  }

  const targets = {
    bf: {
      kcal: Number(raw.targets?.bf?.kcal) || DEFAULT_TARGETS.bf.kcal,
      protein: Number(raw.targets?.bf?.protein) || DEFAULT_TARGETS.bf.protein,
      sugar: Number(raw.targets?.bf?.sugar) ?? DEFAULT_TARGETS.bf.sugar,
      caffeine: Number(raw.targets?.bf?.caffeine) || DEFAULT_TARGETS.bf.caffeine
    },
    gf: {
      kcal: Number(raw.targets?.gf?.kcal) || DEFAULT_TARGETS.gf.kcal,
      protein: Number(raw.targets?.gf?.protein) || DEFAULT_TARGETS.gf.protein,
      sugar: Math.min(6, Number(raw.targets?.gf?.sugar) ?? DEFAULT_TARGETS.gf.sugar),
      caffeine: Number(raw.targets?.gf?.caffeine) || DEFAULT_TARGETS.gf.caffeine
    }
  };

  const baseFoods = BASE_RECIPES.filter((r) => r.cat === 'food');
  const baseBfs = BASE_RECIPES.filter((r) => r.cat === 'bf');
  const baseGfs = BASE_RECIPES.filter((r) => r.cat === 'gf');

  const allAllowed = [...BASE_RECIPES, ...customRecipes];
  const foodIds = new Set(allAllowed.filter((r) => r.cat === 'food').map((r) => r.id));
  const bfIds = new Set(allAllowed.filter((r) => r.cat === 'bf').map((r) => r.id));
  const gfIds = new Set(allAllowed.filter((r) => r.cat === 'gf').map((r) => r.id));

  const plan = {};
  if (raw.plan && typeof raw.plan === 'object') {
    ALL_DAYS.forEach((d, idx) => {
      const slot = raw.plan[d.key];
      if (!slot || typeof slot !== 'object') return;
      const foodId = foodIds.has(slot.foodId) ? slot.foodId : baseFoods[idx % baseFoods.length].id;
      const bfId = bfIds.has(slot.bfId) ? slot.bfId : baseBfs[idx % baseBfs.length].id;
      const gfId = gfIds.has(slot.gfId) ? slot.gfId : baseGfs[idx % baseGfs.length].id;
      const gfRecipe = allAllowed.find((r) => r.id === gfId);
      const gfTemp = gfRecipe?.supportsTemp
        ? (slot.gfTemp === 'hot' ? 'hot' : 'iced')
        : 'iced';
      plan[d.key] = { foodId, bfId, gfId, gfTemp };
    });
  }

  return {
    activeDays: sortedActiveDays,
    dietMode,
    gfSweetMode,
    liteSwap: Boolean(raw.liteSwap),
    plan,
    checkedItems,
    pantryItems,
    favorites,
    customRecipes,
    targets
  };
}

export function loadState() {
  try {
    const currentRaw = localStorage.getItem(STORAGE_KEY);
    if (currentRaw) {
      state = sanitizeState(JSON.parse(currentRaw));
      return state;
    }
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      state = sanitizeState(JSON.parse(legacyRaw));
      // Ensure new default pantry staples are seeded if migrating
      Object.entries(INGREDIENT_META).forEach(([k, v]) => {
        if (v.defaultPantry && state.pantryItems[k] === undefined) {
          state.pantryItems[k] = true;
        }
      });
      saveState();
      return state;
    }
  } catch {
    // Fallback to clean initial state
  }
  state = createInitialState();
  return state;
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function setState(nextState) {
  state = sanitizeState(nextState);
  saveState();
  return state;
}

export function getAllRecipes(targetState = state) {
  return [...BASE_RECIPES, ...(targetState.customRecipes || [])].filter(isValidCustomRecipe);
}

export function getRecipeById(id, targetState = state) {
  const all = getAllRecipes(targetState);
  return all.find((r) => r.id === id) || all[0];
}

export function getEffectiveItem(recipe, targetState = state) {
  return getEffectiveRecipe(recipe, targetState.liteSwap);
}

export function addCustomRecipe(recipe) {
  state.customRecipes = [...(state.customRecipes || []), recipe];
  saveState();
}

export function updateCustomRecipe(id, patch) {
  state.customRecipes = (state.customRecipes || []).map((r) =>
    r.id === id ? { ...r, ...patch } : r
  );
  saveState();
}

export function deleteCustomRecipe(id) {
  state.customRecipes = (state.customRecipes || []).filter((r) => r.id !== id);
  if (state.favorites?.[id]) delete state.favorites[id];

  // Replace any scheduled slot referencing deleted custom recipe
  const defaults = {
    food: BASE_RECIPES.find((r) => r.cat === 'food').id,
    bf: BASE_RECIPES.find((r) => r.cat === 'bf').id,
    gf: BASE_RECIPES.find((r) => r.cat === 'gf').id
  };
  Object.values(state.plan || {}).forEach((slot) => {
    if (slot.foodId === id) slot.foodId = defaults.food;
    if (slot.bfId === id) slot.bfId = defaults.bf;
    if (slot.gfId === id) slot.gfId = defaults.gf;
  });

  saveState();
}
