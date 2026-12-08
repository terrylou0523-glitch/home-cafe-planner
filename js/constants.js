export const STORAGE_KEY = 'home_cafe_planner_v4';
export const LEGACY_STORAGE_KEY = 'home_cafe_planner_v3';

export const ALL_DAYS = [
  { key: 'mon', label: '星期一', shortLabel: '一' },
  { key: 'tue', label: '星期二', shortLabel: '二' },
  { key: 'wed', label: '星期三', shortLabel: '三' },
  { key: 'thu', label: '星期四', shortLabel: '四' },
  { key: 'fri', label: '星期五', shortLabel: '五' },
  { key: 'sat', label: '星期六', shortLabel: '六' },
  { key: 'sun', label: '星期日', shortLabel: '日' }
];

export const SHRIMP_REGEX = /蝦|虾|shrimp|prawn|ebi|scampi|krill|langoustine|櫻花蝦|蝦米|蝦仁|蝦醬|蝦膏|鮮蝦|海蝦|明蝦|虎蝦|河蝦|基圍蝦|大頭蝦/i;

export const ALCOHOL_REGEX = /酒精|朗姆|威士忌|伏特加|琴酒|白蘭地|百利甜|利口酒|紅酒|白酒|啤酒|清酒|梅酒|燒酒|\b(?:rum|vodka|whisky|whiskey|gin|brandy|baileys|liqueur|kahlua|amaretto|alcohol|wine|beer|sake)\b/i;

export const TOMATO_REGEX = /番茄|蕃茄|車厘茄|小番茄|大番茄|牛番茄|茄汁|茄膏|茄醬|西紅柿|聖女果|tomato|ketchup|marinara|passata|salsa/i;

export function containsShrimp(text) {
  return SHRIMP_REGEX.test(String(text || ''));
}

export function containsAlcohol(text) {
  return ALCOHOL_REGEX.test(String(text || ''));
}

export function containsTomato(text) {
  return TOMATO_REGEX.test(String(text || ''));
}

