import { state, getAllRecipes, getEffectiveItem, saveState } from '../state.js';
import { getNormalizedSteps } from '../recipes.js';
import { escapeHtml } from './utils.js';

let libCat = 'all';
let libTag = 'all';

export function setLibCat(cat) {
  libCat = cat || 'all';
  document.querySelectorAll('#lib-cat-group .chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.cat === libCat);
  });
  renderLibraryView();
}

export function setLibTag(tag) {
  libTag = tag || 'all';
  document.querySelectorAll('#lib-tag-group .chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.tag === libTag);
  });
  renderLibraryView();
}

export function toggleFav(id) {
  state.favorites = state.favorites || {};
  state.favorites[id] = !state.favorites[id];
  saveState();
  renderLibraryView();
}

export function renderLibraryView() {
  const searchInput = document.getElementById('lib-search');
  const clearBtn = document.getElementById('btn-clear-search');
  const rawQuery = searchInput ? searchInput.value : '';
  const q = rawQuery.trim().toLowerCase();

  if (clearBtn) clearBtn.hidden = rawQuery.length === 0;

  const all = getAllRecipes().map((recipe) => getEffectiveItem(recipe));
  const favCount = all.filter((r) => state.favorites?.[r.id]).length;

  const setChipLabel = (cat, text) => {
    const el = document.querySelector(`#lib-cat-group [data-cat="${cat}"]`);
    if (el) el.textContent = text;
  };
  setChipLabel('all', `全部 (${all.length})`);
  setChipLabel('food', `🍳 氣炸鍋 (${all.filter((r) => r.cat === 'food').length})`);
  setChipLabel('bf', `🧊 男朋友 (${all.filter((r) => r.cat === 'bf').length})`);
  setChipLabel('gf', `🍵 女朋友 (${all.filter((r) => r.cat === 'gf').length})`);
  setChipLabel('fav', `❤️ 收藏 (${favCount})`);

  const filtered = all.filter((r) => {
    if (libCat === 'fav') {
      if (!state.favorites?.[r.id]) return false;
    } else if (libCat !== 'all' && r.cat !== libCat) {
      return false;
    }
    if (libTag !== 'all' && r.tag !== libTag) return false;
    if (q) {
      const stepsText = getNormalizedSteps(r)
        .map((s) => `${s.title} ${s.detail}`)
        .join(' ');
      const hay = `${r.name} ${r.tag} ${r.device} ${(r.ingredients || []).join(' ')} ${(r.portions || []).join(' ')} ${r.steps || ''} ${stepsText} ${r.tips || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const grid = document.getElementById('recipe-grid');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state-box">搵唔到符合條件嘅食譜，試下清除搜尋字眼或轉其他標籤 ☕</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((r) => {
      const catLabel =
        r.cat === 'food' ? '🍳 氣炸鍋' : r.cat === 'bf' ? '🧊 男朋友凍飲' : '🍵 女朋友茶咖';
      const isFav = Boolean(state.favorites?.[r.id]);
      const isCustom = String(r.id).startsWith('custom_');
      const stepCount = getNormalizedSteps(r).length;
      const tagClass =
        r.tag === '走甜'
          ? 'badge-green'
          : r.tag === '微甜' || r.tag === '高蛋白'
          ? 'badge-amber'
          : r.tag === '甜氣泡'
          ? 'badge-blue'
          : 'badge-choco';

      return `
        <article class="recipe-card">
          <div>
            <div class="recipe-card-top">
              <div class="badge-row">
                <span class="badge">${catLabel}</span>
                <span class="badge ${tagClass}">${escapeHtml(r.tag)}</span>
                ${r.isSwapped ? '<span class="badge badge-amber">⚡ 輕盈替換</span>' : ''}
                ${isCustom ? '<span class="badge badge-amber">✨ 自訂</span>' : ''}
              </div>
              <button class="fav-btn" type="button" data-action="toggle-fav" data-id="${escapeHtml(r.id)}" aria-label="收藏 ${escapeHtml(r.name)}">${isFav ? '❤️' : '🤍'}</button>
            </div>
            <h4>${escapeHtml(r.name)}</h4>
            <div class="badge-row num">
              <span class="badge">${escapeHtml(r.device)}</span>
              <span class="badge">${r.kcal} kcal</span>
              <span class="badge">蛋白 ${r.protein}g</span>
              <span class="badge">糖 ${r.sugar}g</span>
              ${r.caffeine ? `<span class="badge">☕ ${r.caffeine}mg</span>` : ''}
              <span class="badge badge-green">📖 ${stepCount}步教學</span>
            </div>
          </div>
          <div class="recipe-card-footer">
            <span class="recipe-ing-preview">${escapeHtml((r.ingredients || []).join(' · '))}</span>
            <button class="recipe-action-btn" type="button" data-action="open-detail" data-id="${escapeHtml(r.id)}">逐步教學 / 排入</button>
          </div>
        </article>
      `;
    })
    .join('');
}
