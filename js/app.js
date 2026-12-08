import { ALL_DAYS } from './constants.js';
import { state, loadState, saveState, getRecipeById } from './state.js';
import { generateWeeklyPlan, rerollSlot } from './planner.js';
import { formatShoppingCopyText } from './shopping.js';
import { subscribeTimer, toggleTimer, resetTimer } from './timer.js';
import { closeModal, closeTopModal, openModal, showToast } from './ui/utils.js';
import { renderPlannerView, setGfTemp } from './ui/plannerView.js';
import { renderShoppingView, setShopFilter, toggleShopCheck, togglePantry } from './ui/shoppingView.js';
import { renderHealthView, updateTarget } from './ui/healthView.js';
import { renderLibraryView, setLibCat, setLibTag, toggleFav } from './ui/libraryView.js';
import {
  renderTimerUI,
  syncMiniTimerBar,
  openSyncModal,
  openRecipeDetailModal,
  assignRecipeToDay,
  openAddRecipeModal,
  initCustomRecipeForm,
  openInstallSyncModal,
  copySyncLink,
  copySyncTextCode,
  importManualSync,
  handleIncomingHashSync,
  confirmIncomingSync,
  handleDeleteCustomRecipe
} from './ui/modals.js';

function renderAll(popTarget = null) {
  renderPlannerView(popTarget);
  renderShoppingView();
  renderHealthView();
  renderLibraryView();
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach((el) => el.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'shopping') renderShoppingView();
  if (viewName === 'health') renderHealthView();
  if (viewName === 'library') renderLibraryView();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleDay(dayKey) {
  if (state.activeDays.includes(dayKey)) {
    if (state.activeDays.length === 1) {
      showToast('最少保留一日早餐規劃！');
      return;
    }
    state.activeDays = state.activeDays.filter((k) => k !== dayKey);
  } else {
    state.activeDays.push(dayKey);
    state.activeDays.sort(
      (a, b) => ALL_DAYS.findIndex((d) => d.key === a) - ALL_DAYS.findIndex((d) => d.key === b)
    );
  }
  saveState();
  renderAll();
}

function setLiteSwap(checked) {
  state.liteSwap = Boolean(checked);
  saveState();
  renderAll();
  showToast(state.liteSwap ? '⚡ 已開啟低糖／全麥輕盈替換！' : '已回復原版配方');
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function bindEvents() {
  // Bottom Navigation
  document.querySelector('.bottom-nav')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (btn && btn.dataset.view) switchView(btn.dataset.view);
  });

  // Top Header Install / Sync button
  document.getElementById('open-install-btn')?.addEventListener('click', () => {
    openInstallSyncModal();
  });

  // Weekly Planner Controls
  document.getElementById('btn-generate-smart')?.addEventListener('click', () => {
    generateWeeklyPlan(false);
    renderAll();
    showToast('🎲 已智能安排本週早餐（已優先共用新鮮食材減廢）！');
  });

  document.getElementById('btn-generate-blind')?.addEventListener('click', () => {
    generateWeeklyPlan(true);
    renderAll();
    showToast('✨ 已開啟純隨機盲盒餐單（100% 無蝦・無蕃茄）！');
  });

  document.getElementById('diet-mode-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn || !btn.dataset.mode) return;
    state.dietMode = btn.dataset.mode;
    saveState();
    generateWeeklyPlan(false);
    renderAll();
  });

  document.getElementById('gf-sweet-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn || !btn.dataset.sweet) return;
    state.gfSweetMode = btn.dataset.sweet;
    saveState();
    generateWeeklyPlan(false);
    renderAll();
  });

  document.getElementById('day-toggles')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.day-pill');
    if (btn && btn.dataset.day) toggleDay(btn.dataset.day);
  });

  document.getElementById('lite-swap-checkbox')?.addEventListener('change', (e) => {
    setLiteSwap(e.target.checked);
  });
  document.getElementById('lite-swap-checkbox-2')?.addEventListener('change', (e) => {
    setLiteSwap(e.target.checked);
  });

  // Week Grid Delegation (open-sync, reroll, detail, set-gf-temp)
  document.getElementById('week-grid')?.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'open-sync') {
      openSyncModal(el.dataset.day);
    } else if (action === 'reroll') {
      const dayKey = el.dataset.day;
      const slotType = el.dataset.slot;
      const next = rerollSlot(dayKey, slotType);
      renderAll({ dayKey, slotType });
      showToast(`🎲 已更換為：${next.name}`);
    } else if (action === 'detail') {
      openRecipeDetailModal(el.dataset.recipe, () => renderAll());
    } else if (action === 'set-gf-temp') {
      setGfTemp(el.dataset.day, el.dataset.temp);
    }
  });

  // Shopping View Events
  document.getElementById('shop-filter-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (btn && btn.dataset.filter) setShopFilter(btn.dataset.filter);
  });

  document.getElementById('btn-clear-checked')?.addEventListener('click', () => {
    state.checkedItems = {};
    saveState();
    renderShoppingView();
    showToast('🔄 已重設購物車勾選狀態');
  });

  document.getElementById('btn-copy-shopping')?.addEventListener('click', async () => {
    const txt = formatShoppingCopyText(state);
    try {
      await navigator.clipboard.writeText(txt);
      showToast('📋 已複製採購清單！可直接貼去 Keep / WhatsApp');
    } catch {
      showToast('📋 清單已準備好');
    }
  });

  const handleShoppingSectionEvent = (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const item = el.dataset.item;
    if (el.dataset.action === 'toggle-check' && e.type === 'change') {
      toggleShopCheck(item, el.checked);
    } else if (el.dataset.action === 'toggle-pantry' && e.type === 'click') {
      togglePantry(item);
    }
  };
  document.getElementById('view-shopping')?.addEventListener('change', handleShoppingSectionEvent);
  document.getElementById('view-shopping')?.addEventListener('click', handleShoppingSectionEvent);

  // Health Dashboard Target Inputs
  document.getElementById('health-dashboard')?.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-role][data-field]');
    if (input) updateTarget(input.dataset.role, input.dataset.field, input.value);
  });

  // Library Search, Filters, Cards
  document.getElementById('lib-search')?.addEventListener('input', () => renderLibraryView());
  document.getElementById('btn-clear-search')?.addEventListener('click', () => {
    const input = document.getElementById('lib-search');
    if (input) {
      input.value = '';
      input.focus();
      renderLibraryView();
    }
  });

  document.getElementById('lib-cat-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (btn && btn.dataset.cat) setLibCat(btn.dataset.cat);
  });

  document.getElementById('lib-tag-group')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (btn && btn.dataset.tag) setLibTag(btn.dataset.tag);
  });

  document.getElementById('btn-open-add-recipe')?.addEventListener('click', () => {
    openAddRecipeModal(null);
  });

  document.getElementById('recipe-grid')?.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    if (el.dataset.action === 'toggle-fav') {
      toggleFav(el.dataset.id);
    } else if (el.dataset.action === 'open-detail') {
      openRecipeDetailModal(el.dataset.id, () => renderAll());
    }
  });

  const handleToggleTutorialStep = (btn) => {
    const checked = !btn.classList.contains('checked');
    btn.classList.toggle('checked', checked);
    btn.setAttribute('aria-pressed', String(checked));
    const numEl = btn.querySelector('.tutorial-step-num');
    if (numEl) {
      numEl.textContent = checked ? '✓' : (btn.dataset.stepNum || '');
    }
    const list = btn.closest('.tutorial-step-list');
    const scope = list?.closest('.tutorial-box, .sync-guide-details');
    const progressEl = scope?.querySelector('[data-step-progress]');
    if (list && progressEl) {
      const total = list.querySelectorAll('.tutorial-step').length;
      const done = list.querySelectorAll('.tutorial-step.checked').length;
      progressEl.textContent = `${done} / ${total} 步`;
    }
  };

  // Recipe Detail Modal Delegation
  document.getElementById('detail-body')?.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    if (action === 'toggle-tutorial-step') {
      handleToggleTutorialStep(el);
    } else if (action === 'assign-day') {
      assignRecipeToDay(el.dataset.id, el.dataset.day);
    } else if (action === 'edit-custom') {
      const recipe = getRecipeById(el.dataset.id);
      closeModal('recipe-detail-modal', syncMiniTimerBar);
      openAddRecipeModal(recipe);
    } else if (action === 'delete-custom') {
      handleDeleteCustomRecipe(el.dataset.id, () => renderAll());
    }
  });

  // Sync Modal Expandable Tutorial Delegation
  document.getElementById('sync-steps-container')?.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action="toggle-tutorial-step"]');
    if (el) handleToggleTutorialStep(el);
  });

  // Timer Modal & Mini Bar
  document.getElementById('timer-start-btn')?.addEventListener('click', () => toggleTimer());
  document.getElementById('timer-reset-btn')?.addEventListener('click', () => resetTimer());
  document.getElementById('mini-timer-bar')?.addEventListener('click', () => openModal('sync-modal'));

  // Couple Sync Modal Actions
  document.getElementById('btn-copy-sync-link')?.addEventListener('click', () => copySyncLink());
  document.getElementById('btn-copy-sync-code')?.addEventListener('click', () => copySyncTextCode());
  document.getElementById('btn-import-sync')?.addEventListener('click', () => {
    importManualSync(() => renderAll());
  });

  // Incoming Sync Confirmation
  document.getElementById('btn-confirm-incoming-sync')?.addEventListener('click', () => {
    confirmIncomingSync(() => renderAll());
  });

  // Custom Recipe Form
  initCustomRecipeForm(() => renderAll());

  // Generic Modal Backdrop & Close Button & Escape Key
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id, syncMiniTimerBar);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal, syncMiniTimerBar));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeTopModal(syncMiniTimerBar);
  });

  // Listen for hash sync links even if already open
  window.addEventListener('hashchange', () => {
    handleIncomingHashSync(window.location.hash);
  });
}

// Boot Application
function boot() {
  registerServiceWorker();
  loadState();

  if (!state.plan || Object.keys(state.plan).length === 0) {
    generateWeeklyPlan(false);
  }

  subscribeTimer(renderTimerUI);
  bindEvents();
  renderAll();
  handleIncomingHashSync(window.location.hash);
}

boot();