// Shopping metadata mapping (100% Shrimp-Free & Tomato-Free, split into Batch 1 HKTVmall & Batch 2 Local Supermarket/Bakery)
export const INGREDIENT_META = {
  // Batch 1: HKTVmall (Order 2–3 days before) — Pantry staples + frozen + dry goods
  'illy 中焙咖啡豆': { store: 'hktv', qty: '1 罐 (250g)', defaultPantry: true, fresh: false },
  '辻利即溶無糖宇治抹茶粉': { store: 'hktv', qty: '1 包 (30g)', defaultPantry: true, fresh: false },
  '好時朱古力醬': { store: 'hktv', qty: '1 支', defaultPantry: true, fresh: false },
  '清淨園低卡阿洛酮糖漿': { store: 'hktv', qty: '1 支', defaultPantry: true, fresh: false },
  'Oatly 咖啡師燕麥奶': { store: 'hktv', qty: '1 盒 (1L)', defaultPantry: true, fresh: false },
  'Appletiser 有氣蘋果汁': { store: 'hktv', qty: '2–3 罐', defaultPantry: true, fresh: false },
  '氣炸鍋專用紙盤': { store: 'hktv', qty: '1 盒', defaultPantry: true, fresh: false },
  '雙色芝士碎': { store: 'hktv', qty: '1 包 (200g)', defaultPantry: true, fresh: true },
  '煙三文魚': { store: 'hktv', qty: '1 細包 (100g)', defaultPantry: true, fresh: true },
  '急凍薯餅': { store: 'hktv', qty: '1 包', defaultPantry: true, fresh: false },

  '急凍牛角包': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '急凍手抓餅': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '急凍照燒雞扒': { store: 'hktv', qty: '2 塊', defaultPantry: false, fresh: false },
  '急凍米漢堡餅': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '厚椰乳': { store: 'hktv', qty: '1 盒', defaultPantry: false, fresh: false },
  '白朱古力醬': { store: 'hktv', qty: '1 支', defaultPantry: false, fresh: false },
  '無糖可可粉': { store: 'hktv', qty: '1 罐', defaultPantry: false, fresh: false },
  '無糖焙茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '無糖玄米茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '無糖伯爵茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '韓式柚子茶醬': { store: 'hktv', qty: '1 罐', defaultPantry: false, fresh: false },
  '即食燕麥片': { store: 'hktv', qty: '1 袋', defaultPantry: false, fresh: false },
  '焦糖餅乾': { store: 'hktv', qty: '1 條', defaultPantry: false, fresh: false },
  '紫菜碎': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '紫菜': { store: 'hktv', qty: '1 細包', defaultPantry: false, fresh: false },
  '大粒冰塊': { store: 'hktv', qty: '矽膠冰格自製', defaultPantry: true, fresh: false },
  '蜂蜜芥末醬': { store: 'hktv', qty: '1 支', defaultPantry: false, fresh: false },
  '日式照燒汁': { store: 'hktv', qty: '1 支', defaultPantry: false, fresh: false },
  '玉桂粉': { store: 'hktv', qty: '1 小樽', defaultPantry: false, fresh: false },
  '低糖紅豆蓉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '無糖薄荷糖漿': { store: 'hktv', qty: '1 支', defaultPantry: false, fresh: false },
  '焦糖糖漿': { store: 'hktv', qty: '1 支', defaultPantry: false, fresh: false },
  '墨西哥薄餅皮': { store: 'hktv', qty: '1 包 (6–8塊)', defaultPantry: false, fresh: false },
  '急凍格仔餅': { store: 'hktv', qty: '1 包 (6塊)', defaultPantry: false, fresh: false },
  '急凍香蔥抓餅': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '急凍黑椒肥牛片': { store: 'hktv', qty: '1 盒 (200g)', defaultPantry: false, fresh: false },
  '即食煙鴨胸': { store: 'hktv', qty: '1 包 (150g)', defaultPantry: false, fresh: false },
  '急凍三文魚柳': { store: 'hktv', qty: '2 塊', defaultPantry: false, fresh: false },
  '無糖黑芝麻粉': { store: 'hktv', qty: '1 罐', defaultPantry: false, fresh: false },
  '海苔肉鬆': { store: 'hktv', qty: '1 罐', defaultPantry: false, fresh: false },
  '無糖鐵觀音茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '無糖烏龍茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '無糖茉莉綠茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '無糖錫蘭紅茶粉': { store: 'hktv', qty: '1 包', defaultPantry: false, fresh: false },
  '桂花蜜': { store: 'hktv', qty: '1 細樽', defaultPantry: false, fresh: false },
  '阿華田粉': { store: 'hktv', qty: '1 罐', defaultPantry: false, fresh: false },
  '無糖杏仁奶': { store: 'hktv', qty: '1 盒 (1L)', defaultPantry: false, fresh: false },
  '朱古力乳清蛋白粉': { store: 'hktv', qty: '1 袋', defaultPantry: false, fresh: false },
  '百香果果蓉': { store: 'hktv', qty: '1 細樽', defaultPantry: false, fresh: false },
  '接骨木花糖漿': { store: 'hktv', qty: '1 細支', defaultPantry: false, fresh: false },

  // Batch 2: Local Supermarket / Bakery (Night before) — Fresh dairy, bread, protein, produce, canned fizz
  '全脂鮮奶': { store: 'super', qty: '1 盒 (946ml)', defaultPantry: false, fresh: true },
  '即食慢煮雞胸肉': { store: 'super', qty: '1 包 (100g)', defaultPantry: false, fresh: true },
  '厚切方包': { store: 'super', qty: '1 袋 (4–6片)', defaultPantry: false, fresh: true },
  '全麥厚方包': { store: 'super', qty: '1 袋', defaultPantry: false, fresh: true },
  '全麥方包': { store: 'super', qty: '1 袋', defaultPantry: false, fresh: true },
  '酸種麵包': { store: 'super', qty: '1 小條', defaultPantry: false, fresh: true },
  '原味貝果': { store: 'super', qty: '2 個', defaultPantry: false, fresh: true },
  '英式鬆餅': { store: 'super', qty: '1 包 (4個)', defaultPantry: false, fresh: true },
  '法式長棍麵包': { store: 'super', qty: '1 條', defaultPantry: false, fresh: true },
  '雞蛋': { store: 'super', qty: '1 盒 (6隻裝)', defaultPantry: false, fresh: true },
  '火腿片': { store: 'super', qty: '1 細包', defaultPantry: false, fresh: true },
  '芝士片': { store: 'super', qty: '1 包', defaultPantry: false, fresh: true },
  '煙肉碎': { store: 'super', qty: '1 細包', defaultPantry: false, fresh: true },
  '希臘乳酪': { store: 'super', qty: '1 細杯 (150g)', defaultPantry: false, fresh: true },
  '牛油果': { store: 'super', qty: '1 個', defaultPantry: false, fresh: true },
  '新鮮檸檬': { store: 'super', qty: '1 個', defaultPantry: false, fresh: true },
  '新鮮青檸': { store: 'super', qty: '1–2 個', defaultPantry: false, fresh: true },
  '西柚': { store: 'super', qty: '1 個', defaultPantry: false, fresh: true },
  '藍莓': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '香蕉': { store: 'super', qty: '2 隻', defaultPantry: false, fresh: true },
  '鮮蘑菇': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '嫩菠菜': { store: 'super', qty: '1 細包', defaultPantry: false, fresh: true },
  '意式青醬': { store: 'super', qty: '1 細樽', defaultPantry: false, fresh: true },
  '忌廉芝士': { store: 'super', qty: '1 盒 (150g)', defaultPantry: false, fresh: true },
  '鮮青蔥': { store: 'super', qty: '1 細扎', defaultPantry: false, fresh: true },
  '蘋果': { store: 'super', qty: '1–2 個', defaultPantry: false, fresh: true },
  '鮮蘆筍': { store: 'super', qty: '1 細扎', defaultPantry: false, fresh: true },
  '雞肉腸': { store: 'super', qty: '1 細包', defaultPantry: false, fresh: true },
  '巴馬火腿': { store: 'super', qty: '1 細包 (70g)', defaultPantry: false, fresh: true },
  '甜椒': { store: 'super', qty: '1 個', defaultPantry: false, fresh: true },
  '翠玉瓜': { store: 'super', qty: '1 條', defaultPantry: false, fresh: true },
  '士多啤梨': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '青提子': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '排裝黑朱古力': { store: 'super', qty: '1 排 (85%)', defaultPantry: false, fresh: false },
  '白桃味氣泡水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '無糖白桃氣泡水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '荔枝味梳打水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '提子味梳打水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '無糖梳打水': { store: 'super', qty: '2–3 罐', defaultPantry: false, fresh: false },
  '雪碧': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '無糖雪碧': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '可樂': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '無糖可樂': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '薑汁汽水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '無糖薑汁汽水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '忌廉梳打': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '無糖忌廉梳打': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '蜜瓜味梳打水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '香梨味梳打水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '湯力水': { store: 'super', qty: '2 罐', defaultPantry: false, fresh: false },
  '100% 鮮橙汁': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '100% 菠蘿汁': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '100% 芒果汁': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '100% 純椰青水': { store: 'super', qty: '1 支', defaultPantry: false, fresh: true },
  '無糖豆漿': { store: 'super', qty: '1 盒', defaultPantry: false, fresh: true },
  '淡奶': { store: 'super', qty: '1 細罐', defaultPantry: false, fresh: false },
  '水浸吞拿魚': { store: 'super', qty: '1 細罐', defaultPantry: false, fresh: false },
  '粒粒粟米': { store: 'super', qty: '1 細罐', defaultPantry: false, fresh: false },
  '明太子醬': { store: 'super', qty: '1 支', defaultPantry: false, fresh: true },
  '黑松露醬': { store: 'super', qty: '1 細樽', defaultPantry: false, fresh: false },
  '蒜蓉牛油': { store: 'super', qty: '1 細盒', defaultPantry: false, fresh: true },
  '無糖花生醬': { store: 'super', qty: '1 樽', defaultPantry: false, fresh: false },
  '蜜糖': { store: 'super', qty: '1 支', defaultPantry: true, fresh: false },
  '海鹽': { store: 'super', qty: '少許', defaultPantry: true, fresh: false }
};

export const DEFAULT_TARGETS = {
  bf: { kcal: 520, protein: 22, sugar: 18, caffeine: 200 },
  gf: { kcal: 450, protein: 22, sugar: 6, caffeine: 180 }
};

export const DIET_MODE_LABELS = {
  protein: '💪 高蛋白減脂',
  balanced: '⚖️ 均衡日常',
  indulge: '🥐 週末放縱'
};

export const GF_SWEET_LABELS = {
  alternate: '🍃🍯 走甜／微甜交替',
  unsweetened: '🍃 全走甜 (0g)',
  light: '🍯 全微甜 (≤5g)'
};
