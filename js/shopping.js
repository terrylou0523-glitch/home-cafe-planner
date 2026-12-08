import { INGREDIENT_META, containsShrimp, containsTomato } from './constants.js';
import { getEffectiveRecipe } from './recipes.js';
import { getRecipeById } from './state.js';

export function aggregateShopping(targetState) {
  const counts = {};
  const activeDays = targetState.activeDays || [];

  if (activeDays.length > 0) {
    counts['氣炸鍋專用紙盤'] = activeDays.length;
  }

  activeDays.forEach((dayKey) => {
    const slot = targetState.plan?.[dayKey];
    if (!slot) return;
    [slot.foodId, slot.bfId, slot.gfId].forEach((id) => {
      const raw = getRecipeById(id, targetState);
      if (!raw) return;
      const effective = getEffectiveRecipe(raw, targetState.liteSwap);
      (effective.ingredients || []).forEach((item) => {
        if (!containsShrimp(item) && !containsTomato(item)) {
          counts[item] = (counts[item] || 0) + 1;
        }
      });
    });
  });

  const hktv = [];
  const superMkt = [];

  const statusRank = (name) => {
    if (targetState.pantryItems?.[name]) return 2;
    if (targetState.checkedItems?.[name]) return 1;
    return 0; // To buy
  };

  Object.entries(counts).forEach(([name, uses]) => {
    const meta = INGREDIENT_META[name] || { store: 'super', qty: '適量', defaultPantry: false };
    const entry = {
      name,
      uses,
      qty: meta.qty,
      checked: Boolean(targetState.checkedItems?.[name]),
      inPantry: Boolean(targetState.pantryItems?.[name])
    };
    if (meta.store === 'hktv') hktv.push(entry);
    else superMkt.push(entry);
  });

  const sortEntries = (a, b) => {
    const rankDiff = statusRank(a.name) - statusRank(b.name);
    if (rankDiff !== 0) return rankDiff;
    return b.uses - a.uses || a.name.localeCompare(b.name, 'zh-HK');
  };

  hktv.sort(sortEntries);
  superMkt.sort(sortEntries);

  const allItems = [...hktv, ...superMkt];
  const needItems = allItems.filter((it) => !it.inPantry && !it.checked);

  return {
    hktv,
    superMkt,
    needCount: needItems.length,
    hktvNeedCount: hktv.filter((it) => !it.inPantry && !it.checked).length,
    superNeedCount: superMkt.filter((it) => !it.inPantry && !it.checked).length,
    totalCount: allItems.length
  };
}

export function formatShoppingCopyText(targetState) {
  const { hktv, superMkt } = aggregateShopping(targetState);
  const filterNeed = (list) => list.filter((i) => !i.inPantry && !i.checked);
  const hList = filterNeed(hktv);
  const sList = filterNeed(superMkt);

  let txt = `🛒 Home Café 本週採購清單（${(targetState.activeDays || []).length}日雙人早餐 · 無蝦無蕃茄安心版）\n\n`;
  txt += `📦 批次一：HKTVmall 網購（提前 2–3 日）\n`;
  txt += hList.length
    ? hList.map((i) => `- [ ] ${i.name} (${i.qty} · 用${i.uses}次)`).join('\n')
    : '（常備已齊，無需補貨）';
  txt += `\n\n🥬 批次二：本地超市 / 麵包店（開餐前一晚）\n`;
  txt += sList.length
    ? sList.map((i) => `- [ ] ${i.name} (${i.qty} · 用${i.uses}次)`).join('\n')
    : '（全部已備齊）';

  return txt;
}
