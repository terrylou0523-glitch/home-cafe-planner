import { ALL_DAYS, containsShrimp, containsAlcohol, containsTomato } from '../constants.js';
import { getNormalizedSteps } from '../recipes.js';
import {
  state,
  getRecipeById,
  getEffectiveItem,
  saveState,
  setState,
  addCustomRecipe,
  updateCustomRecipe,
  deleteCustomRecipe,
  parseMinsFromDevice
} from '../state.js';
import {
  configureTimer,
  formatClock,
  getTimerSnapshot
} from '../timer.js';
import {
  encodeSyncPayload,
  decodeSyncPayload,
  buildSyncShareUrl,
  buildWhatsAppShareUrl
} from '../sync.js';
import { renderQRSvg } from '../qrcode.js';
import { escapeHtml, openModal, closeModal, showToast } from './utils.js';

const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // ~326.73

function renderPortionsMarkup(recipe) {
  const list = Array.isArray(recipe.portions) && recipe.portions.length > 0
    ? recipe.portions
    : (recipe.ingredients || []);
  return `
    <ul class="portion-list">
      ${list.map((item) => `<li class="portion-chip">${escapeHtml(item)}</li>`).join('')}
    </ul>
  `;
}

function renderInteractiveStepsMarkup(steps) {
  return `
    <div class="tutorial-step-list">
      ${steps
        .map(
          (step, idx) => `
          <button
            class="tutorial-step"
            type="button"
            data-action="toggle-tutorial-step"
            data-step-num="${idx + 1}"
            aria-pressed="false"
          >
            <span class="tutorial-step-num num" aria-hidden="true">${idx + 1}</span>
            <div class="tutorial-step-body">
              <div class="tutorial-step-head">
                <span class="tutorial-step-title">${escapeHtml(step.title)}</span>
                ${step.time ? `<span class="tutorial-step-time num">${escapeHtml(step.time)}</span>` : ''}
              </div>
              <p class="tutorial-step-detail">${escapeHtml(step.detail)}</p>
            </div>
          </button>
        `
        )
        .join('')}
    </div>
  `;
}

let pendingIncomingSync = null;
let currentShareToken = '';
let currentShareUrl = '';
let currentSyncStepThresholds = [0, 60, 210, 360];

export function syncMiniTimerBar() {
  const bar = document.getElementById('mini-timer-bar');
  if (!bar) return;
  const syncModalOpen = document.getElementById('sync-modal')?.classList.contains('open');
  const snap = getTimerSnapshot();

  if (snap.running && !syncModalOpen) {
    bar.hidden = false;
    const labelEl = document.getElementById('mini-timer-label');
    const timeEl = document.getElementById('mini-timer-time');
    if (labelEl) labelEl.textContent = snap.foodName || '氣炸鍋倒數中';
    if (timeEl) timeEl.textContent = formatClock(snap.remainingSeconds);
  } else {
    bar.hidden = true;
  }
}

export function renderTimerUI(snap) {
  const displayEl = document.getElementById('timer-display');
  const startBtn = document.getElementById('timer-start-btn');
  const phaseEl = document.getElementById('timer-phase-label');
  const ringEl = document.getElementById('timer-ring-progress');

  if (displayEl) displayEl.textContent = formatClock(snap.remainingSeconds);
  if (startBtn) {
    if (snap.running) startBtn.textContent = '⏸ 暫停';
    else if (snap.finished) startBtn.textContent = '↺ 再來一次';
    else if (snap.elapsedSeconds > 0) startBtn.textContent = '▶ 繼續計時';
    else startBtn.textContent = '▶ 開始計時';
  }
  if (phaseEl) {
    if (snap.finished) phaseEl.textContent = '🎉 出爐喇！';
    else if (snap.running) phaseEl.textContent = '並行製作中...';
    else if (snap.elapsedSeconds > 0) phaseEl.textContent = '已暫停';
    else phaseEl.textContent = '準備就緒';
  }
  if (ringEl) {
    const offset = RING_CIRCUMFERENCE * snap.progress;
    ringEl.style.strokeDashoffset = String(offset);
  }

  // Highlight active timeline phase
  const steps = document.querySelectorAll('#sync-steps-container .step-item');
  if (steps.length > 0) {
    let activeIdx = -1;
    if (snap.running || snap.elapsedSeconds > 0) {
      for (let i = 0; i < currentSyncStepThresholds.length; i++) {
        if (snap.elapsedSeconds >= currentSyncStepThresholds[i]) activeIdx = i;
      }
    }
    steps.forEach((el, idx) => {
      el.classList.toggle('current', !snap.finished && idx === activeIdx);
      el.classList.toggle('done', snap.finished || (activeIdx > -1 && idx < activeIdx));
    });
  }

  syncMiniTimerBar();
}

