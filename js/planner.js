import { ALL_DAYS, INGREDIENT_META } from './constants.js';
import { getEffectiveRecipe } from './recipes.js';
import { state, getAllRecipes, getRecipeById, saveState } from './state.js';

function isFreshIngredient(name) {
  return Boolean(INGREDIENT_META[name]?.fresh);
}

function pickSmartCandidate(pool, usedIds, preferMode, usedFreshSet, favorites = {}, pureBlindBox = false) {
  let candidates = pool.filter((r) => !usedIds.has(r.id));
  if (candidates.length === 0) candidates = [...pool];

  if (pureBlindBox) {
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    usedIds.add(chosen.id);
    return chosen;
  }

  const scored = candidates.map((r) => {
    let score = 1.0;

    if (preferMode && preferMode !== 'balanced' && r.mode === preferMode) {
      score += 2.4;
    }

    if (favorites[r.id]) {
      score += 0.4;
    }

    // Encourage sharing perishable fresh ingredients across the week to cut waste
    if (usedFreshSet.size > 0) {
      let overlapCount = 0;
      let newFreshCount = 0;
      (r.ingredients || []).forEach((ing) => {
        if (!isFreshIngredient(ing)) return;
        if (usedFreshSet.has(ing)) overlapCount += 1;
        else newFreshCount += 1;
      });
      if (overlapCount > 0) {
        score += Math.min(6.0, overlapCount * 2.5);
      }
      score = Math.max(0.25, score - newFreshCount * 0.25);
    }

    return { recipe: r, weight: score };
  });

  const totalWeight = scored.reduce((sum, item) => sum + item.weight, 0);
  let rVal = Math.random() * totalWeight;
  let chosen = scored[scored.length - 1].recipe;

  for (const item of scored) {
    rVal -= item.weight;
    if (rVal <= 0) {
      chosen = item.recipe;
      break;
    }
  }

  usedIds.add(chosen.id);
  (chosen.ingredients || []).forEach((ing) => {
    if (isFreshIngredient(ing)) usedFreshSet.add(ing);
  });

  return chosen;
}

export function generateWeeklyPlan(pureBlindBox = false, targetState = state, persist = true) {
  const all = getAllRecipes(targetState);
  const foods = all.filter((r) => r.cat === 'food');
  const bfs = all.filter((r) => r.cat === 'bf');
  const gfs = all.filter((r) => r.cat === 'gf');

  const usedFood = new Set();
  const usedBf = new Set();
  const usedGf = new Set();
  const usedFreshSet = new Set();

  // Schedule active days first so fresh-ingredient affinity clusters on days the couple actually cooks
  const activeSet = new Set(targetState.activeDays || []);
  const orderedDays = [
    ...ALL_DAYS.filter((d) => activeSet.has(d.key)),
    ...ALL_DAYS.filter((d) => !activeSet.has(d.key))
  ];

  const nextPlan = {};

  orderedDays.forEach((d, idx) => {
    const food = pickSmartCandidate(
      foods,
      usedFood,
      targetState.dietMode,
      usedFreshSet,
      targetState.favorites,
      pureBlindBox
    );

    let bfPool = bfs;
    if (!pureBlindBox) {
      const wantTag = idx % 2 === 0 ? '朱古力奶香' : '甜氣泡';
      const filtered = bfs.filter((r) => r.tag === wantTag);
      if (filtered.length > 0) bfPool = filtered;
    }
    const bf = pickSmartCandidate(
      bfPool,
      usedBf,
      targetState.dietMode,
      usedFreshSet,
      targetState.favorites,
      pureBlindBox
    );

    let gfPool = gfs;
    if (targetState.gfSweetMode === 'unsweetened') {
      const sub = gfs.filter((r) => r.tag === '走甜');
      if (sub.length > 0) gfPool = sub;
    } else if (targetState.gfSweetMode === 'light') {
      const sub = gfs.filter((r) => r.tag === '微甜');
      if (sub.length > 0) gfPool = sub;
    } else if (!pureBlindBox) {
      const wantSweet = idx % 2 === 0 ? '走甜' : '微甜';
      const sub = gfs.filter((r) => r.tag === wantSweet);
      if (sub.length > 0) gfPool = sub;
    }
    const gf = pickSmartCandidate(
      gfPool,
      usedGf,
      targetState.dietMode,
      usedFreshSet,
      targetState.favorites,
      pureBlindBox
    );

    const defaultTemp = gf.supportsTemp ? (idx % 2 === 0 ? 'iced' : 'hot') : 'iced';

    nextPlan[d.key] = {
      foodId: food.id,
      bfId: bf.id,
      gfId: gf.id,
      gfTemp: defaultTemp
    };
  });

  targetState.plan = nextPlan;
  if (persist) saveState();
  return nextPlan;
}

export function rerollSlot(dayKey, slotType) {
  const all = getAllRecipes();
  const pool = all.filter((r) => r.cat === slotType);
  const currentId = state.plan[dayKey][slotType + 'Id'];

  const usedInActiveWeek = new Set(
    state.activeDays
      .filter((k) => k !== dayKey)
      .map((k) => state.plan[k]?.[slotType + 'Id'])
      .filter(Boolean)
  );

  let filtered = pool.filter((r) => r.id !== currentId);

  if (slotType === 'gf') {
    if (state.gfSweetMode === 'unsweetened') {
      const sub = filtered.filter((r) => r.tag === '走甜');
      if (sub.length) filtered = sub;
    } else if (state.gfSweetMode === 'light') {
      const sub = filtered.filter((r) => r.tag === '微甜');
      if (sub.length) filtered = sub;
    }
  }

  // Prefer unused recipes within active days
  const unused = filtered.filter((r) => !usedInActiveWeek.has(r.id));
  if (unused.length > 0) filtered = unused;
  if (filtered.length === 0) filtered = pool;

  const next = filtered[Math.floor(Math.random() * filtered.length)];
  state.plan[dayKey][slotType + 'Id'] = next.id;
  if (slotType === 'gf' && !next.supportsTemp) {
    state.plan[dayKey].gfTemp = 'iced';
  }
  saveState();
  return next;
}

export function getSharedIngredientsSummary(targetState = state) {
  const counts = {};
  (targetState.activeDays || []).forEach((dayKey) => {
    const slot = targetState.plan[dayKey];
    if (!slot) return;
    const daySeen = new Set();
    [slot.foodId, slot.bfId, slot.gfId].forEach((id) => {
      const eff = getEffectiveRecipe(getRecipeById(id, targetState), targetState.liteSwap);
      (eff.ingredients || []).forEach((ing) => {
        if (INGREDIENT_META[ing]?.fresh) {
          daySeen.add(ing);
        }
      });
    });
    daySeen.forEach((ing) => {
      counts[ing] = (counts[ing] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, days]) => ({ name, days }));
}
