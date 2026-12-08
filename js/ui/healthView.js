import { state, getRecipeById, getEffectiveItem, saveState } from '../state.js';
import { escapeHtml } from './utils.js';

export function renderHealthView() {
  const daysCount = state.activeDays.length || 1;
  const bfSum = { kcal: 0, protein: 0, sugar: 0, caffeine: 0 };
  const gfSum = { kcal: 0, protein: 0, sugar: 0, caffeine: 0 };

  state.activeDays.forEach((dayKey) => {
    const slot = state.plan[dayKey];
    if (!slot) return;
    const food = getEffectiveItem(getRecipeById(slot.foodId));
    const bf = getEffectiveItem(getRecipeById(slot.bfId));
    const gf = getEffectiveItem(getRecipeById(slot.gfId));

    bfSum.kcal += food.kcal + bf.kcal;
    bfSum.protein += food.protein + bf.protein;
    bfSum.sugar += food.sugar + bf.sugar;
    bfSum.caffeine += bf.caffeine || 0;

    gfSum.kcal += food.kcal + gf.kcal;
    gfSum.protein += food.protein + gf.protein;
    gfSum.sugar += food.sugar + gf.sugar;
    gfSum.caffeine += gf.caffeine || 0;
  });

  const avg = (val) => Math.round(val / daysCount);

  const buildPersonCard = (roleKey, title, sum) => {
    const t = state.targets[roleKey];
    const aKcal = avg(sum.kcal);
    const aPro = avg(sum.protein);
    const aSug = avg(sum.sugar);
    const aCaf = avg(sum.caffeine);

    const isAllOk =
      aKcal <= t.kcal &&
      aPro >= t.protein &&
      aSug <= t.sugar &&
      aCaf <= t.caffeine;

    const bar = (label, current, target, unit, isMin = false) => {
      const pct = Math.min(100, Math.round((current / (target || 1)) * 100));
      const ok = isMin ? current >= target : current <= target;
      const color = ok ? 'var(--matcha-600)' : 'var(--terracotta-600)';
      return `
        <div class="progress-row num">
          <div class="progress-label">
            <span>${label}</span>
            <span style="color:${color};">${current}${unit} / 目標 ${isMin ? '≥' : '≤'}${target}${unit}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${color};"></div>
          </div>
        </div>
      `;
    };

    return `
      <div class="health-card">
        <div class="health-card-head">
          <h3>${escapeHtml(title)}</h3>
          <span class="badge ${isAllOk ? 'badge-green' : 'badge-amber'}">
            ${isAllOk ? '✅ 全部達標' : '💡 可微調'}
          </span>
        </div>
        <div class="target-inputs">
          <div class="input-box">
            <label for="target-${roleKey}-kcal">熱量上限 (kcal)</label>
            <input id="target-${roleKey}-kcal" type="number" min="0" value="${t.kcal}" data-role="${roleKey}" data-field="kcal" />
          </div>
          <div class="input-box">
            <label for="target-${roleKey}-protein">最低蛋白質 (g)</label>
            <input id="target-${roleKey}-protein" type="number" min="0" value="${t.protein}" data-role="${roleKey}" data-field="protein" />
          </div>
          <div class="input-box">
            <label for="target-${roleKey}-sugar">添加糖上限 (g)</label>
            <input id="target-${roleKey}-sugar" type="number" min="0" max="${roleKey === 'gf' ? '6' : '60'}" value="${t.sugar}" data-role="${roleKey}" data-field="sugar" />
          </div>
          <div class="input-box">
            <label for="target-${roleKey}-caffeine">咖啡因上限 (mg)</label>
            <input id="target-${roleKey}-caffeine" type="number" min="0" value="${t.caffeine}" data-role="${roleKey}" data-field="caffeine" />
          </div>
        </div>
        ${bar('🔥 平均熱量', aKcal, t.kcal, ' kcal', false)}
        ${bar('💪 平均蛋白質', aPro, t.protein, 'g', true)}
        ${bar('🍬 平均添加糖', aSug, t.sugar, 'g', false)}
        ${bar('☕ 平均咖啡因', aCaf, t.caffeine, 'mg', false)}
      </div>
    `;
  };

  const container = document.getElementById('health-dashboard');
  if (!container) return;
  container.innerHTML =
    buildPersonCard('bf', '👦 男朋友（全凍飲・無蝦無蕃茄）', bfSum) +
    buildPersonCard('gf', '👧 女朋友（走甜／微甜茶咖）', gfSum);
}

export function updateTarget(role, field, val) {
  let num = Math.max(0, Number(val) || 0);
  if (role === 'gf' && field === 'sugar') {
    num = Math.min(6, num);
  }
  state.targets[role][field] = num;
  saveState();
  renderHealthView();
}