export function openSyncModal(dayKey) {
  const dayInfo = ALL_DAYS.find((d) => d.key === dayKey);
  const slot = state.plan[dayKey];
  if (!slot || !dayInfo) return;

  const food = getEffectiveItem(getRecipeById(slot.foodId));
  const bf = getEffectiveItem(getRecipeById(slot.bfId));
  const gf = getEffectiveItem(getRecipeById(slot.gfId));

  document.getElementById('sync-modal-title').textContent = `⏱️ ${dayInfo.label} · 10 分鐘同步製作`;
  document.getElementById('timer-subtitle').textContent = `小米氣炸鍋設定：${food.device}（${food.name}）`;

  const totalSecs = (food.mins || 7) * 60;
  currentSyncStepThresholds = [
    0,
    Math.min(60, Math.round(totalSecs * 0.15)),
    Math.round(totalSecs * 0.45),
    Math.max(totalSecs - 60, Math.round(totalSecs * 0.82))
  ];

  configureTimer(
    { mins: food.mins || 7, dayLabel: dayInfo.label, foodName: food.name },
    () => showToast('🔔 叮！小米氣炸鍋早餐出爐喇！')
  );

  const gfUsesCarafe = Boolean(gf.usesMilkCarafe);
  const bfUsesCarafe = Boolean(bf.usesMilkCarafe);
  const anyMilkCarafe = gfUsesCarafe || bfUsesCarafe;
  const gfHotCarafe = gfUsesCarafe && slot.gfTemp === 'hot';

  const careParts = [
    '⚠️ <strong>De\'Longhi 機身保護：</strong>抹茶粉、朱古力醬、糖漿及氣泡飲<strong>嚴禁倒入水箱或奶壺</strong>，一律只於透明高杯（≤14cm）內混合！'
  ];
  if (anyMilkCarafe) {
    careParts.push('用完 LatteCrema 奶泡壺記得即按 <strong>Clean</strong> 鍵自動沖洗，常駐凍奶壺用後放回雪櫃。');
  } else {
    careParts.push('✨ 今日兩杯都唔洗用奶泡壺，只需直接萃取 Espresso／Cold Brew，免洗奶壺更快捷！');
  }
  document.getElementById('sync-care-banner').innerHTML = careParts.join(' ');

  const cupPrepNotes = [];
  if (bf.isSwapped && bf.steps) {
    cupPrepNotes.push(`男朋友凍飲按以下次序準備，${escapeHtml(bf.steps).replace(/。$/, "")}`);
  } else if (bf.needsHotMelt) {
    cupPrepNotes.push('男朋友朱古力杯先落可可粉／朱古力醬於杯底，待陣間用熱 Espresso 徹底沖溶先加冰，避免結塊');
  } else {
    cupPrepNotes.push(`男朋友高杯先落大粒冰塊同杯底材料（${bf.name}）`);
  }
  if (gf.needsWhisk) {
    cupPrepNotes.push(`女朋友高杯（${slot.gfTemp === 'hot' ? '熱飲' : '凍飲'}）用 30ml 溫水＋手持電動攪拌棒打勻茶粉`);
  } else {
    cupPrepNotes.push(`女朋友高杯（${slot.gfTemp === 'hot' ? '熱飲' : '凍飲'}）預備杯底`);
  }

  let delonghiStepDesc = '';
  if (bfUsesCarafe && gfHotCarafe) {
    delonghiStepDesc =
      `先用雪櫃常駐 <strong>LatteCrema Cool 凍奶壺</strong> 完成男朋友「${bf.name}」並撳 Clean，再換 <strong>LatteCrema Hot 熱奶壺</strong> 完成女朋友「${gf.name}」。`;
  } else if (gfUsesCarafe && !gfHotCarafe && bfUsesCarafe) {
    delonghiStepDesc =
      `全程只需用雪櫃 <strong>LatteCrema Cool 凍奶壺</strong>，連續完成男朋友「${bf.name}」同女朋友「${gf.name}」（${gf.device}）。`;
  } else {
    const gfModeText = gfUsesCarafe
      ? (gfHotCarafe ? 'LatteCrema Hot 熱奶壺' : 'LatteCrema Cool 凍奶壺')
      : gf.device;
    delonghiStepDesc =
      `男朋友用【${bf.device}】完成「${bf.name}」；女朋友用【${gfModeText}】完成「${gf.name}」。`;
  }

  const finalTitle = anyMilkCarafe ? '奶壺 Clean ＆ 氣炸鍋一齊出爐' : '氣炸鍋響機 ＆ 雙人同步開餐';
  const finalDesc = anyMilkCarafe
    ? '用完奶泡壺即按 Clean 鍵自動沖洗並放回雪櫃；氣炸鍋響機拎出紙盤主食，10 分鐘內準時開餐！'
    : '今日免洗奶泡壺！直接將氣炸鍋主食連無漂白紙盤取出上碟，配好兩杯咖啡準時開餐！';

  const fmtTime = (secs) => formatClock(secs);

  const steps = [
    {
      time: fmtTime(currentSyncStepThresholds[0]),
      title: `墊紙盤啟動小米氣炸鍋：${food.name}`,
      desc: `鋪好無漂白矽油紙盤，設定 ${food.device}。${food.steps}`
    },
    {
      time: fmtTime(currentSyncStepThresholds[1]),
      title: '高杯杯底預備（兩杯同時進行）',
      desc: cupPrepNotes.join('；') + '。'
    },
    {
      time: fmtTime(currentSyncStepThresholds[2]),
      title: "De'Longhi Magnifica Duo 萃取與打奶泡",
      desc: delonghiStepDesc
    },
    {
      time: fmtTime(currentSyncStepThresholds[3]),
      title: finalTitle,
      desc: finalDesc
    }
  ];

  const buildSyncGuideSection = (recipe, titlePrefix, openByDefault = false) => {
    const guideSteps = getNormalizedSteps(recipe);
    return `
      <details class="sync-guide-details" ${openByDefault ? 'open' : ''}>
        <summary class="sync-guide-summary">
          <span>${titlePrefix}：${escapeHtml(recipe.name)}</span>
          <span class="badge badge-green num" data-step-progress>0 / ${guideSteps.length} 步</span>
        </summary>
        <div class="sync-guide-body">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-sub);">🧾 份量預備：</div>
          ${renderPortionsMarkup(recipe)}
          ${
            recipe.isSwapped && recipe.swapNotes?.length
              ? `<div class="swap-callout">⚡ 輕盈替換已生效：${escapeHtml(recipe.swapNotes.join(' · '))}</div>`
              : ''
          }
          <div style="font-size:11.5px;font-weight:700;color:var(--text-sub);margin-top:2px;">👩‍🍳 詳細步驟（撳步驟可打剔）：</div>
          ${renderInteractiveStepsMarkup(guideSteps)}
          ${
            recipe.tips
              ? `<div class="tutorial-tip-box" style="margin-bottom:0;"><strong>💡 小貼士</strong>${escapeHtml(recipe.tips)}</div>`
              : ''
          }
        </div>
      </details>
    `;
  };

  document.getElementById('sync-steps-container').innerHTML =
    steps
      .map(
        (s) => `
        <div class="step-item">
          <span class="step-time num">${escapeHtml(s.time)}</span>
          <div>
            <strong style="font-size:13.5px;display:block;margin-bottom:2px;">${escapeHtml(s.title)}</strong>
            <span style="font-size:12px;color:var(--text-sub);line-height:1.45;">${s.desc}</span>
          </div>
        </div>
      `
      )
      .join('') +
    `
      <div class="sync-guide-group">
        <div class="sync-guide-heading">
          <span>📖 今日逐款詳細份量與步驟教學</span>
          <span class="tutorial-hint">展開即可跟住做＋打剔</span>
        </div>
        ${buildSyncGuideSection(food, '🍳 主食逐步做法', true)}
        ${buildSyncGuideSection(bf, '🧊 男朋友凍飲逐步做法', false)}
        ${buildSyncGuideSection(gf, `🍵 女朋友飲品逐步做法 (${slot.gfTemp === 'hot' ? '熱飲' : '凍飲'})`, false)}
      </div>
    `;

  renderTimerUI(getTimerSnapshot());
  openModal('sync-modal');
}

