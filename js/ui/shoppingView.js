import { state, saveState } from '../state.js';
import { aggregateShopping } from '../shopping.js';
import { escapeHtml, showToast } from './utils.js';

let shopFilter = 'all'; // 'all' | 'need'

export function setShopFilter(nextFilter) {
  shopFilter = nextFilter === 'need' ? 'need' : 'all';
  document.querySelectorAll('#shop-filter-group .chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === shopFilter);
  });
  renderShoppingView();
}

export function renderShoppingView() {
  const { hktv, superMkt, needCount, hktvNeedCount, superNeedCount, totalCount } = aggregateShopping(state);

  // Sync bottom nav shopping badge
  const navBadge = document.getElementById('nav-shop-badge');
  if (navBadge) {
    if (needCount > 0) {
      navBadge.hidden = false;
      navBadge.textContent = String(needCount);
    } else {
      navBadge.hidden = true;
    }
  }

  const subEl = document.getElementById('shopping-summary-sub');
  if (subEl) {
    subEl.textContent = `共 ${totalCount} 項食材 · 仲有 ${needCount} 項待買（撳「屋企已有」即剔走存貨）`;
  }

  const hktvPill = document.getElementById('hktv-count-pill');
  if (hktvPill) hktvPill.textContent = `${hktvNeedCount} 待買 / ${hktv.length}`;

  const superPill = document.getElementById('super-count-pill');
  if (superPill) superPill.textContent = `${superNeedCount} 待買 / ${superMkt.length}`;

  const renderList = (items) => {
    const visible = shopFilter === 'need'
      ? items.filter((it) => !it.inPantry && !it.checked)
      : items;

    if (visible.length === 0) {
      return shopFilter === 'need'
        ? '<p style="font-size:12.5px;color:var(--matcha-800);font-weight:700;margin:8px 0 0;">🎉 這一批已經全部備齊晒！</p>'
        : '<p style="font-size:12.5px;color:var(--text-sub);margin:8px 0 0;">暫無項目</p>';
    }

    return visible
      .map((it) => {
        const encoded = escapeHtml(it.name);
        return `
          <div class="shop-item ${it.checked ? 'checked' : ''} ${it.inPantry ? 'in-pantry' : ''}">
            <label>
              <input type="checkbox" data-action="toggle-check" data-item="${encoded}" ${it.checked ? 'checked' : ''} />
              <span class="item-title">
                ${encoded}
                <span class="item-meta num">${escapeHtml(it.qty)} · 本週用 ${it.uses} 次</span>
              </span>
            </label>
            <button class="pantry-btn ${it.inPantry ? 'has-item' : ''}" type="button" data-action="toggle-pantry" data-item="${encoded}">
              ${it.inPantry ? '✅ 屋企已有' : '＋ 設為常備'}
            </button>
          </div>
        `;
      })
      .join('');
  };

  const hktvEl = document.getElementById('shop-list-hktv');
  const superEl = document.getElementById('shop-list-super');
  if (hktvEl) hktvEl.innerHTML = renderList(hktv);
  if (superEl) superEl.innerHTML = renderList(superMkt);
}

export function toggleShopCheck(name, checked) {
  state.checkedItems[name] = Boolean(checked);
  saveState();
  renderShoppingView();
}

export function togglePantry(name) {
  state.pantryItems[name] = !state.pantryItems[name];
  saveState();
  renderShoppingView();
  showToast(
    state.pantryItems[name]
      ? `🏠 已將「${name}」標記為屋企常備`
      : `已從常備庫存移除「${name}」`
  );
}
