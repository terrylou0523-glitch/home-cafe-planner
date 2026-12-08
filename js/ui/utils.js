export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(msg, tone = 'normal') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('toast-warn', tone === 'warn');
  el.classList.add('show');
  clearTimeout(window._hcToastTimer);
  window._hcToastTimer = setTimeout(() => {
    el.classList.remove('show');
  }, 2700);
}

let modalDepth = 0;

export function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  modalDepth += 1;
  document.body.classList.add('modal-open');

  if (id === 'sync-modal') {
    const mini = document.getElementById('mini-timer-bar');
    if (mini) mini.hidden = true;
  }
}

export function closeModal(id, onAfterClose) {
  const el = document.getElementById(id);
  if (!el || !el.classList.contains('open')) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');

  const anyOpen = document.querySelectorAll('.modal-backdrop.open').length > 0;
  if (!anyOpen) {
    modalDepth = 0;
    document.body.classList.remove('modal-open');
  }

  if (typeof onAfterClose === 'function') {
    onAfterClose(id);
  }
}

export function closeTopModal(onAfterClose) {
  const openList = Array.from(document.querySelectorAll('.modal-backdrop.open'));
  const top = openList[openList.length - 1];
  if (top) closeModal(top.id, onAfterClose);
}