export function openRecipeDetailModal(id, onAfterAction) {
  const raw = getRecipeById(id);
  const r = getEffectiveItem(raw);
  const isCustom = String(r.id).startsWith('custom_');
  const stepsList = getNormalizedSteps(r);

  document.getElementById('detail-title').textContent = r.name;

  const dayButtons = ALL_DAYS.map(
    (d) =>
      `<button class="mini-btn" type="button" style="padding:8px 4px;text-align:center;" data-action="assign-day" data-id="${escapeHtml(r.id)}" data-day="${d.key}">${d.shortLabel}</button>`
  ).join('');

  const equipHints = [];
  if (r.cat === 'food') equipHints.push('墊無漂白氣炸鍋紙盤');
  if (r.needsHotMelt) {
    equipHints.push(r.isSwapped
      ? '先按步驟喺杯內拌勻可可粉，再加冰'
      : '先用熱 Espresso 沖溶可可／朱古力醬再加冰');
  }
  if (r.needsWhisk) equipHints.push('用迷你電動攪拌棒於杯內打勻茶粉');
  if (r.usesMilkCarafe) equipHints.push('用完奶壺即按 Clean');

  const portionScope = r.cat === 'food' ? '2人份建議量' : '1杯建議量';

  document.getElementById('detail-body').innerHTML = `
    <div class="badge-row num" style="margin-bottom:12px;">
      <span class="badge badge-green">${escapeHtml(r.tag)}</span>
      <span class="badge">${escapeHtml(r.device)}</span>
      ${r.isSwapped ? '<span class="badge badge-amber">⚡ 已套用輕盈替換，營養值為估算</span>' : ''}
      <span class="badge">${r.kcal} kcal</span>
      <span class="badge">蛋白 ${r.protein}g</span>
      <span class="badge">糖 ${r.sugar}g</span>
      ${r.caffeine ? `<span class="badge">☕ ${r.caffeine}mg</span>` : ''}
    </div>

    <div class="tutorial-box">
      <div class="tutorial-section-head">
        <strong>🧾 精準份量與食材（100% 無蝦・無蕃茄）</strong>
        <span class="tutorial-hint">${portionScope}</span>
      </div>
      ${renderPortionsMarkup(r)}
      ${
        r.isSwapped && r.swapNotes?.length
          ? `<div class="swap-callout">⚡ 輕盈低糖替換：${escapeHtml(r.swapNotes.join(' · '))}</div>`
          : ''
      }
    </div>

    <div class="tutorial-box">
      <div class="tutorial-section-head">
        <strong>👩‍🍳 逐步詳細教學 <span class="tutorial-hint">（撳步驟可打剔）</span></strong>
        <span class="badge badge-green num" data-step-progress>0 / ${stepsList.length} 步</span>
      </div>
      ${renderInteractiveStepsMarkup(stepsList)}
      ${
        equipHints.length
          ? `<div class="badge-row" style="margin-top:9px;">${equipHints
              .map((h) => `<span class="badge badge-amber">💡 ${escapeHtml(h)}</span>`)
              .join('')}</div>`
          : ''
      }
    </div>

    ${
      r.tips
        ? `<div class="tutorial-tip-box">
            <strong>💡 零失敗主廚／咖啡師貼士</strong>
            ${escapeHtml(r.tips)}
          </div>`
        : ''
    }

    <div>
      <strong style="font-size:13px;">📅 一鍵排入本週餐單：</strong>
      <div class="assign-day-grid" style="grid-template-columns:repeat(7,1fr);">${dayButtons}</div>
    </div>

    ${
      isCustom
        ? `<div style="display:flex;gap:8px;margin-top:14px;padding-top:12px;border-top:1px dashed var(--border-soft);">
            <button class="pill-btn pill-btn-tonal" style="flex:1;" type="button" data-action="edit-custom" data-id="${escapeHtml(r.id)}">✏️ 編輯自訂食譜</button>
            <button class="pill-btn" style="flex:1;background:var(--danger-100);color:var(--danger-700);" type="button" data-action="delete-custom" data-id="${escapeHtml(r.id)}">🗑️ 刪除食譜</button>
          </div>`
        : ''
    }
  `;

  openModal('recipe-detail-modal');
  window._afterRecipeAction = onAfterAction;
}

