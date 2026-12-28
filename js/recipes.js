// Complete 150-recipe database (50 Xiaomi Air Fryer Breakfasts + 50 Boyfriend Iced Drinks + 50 Girlfriend Tea-Coffee)
// 100% Shrimp-Free, 100% Tomato-Free, 100% Caffeinated Drinks, Girlfriend Sugar <= 5g

import { FOOD_RECIPES } from './recipes/food.js';
import { BF_RECIPES } from './recipes/bf.js';
import { GF_RECIPES } from './recipes/gf.js';

export const BASE_RECIPES = [...FOOD_RECIPES, ...BF_RECIPES, ...GF_RECIPES];

export function getNormalizedSteps(recipe) {
  if (Array.isArray(recipe?.detailedSteps) && recipe.detailedSteps.length > 0) {
    return recipe.detailedSteps.map((step, idx) => ({
      title: String(step.title || `步驟 ${idx + 1}`),
      time: String(step.time || ''),
      detail: String(step.detail || '')
    }));
  }

  const raw = String(recipe?.steps || '').trim();
  if (!raw) return [];

  const parts = raw.includes('\n')
    ? raw.split(/\n+/)
    : raw.includes('→')
    ? raw.split(/\s*→\s*/)
    : raw.split(/(?<=[。；])\s*/);

  const cleaned = parts.map((p) => p.trim()).filter(Boolean);
  if (cleaned.length <= 1) {
    return [{ title: '步驟 1', time: '', detail: raw }];
  }

  return cleaned.map((detail, idx) => ({
    title: `步驟 ${idx + 1}`,
    time: '',
    detail
  }));
}

export function getEffectiveRecipe(recipe, liteSwap) {
  if (!liteSwap || !recipe?.liteSwap) {
    return { ...recipe, isSwapped: false, swapNotes: [] };
  }

  const swap = recipe.liteSwap;
  let nextIngredients = [...(recipe.ingredients || [])];
  let nextPortions = Array.isArray(recipe.portions) ? [...recipe.portions] : null;
  const swapNotes = [];

  if (Array.isArray(swap.replacements)) {
    swap.replacements.forEach(([fromIng, toIng]) => {
      const idx = nextIngredients.indexOf(fromIng);
      if (idx !== -1) {
        nextIngredients[idx] = toIng;
      } else if (!nextIngredients.includes(toIng)) {
        nextIngredients.push(toIng);
      }

      if (nextPortions) {
        nextPortions = nextPortions.map((line) =>
          line.includes(fromIng) ? line.split(fromIng).join(toIng) : line
        );
      }
      swapNotes.push(`${fromIng} → ${toIng}`);
    });
  }

  if (Array.isArray(swap.addIng)) {
    swap.addIng.forEach((ing) => {
      if (!nextIngredients.includes(ing)) {
        nextIngredients.push(ing);
      }
      if (nextPortions && !nextPortions.some((line) => line.includes(ing))) {
        nextPortions.push(`${ing} 適量（輕盈低糖替換）`);
      }
      swapNotes.push(`加入 ${ing}`);
    });
  }

  if (swap.altIng && !Array.isArray(swap.replacements) && !Array.isArray(swap.addIng)) {
    if (!nextIngredients.includes(swap.altIng)) {
      nextIngredients.push(swap.altIng);
    }
    if (nextPortions && !nextPortions.some((line) => line.includes(swap.altIng))) {
      nextPortions.push(`${swap.altIng} 適量`);
    }
    swapNotes.push(`加入 ${swap.altIng}`);
  }

  // Match by ingredient name, not by array position. Some recipes list the
  // portions in preparation order rather than shopping-list order.
  for (const [ingredient, amount] of Object.entries(swap.portionOverrides || {})) {
    if (!nextPortions || !nextIngredients.includes(ingredient)) continue;
    const index = nextPortions.findIndex((line) => line.includes(ingredient));
    const line = `${ingredient} ${amount}`;
    if (index < 0) nextPortions.push(line);
    else nextPortions[index] = line;
  }

  if (swap.note) {
    swapNotes.push(swap.note);
  } else if (swapNotes.length === 0 && swap.name && swap.name !== recipe.name) {
    swapNotes.push('已調整果汁／糖漿比例作減糖處理');
  }

  // Guide numbers match the visible steps. Preserve their times and any
  // unaffected instructions, without editing the original recipe in place.
  const detailedSteps = recipe.detailedSteps?.map((step, index) => ({
    ...step,
    ...swap.guide?.[index + 1]
  }));
  const needsHotMelt = recipe.cat !== 'food' && nextIngredients.some((ing) =>
    /朱古力醬|可可粉|白朱古力/i.test(ing)
  );

  return {
    ...recipe,
    name: swap.name ?? recipe.name,
    kcal: swap.kcal ?? recipe.kcal,
    protein: swap.protein ?? recipe.protein,
    sugar: swap.sugar ?? recipe.sugar,
    ingredients: nextIngredients,
    portions: nextPortions || recipe.portions,
    steps: swap.steps ?? recipe.steps,
    detailedSteps,
    tips: swap.tips ?? recipe.tips,
    needsHotMelt,
    isSwapped: true,
    swapNotes
  };
}
