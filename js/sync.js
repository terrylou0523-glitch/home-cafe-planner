import {
  ALL_DAYS,
  INGREDIENT_META,
  DIET_MODE_LABELS,
  GF_SWEET_LABELS,
  containsShrimp,
  containsTomato
} from './constants.js';
import { sanitizeState, buildDefaultPantry } from './state.js';

function bytesToBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64u) {
  let b64 = b64u.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

async function compressDeflateRaw(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  const cs = new CompressionStream('deflate-raw');
  const writer = cs.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const out = await new Response(cs.readable).arrayBuffer();
  return new Uint8Array(out);
}

async function decompressDeflateRaw(bytes) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('瀏覽器唔支援 deflate-raw 解壓');
  }
  const ds = new DecompressionStream('deflate-raw');
  const writer = ds.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const out = await new Response(ds.readable).arrayBuffer();
  return new Uint8Array(out);
}

function packCompactState(src) {
  const defaultPantry = buildDefaultPantry();
  const pantryDelta = {};
  const allPantryKeys = new Set([
    ...Object.keys(defaultPantry),
    ...Object.keys(src.pantryItems || {})
  ]);

  allPantryKeys.forEach((k) => {
    const defVal = Boolean(defaultPantry[k]);
    const curVal = Boolean(src.pantryItems?.[k]);
    if (curVal !== defVal && !containsShrimp(k) && !containsTomato(k)) {
      pantryDelta[k] = curVal ? 1 : 0;
    }
  });

  const compactPlan = {};
  ALL_DAYS.forEach((d) => {
    const s = src.plan?.[d.key];
    if (s) {
      compactPlan[d.key] = [s.foodId, s.bfId, s.gfId, s.gfTemp === 'hot' ? 1 : 0];
    }
  });

  const checkedList = Object.keys(src.checkedItems || {}).filter(
    (k) => src.checkedItems[k] && !containsShrimp(k) && !containsTomato(k)
  );
  const favList = Object.keys(src.favorites || {}).filter((k) => src.favorites[k]);

  return {
    v: 4,
    d: src.activeDays,
    m: src.dietMode,
    s: src.gfSweetMode,
    l: src.liteSwap ? 1 : 0,
    p: compactPlan,
    c: checkedList,
    pd: pantryDelta,
    f: favList,
    t: src.targets,
    cr: (src.customRecipes || []).filter(
      (r) =>
        !containsShrimp(r.name) &&
        !containsTomato(r.name) &&
        !(r.ingredients || []).some((i) => containsShrimp(i) || containsTomato(i))
    )
  };
}

function unpackCompactState(compact) {
  const pantryItems = buildDefaultPantry();
  if (compact.pd && typeof compact.pd === 'object') {
    Object.entries(compact.pd).forEach(([k, val]) => {
      if (containsShrimp(k) || containsTomato(k)) return;
      if (val) pantryItems[k] = true;
      else delete pantryItems[k];
    });
  }

  const plan = {};
  if (compact.p && typeof compact.p === 'object') {
    Object.entries(compact.p).forEach(([dayKey, arr]) => {
      if (Array.isArray(arr) && arr.length >= 3) {
        plan[dayKey] = {
          foodId: arr[0],
          bfId: arr[1],
          gfId: arr[2],
          gfTemp: arr[3] === 1 ? 'hot' : 'iced'
        };
      }
    });
  }

  const checkedItems = {};
  (compact.c || []).forEach((k) => {
    if (!containsShrimp(k) && !containsTomato(k)) checkedItems[k] = true;
  });

  const favorites = {};
  (compact.f || []).forEach((id) => {
    favorites[id] = true;
  });

  return {
    activeDays: compact.d,
    dietMode: compact.m,
    gfSweetMode: compact.s,
    liteSwap: Boolean(compact.l),
    plan,
    checkedItems,
    pantryItems,
    favorites,
    targets: compact.t,
    customRecipes: compact.cr || []
  };
}