export function assignRecipeToDay(recipeId, dayKey) {
  const r = getRecipeById(recipeId);
  if (!state.activeDays.includes(dayKey)) {
    state.activeDays.push(dayKey);
    state.activeDays.sort(
      (a, b) => ALL_DAYS.findIndex((d) => d.key === a) - ALL_DAYS.findIndex((d) => d.key === b)
    );
  }
  state.plan[dayKey][r.cat + 'Id'] = r.id;
  if (r.cat === 'gf' && !r.supportsTemp) {
    state.plan[dayKey].gfTemp = 'iced';
  }
  saveState();
  closeModal('recipe-detail-modal');
  if (typeof window._afterRecipeAction === 'function') window._afterRecipeAction();
  const dayLabel = ALL_DAYS.find((d) => d.key === dayKey)?.label || '';
  showToast(`✅ 已將「${r.name}」排入${dayLabel}！`);
}

function updateCustomRuleHint() {
  const cat = document.getElementById('new-cat').value;
  const hint = document.getElementById('custom-rule-hint');
  const gfTempRow = document.getElementById('gf-temp-support-row');
  const sugarInput = document.getElementById('new-sugar');
  const cafInput = document.getElementById('new-caffeine');

  if (cat === 'food') {
    hint.textContent = '🛡️ 必須 100% 無蝦・無蕃茄；小米氣炸鍋需於 10 分鐘內完成（建議寫明溫度與時間）。';
    gfTempRow.hidden = true;
    cafInput.value = '0';
  } else if (cat === 'bf') {
    hint.textContent = '🧊 男朋友限定：全凍飲、必須含咖啡因 (>0mg)、嚴禁酒精、蝦類及蕃茄。';
    gfTempRow.hidden = true;
    if (Number(cafInput.value) === 0) cafInput.value = '85';
  } else {
    hint.textContent = '🍵 女朋友限定：走甜 (0g) 或微甜 (≤5g)、必須含咖啡因 (>0mg)、嚴禁蝦類及蕃茄。';
    gfTempRow.hidden = false;
    if (Number(sugarInput.value) > 5) sugarInput.value = '4';
    if (Number(cafInput.value) === 0) cafInput.value = '115';
  }
}

