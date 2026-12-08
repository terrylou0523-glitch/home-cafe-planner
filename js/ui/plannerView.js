import { ALL_DAYS } from '../constants.js';
import { state, getRecipeById, getEffectiveItem, saveState } from '../state.js';
import { getSharedIngredientsSummary } from '../planner.js';
import { escapeHtml } from './utils.js';

export function renderPlannerView(popTarget = null) {
  // Sync Diet Mode & GF Sweet Mode active chips directly from state (fixes reload mismatch!)
  document.querySelectorAll('#diet-mode-group .chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.dietMode);
  });
  document.querySelectorAll('#gf-sweet-group .chip').forEach((btn) => {
    btn.classList.toggle('active-matcha', btn.dataset.sweet === state.gfSweetMode);
  });

  const chk1 = document.getElementById('lite-swap-checkbox');
  if (chk1) chk1.checked = state.liteSwap;
  const chk2 = document.getElementById('lite-swap-checkbox-2');
  if (chk2) chk2.checked = state.liteSwap;

  // Render 7-day compact pills
  const dayTogglesEl = document.getElementById('day-toggles');
  if (dayTogglesEl) {
    dayTogglesEl.innerHTML = ALL_DAYS.map((d) => {
      const selected = state.activeDays.includes(d.key);
      return `<button class="day-pill ${selected ? 'selected' : ''}" type="button" data-day="${d.key}" aria-pressed="${selected}">${d.shortLabel}</button>`;
    }).join('');
  }

  // Render shared fresh-ingredient insight ribbon
  const ribbonEl = document.getElementById('shared-ingredients-ribbon');
  if (ribbonEl) {
    const shared = getSharedIngredientsSummary(state);
    if (shared.length > 0 && state.activeDays.length >= 2) {
      ribbonEl.hidden = false;
      ribbonEl.innerHTML = `
        <span>🌿 本週共用新鮮食材減廢：</span>
        ${shared.map((s) => `<span class="shared-chip num">${escapeHtml(s.name)} ×${s.days}日</span>`).join('')}
      `;
    } else {
      ribbonEl.hidden = true;
      ribbonEl.innerHTML = '';
    }
  }

  // Render Day Cards
  const grid = document.getElementById('week-grid');
  if (!grid) return;

  grid.innerHTML = state.activeDays
    .map((dayKey, index) => {
      const dayInfo = ALL_DAYS.find((d) => d.key === dayKey);
      const slot = state.plan[dayKey];
      if (!slot) return '';

      const food = getEffectiveItem(getRecipeById(slot.foodId));
      const bf = getEffectiveItem(getRecipeById(slot.bfId));
      const gf = getEffectiveItem(getRecipeById(slot.gfId));

      const bfTotalKcal = food.kcal + bf.kcal;
      const bfTotalPro = food.protein + bf.protein;
      const bfTotalSugar = food.sugar + bf.sugar;

      const gfTotalKcal = food.kcal + gf.kcal;
      const gfTotalPro = food.protein + gf.protein;
      const gfTotalSugar = food.sugar + gf.sugar;

      const bfTagClass = bf.tag === '朱古力奶香' ? 'badge-choco' : 'badge-blue';
      const gfTagClass = gf.tag === '走甜' ? 'badge-green' : 'badge-amber';

      const popFood = popTarget && popTarget.dayKey === dayKey && popTarget.slotType === 'food' ? 'slot-pop' : '';
      const popBf = popTarget && popTarget.dayKey === dayKey && popTarget.slotType === 'bf' ? 'slot-pop' : '';
      const popGf = popTarget && popTarget.dayKey === dayKey && popTarget.slotType === 'gf' ? 'slot-pop' : '';

      return `
        <article class="day-card" style="animation-delay:${Math.min(index * 40, 200)}ms">
          <div class="day-card-header">
            <div class="day-title-wrap">
              <span class="day-squircle">${escapeHtml(dayInfo.label)}</span>
              <span class="day-subtag num">${escapeHtml(food.device)}</span>
            </div>
            <button class="sync-btn" type="button" data-action="open-sync" data-day="${dayKey}">
              <span>⏱️</span>
              <span>10分鐘同步</span>
            </button>
          </div>

          <!-- Shared Air Fryer Food -->
          <div class="meal-row ${popFood}">
            <div class="meal-row-top">
              <span class="meal-role">🍳 共用氣炸鍋早餐</span>
              <div class="meal-actions">
                <button class="icon-reroll-btn" type="button" data-action="reroll" data-day="${dayKey}" data-slot="food" aria-label="隨機換一款早餐" title="換一款">🎲</button>
              </div>
            </div>
            <button class="meal-title-btn" type="button" data-action="detail" data-recipe="${escapeHtml(food.id)}">
              <span>${escapeHtml(food.name)}${food.isSwapped ? ' ⚡' : ''}</span>
              <span class="meal-title-chevron" aria-hidden="true">›</span>
            </button>
            <div class="badge-row num">
              <span class="badge badge-amber">${escapeHtml(food.tag)}</span>
              <span class="badge">${food.kcal} kcal</span>
              <span class="badge">蛋白 ${food.protein}g</span>
              <span class="badge">糖 ${food.sugar}g</span>
            </div>
          </div>

          <!-- Boyfriend Iced Drink -->
          <div class="meal-row bf-row ${popBf}">
            <div class="meal-row-top">
              <span class="meal-role">🧊 男朋友 · 全凍飲</span>
              <div class="meal-actions">
                <button class="icon-reroll-btn" type="button" data-action="reroll" data-day="${dayKey}" data-slot="bf" aria-label="隨機換一杯男朋友凍飲" title="換一杯">🎲</button>
              </div>
            </div>
            <button class="meal-title-btn" type="button" data-action="detail" data-recipe="${escapeHtml(bf.id)}">
              <span>${escapeHtml(bf.name)}${bf.isSwapped ? ' ⚡' : ''}</span>
              <span class="meal-title-chevron" aria-hidden="true">›</span>
            </button>
            <div class="badge-row num">
              <span class="badge ${bfTagClass}">${escapeHtml(bf.tag)}</span>
              <span class="badge">${escapeHtml(bf.device)}</span>
              <span class="badge">☕ ${bf.caffeine}mg</span>
              <span class="badge">糖 ${bf.sugar}g</span>
            </div>
          </div>

          <!-- Girlfriend Matcha/Tea-Coffee -->
          <div class="meal-row gf-row ${popGf}">
            <div class="meal-row-top">
              <span class="meal-role">🍵 女朋友 · 茶咖 (${slot.gfTemp === 'hot' ? '熱飲' : '凍飲'})</span>
              <div class="meal-actions">
                ${
                  gf.supportsTemp
                    ? `<div class="temp-segment" role="group" aria-label="選擇凍飲或熱飲">
                        <button class="temp-seg-btn ${slot.gfTemp === 'iced' ? 'active-iced' : ''}" type="button" data-action="set-gf-temp" data-day="${dayKey}" data-temp="iced">🧊 凍</button>
                        <button class="temp-seg-btn ${slot.gfTemp === 'hot' ? 'active-hot' : ''}" type="button" data-action="set-gf-temp" data-day="${dayKey}" data-temp="hot">♨️ 熱</button>
                      </div>`
                    : `<span class="badge badge-blue">🧊 限定凍飲</span>`
                }
                <button class="icon-reroll-btn" type="button" data-action="reroll" data-day="${dayKey}" data-slot="gf" aria-label="隨機換一杯女朋友飲品" title="換一杯">🎲</button>
              </div>
            </div>
            <button class="meal-title-btn" type="button" data-action="detail" data-recipe="${escapeHtml(gf.id)}">
              <span>${escapeHtml(gf.name)}</span>
              <span class="meal-title-chevron" aria-hidden="true">›</span>
            </button>
            <div class="badge-row num">
              <span class="badge ${gfTagClass}">${gf.tag === '走甜' ? '🍃 走甜 0g糖' : `🍯 微甜 ${gf.sugar}g糖`}</span>
              <span class="badge">${escapeHtml(gf.device)}</span>
              <span class="badge">☕ ${gf.caffeine}mg</span>
            </div>
          </div>

          <!-- Dual Nutrition Summary -->
          <div class="nutrition-summary-bar num">
            <div class="nutri-pill">
              <strong>👦 男朋友合計</strong>
              ${bfTotalKcal} kcal · 蛋白 ${bfTotalPro}g · 糖 ${bfTotalSugar}g · ☕ ${bf.caffeine}mg
            </div>
            <div class="nutri-pill">
              <strong>👧 女朋友合計</strong>
              ${gfTotalKcal} kcal · 蛋白 ${gfTotalPro}g · 糖 ${gfTotalSugar}g · ☕ ${gf.caffeine}mg
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

export function setGfTemp(dayKey, temp) {
  const slot = state.plan[dayKey];
  if (!slot) return;
  const gf = getRecipeById(slot.gfId);
  if (!gf.supportsTemp) return;
  slot.gfTemp = temp === 'hot' ? 'hot' : 'iced';
  saveState();
  renderPlannerView();
}