export async function encodeSyncPayload(targetState) {
  const packed = packCompactState(targetState);
  const jsonBytes = new TextEncoder().encode(JSON.stringify(packed));

  try {
    const deflated = await compressDeflateRaw(jsonBytes);
    if (deflated && deflated.length < jsonBytes.length) {
      return `v4z.${bytesToBase64Url(deflated)}`;
    }
  } catch {
    // Fall back to uncompressed UTF-8 base64url
  }

  return `v4u.${bytesToBase64Url(jsonBytes)}`;
}

export function extractTokenFromInput(rawInput) {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) return '';

  // Match #sync=TOKEN or ?sync=TOKEN inside a pasted URL
  const hashMatch = trimmed.match(/#sync=([^\s&]+)/);
  if (hashMatch) return decodeURIComponent(hashMatch[1]);

  const queryMatch = trimmed.match(/[?&]sync=([^\s&#]+)/);
  if (queryMatch) return decodeURIComponent(queryMatch[1]);

  return trimmed;
}

export async function decodeSyncPayload(rawInput) {
  const token = extractTokenFromInput(rawInput);
  if (!token) {
    return { ok: false, error: '請先輸入或貼上同步連結／同步碼' };
  }

  try {
    let rawObj = null;

    if (token.startsWith('v4z.')) {
      const bytes = base64UrlToBytes(token.slice(4));
      const inflated = await decompressDeflateRaw(bytes);
      const compact = JSON.parse(new TextDecoder().decode(inflated));
      rawObj = unpackCompactState(compact);
    } else if (token.startsWith('v4u.')) {
      const bytes = base64UrlToBytes(token.slice(4));
      const compact = JSON.parse(new TextDecoder().decode(bytes));
      rawObj = unpackCompactState(compact);
    } else {
      // Legacy v2/v3 Base64(encodeURIComponent(JSON)) fallback
      const jsonStr = decodeURIComponent(escape(atob(token)));
      rawObj = JSON.parse(jsonStr);
    }

    const rawCustomCount = Array.isArray(rawObj.customRecipes) ? rawObj.customRecipes.length : 0;
    const sanitized = sanitizeState(rawObj, true);
    const strippedCount = Math.max(0, rawCustomCount - sanitized.customRecipes.length);

    return {
      ok: true,
      data: sanitized,
      strippedCount,
      summary: {
        daysCount: sanitized.activeDays.length,
        dayLabels: sanitized.activeDays.map(
          (k) => ALL_DAYS.find((d) => d.key === k)?.shortLabel || k
        ),
        dietLabel: DIET_MODE_LABELS[sanitized.dietMode] || sanitized.dietMode,
        sweetLabel: GF_SWEET_LABELS[sanitized.gfSweetMode] || sanitized.gfSweetMode,
        liteSwap: sanitized.liteSwap,
        customCount: sanitized.customRecipes.length
      }
    };
  } catch (err) {
    return {
      ok: false,
      error: '同步碼或連結格式唔正確，請檢查後再貼上一次'
    };
  }
}

export function buildSyncShareUrl(token, loc = typeof window !== 'undefined' ? window.location : null) {
  if (!loc || loc.protocol === 'file:') {
    return {
      url: `home-cafe://sync#${token}`,
      clickableUrl: '',
      isLocalFile: true
    };
  }
  const cleanBase = `${loc.origin}${loc.pathname}`;
  const full = `${cleanBase}#sync=${encodeURIComponent(token)}`;
  return {
    url: full,
    clickableUrl: full,
    isLocalFile: false
  };
}

export function buildWhatsAppShareUrl(shareUrl, targetState) {
  const days = (targetState.activeDays || []).length;
  const diet = DIET_MODE_LABELS[targetState.dietMode] || '均衡日常';
  const msg =
    `☕ 我整好咗我哋今個禮拜 ${days} 日 Home Café 早餐餐單（${diet} · 100% 無蝦無蕃茄）！\n` +
    `撳下面條連結就會自動同步落你部手機：\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(msg)}`;
}