export function openAddRecipeModal(recipeToEdit = null) {
  const form = document.getElementById('custom-recipe-form');
  const errEl = document.getElementById('custom-validation-error');
  if (errEl) {
    errEl.hidden = true;
    errEl.textContent = '';
  }
  form.reset();

  if (recipeToEdit) {
    document.getElementById('add-recipe-modal-title').textContent = '✏️ 編輯自訂食譜';
    document.getElementById('edit-recipe-id').value = recipeToEdit.id;
    document.getElementById('new-cat').value = recipeToEdit.cat;
    document.getElementById('new-name').value = recipeToEdit.name;
    document.getElementById('new-tag').value = recipeToEdit.tag;
    document.getElementById('new-device').value = recipeToEdit.device;
    document.getElementById('new-kcal').value = recipeToEdit.kcal;
    document.getElementById('new-protein').value = recipeToEdit.protein;
    document.getElementById('new-sugar').value = recipeToEdit.sugar;
    document.getElementById('new-caffeine').value = recipeToEdit.caffeine || 0;
    document.getElementById('new-supports-temp').checked = Boolean(recipeToEdit.supportsTemp);
    document.getElementById('new-ingredients').value = (recipeToEdit.ingredients || []).join(', ');
    document.getElementById('new-steps').value = recipeToEdit.steps;
    document.getElementById('btn-save-custom').textContent = '💾 更新自訂食譜';
  } else {
    document.getElementById('add-recipe-modal-title').textContent = '➕ 新增自訂食譜';
    document.getElementById('edit-recipe-id').value = '';
    document.getElementById('btn-save-custom').textContent = '💾 儲存至食譜庫';
  }

  updateCustomRuleHint();
  openModal('add-recipe-modal');
}

