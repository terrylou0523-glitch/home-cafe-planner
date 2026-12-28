import test from 'node:test';
import assert from 'node:assert/strict';
import { BASE_RECIPES, getEffectiveRecipe, getNormalizedSteps } from '../js/recipes.js';
import { aggregateShopping } from '../js/shopping.js';
import { createInitialState, getAllRecipes, getRecipeById, isValidCustomRecipe, state } from '../js/state.js';
import { renderLibraryView } from '../js/ui/libraryView.js';
import { openRecipeDetailModal, openSyncModal } from '../js/ui/modals.js';

const variants = BASE_RECIPES.filter(r => r.liteSwap);
const lite = id => getEffectiveRecipe(getRecipeById(id), true);
const instructions = r => getNormalizedSteps(r).map(s => s.title + ' ' + s.detail).join(' ');
const display = r => [r.name, r.steps, r.tips, ...r.portions, instructions(r)].join(' ');

test('all 150 recipes are selectable and switching back restores the originals', () => {
  const snapshot = structuredClone(BASE_RECIPES);
  assert.equal(getAllRecipes().length, 150);
  assert.equal(new Set(BASE_RECIPES.map(r => r.id)).size, 150);
  assert.equal(variants.length, 31);
  for (const r of BASE_RECIPES) {
    const active = getEffectiveRecipe(r, true);
    const plain = getEffectiveRecipe(r, false);
    assert.equal(active.isSwapped, Boolean(r.liteSwap), r.id);
    if (!r.liteSwap) assert.deepEqual(plain, active);
    assert.deepEqual(plain, { ...r, isSwapped: false, swapNotes: [] });
    assert.ok(isValidCustomRecipe(active), r.id);
  }
  assert.deepEqual(BASE_RECIPES, snapshot);
});

for (const r of variants) {
  test(r.id + ' updates quantities, short and detailed instructions, and shopping', () => {
    const result = lite(r.id);
    const swap = r.liteSwap;
    assert.notEqual(result.steps, r.steps);
    assert.notEqual(instructions(result), instructions(r));
    assert.deepEqual(result.detailedSteps.map(s => s.time), r.detailedSteps.map(s => s.time));
    assert.equal(result.sugar, swap.sugar);
    assert.equal(result.kcal, swap.kcal);
    assert.equal(result.protein, swap.protein);
    assert.equal(result.ingredients.length, new Set(result.ingredients).size);
    assert.equal(result.portions.length, result.ingredients.length);
    assert.doesNotMatch(result.portions.join(' '), /適量|無糖無糖/);
    for (const item of result.ingredients) {
      assert.ok(result.portions.some(p => p.includes(item)), item + ' missing portion');
    }
    const expected = new Set(r.ingredients);
    for (const [before, after] of swap.replacements ?? []) {
      assert.ok(expected.delete(before));
      expected.add(after);
      // 無糖雪碧 legitimately contains 雪碧 as a substring.
      assert.ok(!display(result).replaceAll(after, '').includes(before), before);
    }
    for (const item of swap.addIng ?? []) expected.add(item);
    assert.deepEqual(new Set(result.ingredients), expected);
    for (const item of [...(swap.replacements ?? []).map(pair => pair[1]), ...(swap.addIng ?? [])]) {
      const word = item.replace('清淨園低卡', '');
      assert.ok(result.steps.includes(word), word + ' missing from summary');
      assert.ok(instructions(result).includes(word), word + ' missing from guide');
    }

    const slot = { foodId: 'f02', bfId: 'b04', gfId: 'g01', [r.cat + 'Id']: r.id };
    const plan = { ...createInitialState(), plan: { mon: slot }, activeDays: ['mon'], liteSwap: true };
    const shopping = aggregateShopping(plan);
    const others = Object.values(slot).filter(id => id !== r.id).flatMap(id => getRecipeById(id).ingredients);
    const actual = [...shopping.hktv, ...shopping.superMkt].map(item => item.name);
    assert.deepEqual(new Set(actual), new Set([...expected, ...others, '氣炸鍋專用紙盤']));
  });
}

test('swapped cocoa, tea, toast and yoghurt use the right technique', () => {
  for (const id of ['b01', 'b02', 'b21', 'b34', 'b35']) {
    assert.doesNotMatch(display(lite(id)), /朱古力醬|可可粉 15g/);
    assert.match(display(lite(id)), /無糖可可粉 1 茶匙/);
  }
  assert.match(instructions(lite('b35')), /35ml 熱水/);
  assert.doesNotMatch(display(lite('b35')), /Espresso/);
  assert.equal(lite('f20').needsHotMelt, false);
  assert.match(instructions(lite('f20')), /香蕉壓成蓉/);
  for (const id of ['f03', 'f28']) assert.doesNotMatch(display(lite(id)), /牛角包|解凍|酥皮/);
  for (const id of ['f22', 'f24', 'f35', 'f44']) assert.doesNotMatch(display(lite(id)), /室溫軟化|忌廉芝士|芥末/);
  assert.doesNotMatch(display(lite('b50')), /桂花/);
});

test('juice and syrup changes are measured in both the portions and guide', () => {
  for (const [id, juice, soda] of [['b03', 80, 80], ['b26', 50, 120]]) {
    const r = lite(id);
    assert.ok(r.portions.some(p => p.includes('蘋果汁 ' + juice + 'ml')));
    assert.ok(r.portions.some(p => p.includes('無糖梳打水 ' + soda + 'ml')));
    for (const text of [instructions(r), r.steps]) {
      assert.ok(text.includes(juice + 'ml'));
      assert.ok(text.includes(soda + 'ml 無糖梳打水'));
    }
  }
  assert.match(instructions(lite('b08')), /1 茶匙/);
  assert.doesNotMatch(display(lite('b08')), /1.5 湯匙/);
  assert.match(display(lite('b37')), /130ml（奶蓋 20ml，凍奶壺 110ml）/);
});

test('library search, recipe detail and paired timer read the same active recipe', t => {
  const nodes = { 'lib-search': {}, 'recipe-grid': {}, 'detail-title': {}, 'detail-body': {},
    'sync-modal-title': {}, 'timer-subtitle': {}, 'sync-care-banner': {}, 'sync-steps-container': {} };
  const oldState = structuredClone(state);
  globalThis.document = { getElementById: id => nodes[id], querySelector: () => null, querySelectorAll: () => [] };
  globalThis.window = {};
  t.after(() => {
    Object.assign(state, oldState);
    delete globalThis.document;
    delete globalThis.window;
  });
  state.liteSwap = true;
  state.plan.mon = { foodId: 'f20', bfId: 'b35', gfId: 'g01', gfTemp: 'iced' };
  nodes['lib-search'].value = lite('b35').name;
  renderLibraryView();
  assert.match(nodes['recipe-grid'].innerHTML, /低卡可可港式鴛鴦冷萃/);
  assert.match(nodes['recipe-grid'].innerHTML, /115 kcal/);
  openRecipeDetailModal('b35');
  openSyncModal('mon');
  for (const id of ['detail-body', 'sync-steps-container']) {
    const html = nodes[id].innerHTML.replace(/<div class="swap-callout">.*?<\/div>/g, '');
    assert.match(html, /35ml 熱水/);
    assert.doesNotMatch(html, /朱古力醬|可可粉 15g/);
  }
  state.liteSwap = false;
  renderLibraryView();
  assert.doesNotMatch(nodes['recipe-grid'].innerHTML, /低卡可可港式鴛鴦冷萃/);
  openRecipeDetailModal('b35');
  assert.match(nodes['detail-body'].innerHTML, /好時朱古力醬 15g/);
});