export function initCustomRecipeForm(onSaved) {
  const catSel = document.getElementById('new-cat');
  const form = document.getElementById('custom-recipe-form');
  if (catSel) catSel.addEventListener('change', updateCustomRuleHint);
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('custom-validation-error');
    const showErr = (msg) => {
      errEl.hidden = false;
      errEl.textContent = msg;
      showToast(msg, 'warn');
    };

    const editId = document.getElementById('edit-recipe-id').value.trim();
    const cat = document.getElementById('new-cat').value;
    const name = document.getElementById('new-name').value.trim();
    let tag = document.getElementById('new-tag').value.trim();
    const device = document.getElementById('new-device').value.trim();
    const kcal = Math.max(0, Number(document.getElementById('new-kcal').value) || 0);
    const protein = Math.max(0, Number(document.getElementById('new-protein').value) || 0);
    const sugar = Math.max(0, Number(document.getElementById('new-sugar').value) || 0);
    const caffeine = cat === 'food' ? 0 : Math.max(0, Number(document.getElementById('new-caffeine').value) || 0);
    const ingredients = document
      .getElementById('new-ingredients')
      .value.split(/[,，、]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const steps = document.getElementById('new-steps').value.trim();
    const supportsTemp = cat === 'gf' ? document.getElementById('new-supports-temp').checked : false;

    const allText = [name, tag, device, steps, ...ingredients];
    if (allText.some(containsShrimp)) {
      return showErr('⚠️ 偵測到「蝦」類字眼或食材，已自動攔截以保障無蝦過敏安全！');
    }
    if (allText.some(containsTomato)) {
      return showErr('⚠️ 偵測到「蕃茄／車厘茄／茄汁」相關字眼或食材，已自動攔截（本 App 鎖定無蕃茄配方）！');
    }

    if (cat === 'bf') {
      if (allText.some(containsAlcohol)) {
        return showErr('⚠️ 男朋友飲品嚴禁加入酒精成分！');
      }
      if (caffeine <= 0) {
        return showErr('☕ 男朋友飲品必須含咖啡因（請填寫咖啡因 mg，例如 85）');
      }
    }

    if (cat === 'gf') {
      if (sugar > 5) {
        return showErr('🍃 女朋友飲品只接受走甜 (0g) 或微甜 (≤5g)，請將添加糖調至 5g 或以下！');
      }
      if (caffeine <= 0) {
        return showErr('☕ 女朋友飲品必須配 Espresso 或 Cold Brew 含咖啡因基底 (>0mg)！');
      }
      if (tag !== '走甜' && tag !== '微甜') {
        tag = sugar === 0 ? '走甜' : '微甜';
      }
    }

    const mins = cat === 'food' ? parseMinsFromDevice(device) : 4;
    const payload = {
      id: editId || 'custom_' + Date.now(),
      cat,
      name,
      tag,
      mode: 'balanced',
      device,
      mins,
      kcal,
      protein,
      carbs: 15,
      fat: 6,
      sugar,
      caffeine,
      supportsTemp,
      usesMilkCarafe: /奶壺|LatteCrema/i.test(device),
      needsHotMelt: ingredients.some((i) => /朱古力醬|可可粉|白朱古力/i.test(i)),
      needsWhisk: ingredients.some((i) => /茶粉/.test(i)),
      ingredients,
      steps
    };

    if (editId) {
      updateCustomRecipe(editId, payload);
      showToast(`✅ 已更新「${name}」！`);
    } else {
      addCustomRecipe(payload);
      showToast(`✅ 已新增「${name}」至食譜庫！`);
    }

    closeModal('add-recipe-modal');
    form.reset();
    if (typeof onSaved === 'function') onSaved();
  });
}

export async function openInstallSyncModal() {
  openModal('install-modal');

  const qrBox = document.getElementById('sync-qr-box');
  const waBtn = document.getElementById('btn-whatsapp-share');
  const localNote = document.getElementById('sync-localfile-note');

  try {
    currentShareToken = await encodeSyncPayload(state);
    const shareInfo = buildSyncShareUrl(currentShareToken);
    currentShareUrl = shareInfo.clickableUrl || shareInfo.url;

    if (localNote) localNote.hidden = !shareInfo.isLocalFile;
    if (qrBox) {
      qrBox.innerHTML = renderQRSvg(shareInfo.url, { size: 148, fg: '#2A1A14', bg: '#FFFFFF', ecLevel: 'L' });
    }
    if (waBtn) {
      waBtn.href = buildWhatsAppShareUrl(currentShareUrl, state);
    }
  } catch (err) {
    if (qrBox) {
      qrBox.innerHTML = '<span style="font-size:11px;color:var(--text-sub);padding:12px;">QR 產生失敗，請改用文字同步碼</span>';
    }
  }
}

export async function copySyncLink() {
  const token = currentShareToken || (await encodeSyncPayload(state));
  const shareInfo = buildSyncShareUrl(token);
  const textToCopy = shareInfo.isLocalFile ? token : shareInfo.clickableUrl;

  try {
    await navigator.clipboard.writeText(textToCopy);
    showToast(
      shareInfo.isLocalFile
        ? '📤 已複製同步碼（部署上網後會變成一撳直入連結）'
        : '🔗 已複製同步連結！直接貼去 WhatsApp 俾對方'
    );
  } catch {
    const box = document.getElementById('sync-code-box');
    if (box) box.value = textToCopy;
    showToast('請長按上方同步欄全選複製');
  }
}

export async function copySyncTextCode() {
  const token = currentShareToken || (await encodeSyncPayload(state));
  const box = document.getElementById('sync-code-box');
  if (box) box.value = token;

  try {
    await navigator.clipboard.writeText(token);
    showToast('📤 已複製純文字同步碼！');
  } catch {
    showToast('同步碼已填入下方文字框，請全選複製');
  }
}

export async function importManualSync(onApplied) {
  const raw = document.getElementById('sync-code-box')?.value || '';
  const res = await decodeSyncPayload(raw);
  if (!res.ok) {
    showToast(`❌ ${res.error}`, 'warn');
    return;
  }
  setState(res.data);
  closeModal('install-modal');
  if (typeof onApplied === 'function') onApplied();
  const extra = res.strippedCount > 0 ? `（已自動攔截 ${res.strippedCount} 項不符安全守則配方）` : '';
  showToast(`✅ 已成功同步雙人餐單與購物清單！${extra}`);
}

export async function handleIncomingHashSync(rawHashOrUrl) {
  const match = String(rawHashOrUrl || window.location.hash || '').match(/#sync=([^\s&]+)/);
  if (!match) return false;

  const res = await decodeSyncPayload(decodeURIComponent(match[1]));
  if (!res.ok) {
    showToast(`❌ ${res.error}`, 'warn');
    return false;
  }

  pendingIncomingSync = res;
  const s = res.summary;
  const box = document.getElementById('incoming-sync-summary');
  if (box) {
    box.innerHTML = `
      <div>📅 <strong>規劃日子：</strong>${s.daysCount} 日（${escapeHtml(s.dayLabels.join('、'))}）</div>
      <div>🥗 <strong>飲食模式：</strong>${escapeHtml(s.dietLabel)}</div>
      <div>🍵 <strong>女朋友甜度：</strong>${escapeHtml(s.sweetLabel)}</div>
      <div>⚡ <strong>輕盈低糖替換：</strong>${s.liteSwap ? '已開啟' : '原版配方'}</div>
      <div>📖 <strong>自訂食譜：</strong>${s.customCount} 款（已通過無蝦／無蕃茄／無酒精／控糖過濾）</div>
    `;
  }
  openModal('incoming-sync-modal');
  return true;
}

export function confirmIncomingSync(onApplied) {
  if (!pendingIncomingSync) return;
  setState(pendingIncomingSync.data);
  pendingIncomingSync = null;

  // Clean URL hash neatly without triggering reload
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  } else {
    window.location.hash = '';
  }

  closeModal('incoming-sync-modal');
  if (typeof onApplied === 'function') onApplied();
  showToast('💌 已同步對方嘅最新餐單同採購清單！');
}

export function handleDeleteCustomRecipe(id, onDeleted) {
  deleteCustomRecipe(id);
  closeModal('recipe-detail-modal');
  if (typeof onDeleted === 'function') onDeleted();
  showToast('🗑️ 已刪除自訂食譜並更新餐單');
}
