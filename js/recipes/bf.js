// 30 Boyfriend Iced Caffeinated Drinks (15 Chocolate/Milky + 15 Sweet Sparkling)
// 100% Shrimp-Free, 100% Tomato-Free, All Iced, Caffeinated

export const BF_RECIPES = [
  {
    id: 'b01', cat: 'bf', name: '海鹽朱古力凍奶蓋摩卡', tag: '朱古力奶香', mode: 'balanced',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 165, protein: 6, carbs: 18, fat: 7, sugar: 14, caffeine: 85,
    liteSwap: {
      name: '低卡可可海鹽凍奶蓋摩卡', kcal: 105, protein: 7, sugar: 5,
      replacements: [['好時朱古力醬', '無糖可可粉']],
      addIng: ['清淨園低卡阿洛酮糖漿']
    },
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '全脂鮮奶', '海鹽', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '好時朱古力醬 15g（約 1 湯匙）', '全脂鮮奶 140ml（入 Cool 凍奶壺）', '海鹽 1 小撮（約 0.3g）', '大粒冰塊 5–6 粒（七分滿）'],
    steps: '杯底落好時朱古力醬，先接熱 Espresso 攪勻溶化 → 加滿大冰塊 → 用 LatteCrema Cool 打凍奶泡撒海鹽。',
    detailedSteps: [
      { title: '高杯落醬並接熱 Espresso 溶勻', time: '00:00', detail: '取透明高杯（高度 ≤14cm）先於杯底擠入好時朱古力醬（嚴禁落入機身或奶壺）；放到 De\'Longhi 咖啡出口下接 1 份熱 Espresso，即刻用長匙徹底攪至朱古力醬完全溶化無沉澱。' },
      { title: '加滿大粒冰塊降溫', time: '01:00', detail: '放入 5–6 粒大冰塊至約七至八分滿，輕搖高杯等朱古力咖啡液迅速降溫，避免之後熱力溶走凍奶泡。' },
      { title: '裝上 Cool 凍奶壺打入綿密凍奶泡', time: '01:30', detail: '從雪櫃取出常駐全脂鮮奶嘅 LatteCrema Cool 凍奶壺裝上機身，選擇凍奶泡（My / Iced Latte 模式）直打入杯頂。' },
      { title: '撒海鹽提味＋即時 Clean 奶壺', time: '02:30', detail: '喺頂層凍奶泡均勻撒上一撮海鹽；立即將奶壺旋鈕轉至 Clean 自動清洗噴嘴，然後放回雪櫃保存。' }
    ],
    tips: '一定要「先熱溶、後加冰」！如果先放冰先落朱古力醬，朱古力醬遇到凍會凝結黏死喺杯底。'
  },
  {
    id: 'b02', cat: 'bf', name: '凍・雙重朱古力燕麥奶咖啡', tag: '朱古力奶香', mode: 'balanced',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 195, protein: 4, carbs: 26, fat: 8, sugar: 16, caffeine: 85,
    liteSwap: {
      name: '輕盈雙重可可燕麥凍拿鐵', kcal: 135, protein: 4, sugar: 7,
      replacements: [['好時朱古力醬', '無糖可可粉']]
    },
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', 'Oatly 咖啡師燕麥奶', '排裝黑朱古力', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '好時朱古力醬 15g（約 1 湯匙）', 'Oatly 咖啡師燕麥奶 150ml（入 Cool 奶壺）', '85% 排裝黑朱古力 1 小格（約 5g 刨碎）', '大粒冰塊 5–6 粒'],
    steps: '杯底朱古力醬用熱 Espresso 沖溶 → 加滿冰塊 → 用凍奶壺打 Oatly 燕麥奶泡 → 面頭刨黑朱古力碎。',
    detailedSteps: [
      { title: '燕麥奶入 Cool 凍奶壺預備', time: '00:00', detail: '確認雪櫃凍奶壺已裝入冰凍 Oatly 咖啡師燕麥奶（搖勻先倒起泡更密），並預先刨好 1 小格 85% 黑朱古力碎。' },
      { title: '熱 Espresso 徹底溶化杯底朱古力醬', time: '00:30', detail: '透明高杯（≤14cm）杯底擠入好時朱古力醬，接 1 份熱 Espresso 攪拌 10 秒至順滑濃稠。' },
      { title: '加滿大冰塊再打燕麥凍奶泡', time: '01:20', detail: '加滿大粒冰塊，裝上 Cool 凍奶壺將燕麥奶泡打至九分滿，呈現絲滑雙色分層。' },
      { title: '撒黑朱古力碎＋Clean 奶壺', time: '02:20', detail: '面頭撒上黑朱古力碎增加雙重可可口感，最後記得按奶壺 Clean 鍵自動沖洗。' }
    ],
    tips: 'Oatly Barista 燕麥奶本身帶天然穀物甜味又好打泡，記得雪凍至 4°C 打出嚟嘅凍奶泡先會企身。'
  },
  {
    id: 'b03', cat: 'bf', name: '氣泡蘋果冷萃 (Sparkling Apple Cold Brew)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 110, protein: 0, carbs: 27, fat: 0, sugar: 25, caffeine: 95,
    liteSwap: {
      name: '微甜蘋果氣泡冷萃 (半份果汁+梳打)', kcal: 58, protein: 0, sugar: 12,
      addIng: ['無糖梳打水']
    },
    ingredients: ['illy 中焙咖啡豆', 'Appletiser 有氣蘋果汁', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍 Appletiser 有氣蘋果汁 160ml', '大粒冰塊 6 粒（滿杯）'],
    steps: '高杯加滿大冰塊，杯內倒入 Appletiser 有氣蘋果汁至七分滿，直接用 Cold Brew 模式萃取咖啡落面形成漸層。',
    detailedSteps: [
      { title: '高杯裝滿大冰塊防升溫走氣', time: '00:00', detail: '取透明高杯（≤14cm）放滿大粒冰塊至八分滿（冰塊多先可以撐住漸層同鎖住汽水氣泡）。' },
      { title: '沿杯壁緩慢倒入有氣蘋果汁', time: '00:20', detail: '將雪凍嘅 Appletiser 有氣蘋果汁沿杯壁慢慢倒入至七分滿，留返頂部空間俾冷萃咖啡（汽水嚴禁入水箱）。' },
      { title: '揀選 De\'Longhi Cold Brew 模式萃取', time: '00:45', detail: '將裝好蘋果汁嘅高杯放上滴水盤，選擇 Cold Brew 模式直接萃取至冰塊表面，靠冰塊緩衝做出靚靚金啡漸層。' },
      { title: '飲前輕攪一圈即成', time: '02:30', detail: '上枱前用長匙輕輕由底向上提拉攪拌半圈（唔好大力發泡），立即飲用到果香加冷萃！' }
    ],
    tips: '全個過程免洗奶泡壺！氣泡飲品必用矽膠製大粒冰塊，溶得慢先唔會變淡同走氣。'
  },
  {
    id: 'b04', cat: 'bf', name: '凍生椰朱古力拿鐵', tag: '朱古力奶香', mode: 'indulge',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsHotMelt: true,
    kcal: 210, protein: 3, carbs: 22, fat: 12, sugar: 15, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '厚椰乳', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '好時朱古力醬 15g（約 1 湯匙）', '冰凍厚椰乳 150ml', '大粒冰塊 6 粒'],
    steps: '杯底落朱古力醬用熱 Espresso 攪勻溶化，加滿冰塊再倒入厚椰乳，香滑濃郁。',
    detailedSteps: [
      { title: '杯底落醬＋熱 Espresso 沖溶', time: '00:00', detail: '高杯（≤14cm）杯底落好時朱古力醬，先萃取 1 份熱 Espresso 徹底攪至順滑。' },
      { title: '先倒入冰凍厚椰乳或先落冰', time: '00:50', detail: '放入大粒冰塊至八分滿，用長匙輕攪降溫。' },
      { title: '緩緩倒入厚椰乳做雲朵分層', time: '01:15', detail: '直接喺杯內倒入 150ml 冰凍厚椰乳（厚椰乳唔落奶泡壺以免太稠塞喉），即形成奶白同深啡大理石紋。' },
      { title: '輕攪融合入口絲滑', time: '01:45', detail: '飲用前攪勻，免洗奶壺極速完成濃滑生椰朱古力！' }
    ],
    tips: '厚椰乳脂肪較高唔建議放入 De\'Longhi 奶壺打泡，直接雪凍倒落冰杯已經極香滑！'
  },
  {
    id: 'b05', cat: 'bf', name: '白桃氣泡冷萃咖啡', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 85, protein: 0, carbs: 21, fat: 0, sugar: 19, caffeine: 95,
    liteSwap: {
      name: '零糖白桃氣泡冷萃', kcal: 8, protein: 0, sugar: 0,
      replacements: [['白桃味氣泡水', '無糖白桃氣泡水']]
    },
    ingredients: ['illy 中焙咖啡豆', '白桃味氣泡水', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍白桃味氣泡水 170ml', '大粒冰塊 6 粒'],
    steps: '冰杯於杯內倒入白桃味氣泡水至七分滿，面頭直接萃取 1 份 Cold Brew 冷萃。',
    detailedSteps: [
      { title: '高杯裝滿冰塊預冷', time: '00:00', detail: '高杯（≤14cm）放入 6 粒大冰塊至八分滿，雪凍氣泡水從雪櫃取出。' },
      { title: '傾側杯身倒入白桃氣泡水', time: '00:20', detail: '微微斜放高杯，將白桃味氣泡水沿杯邊緩慢倒入七分滿，減少泡沫流失。' },
      { title: '直接萃取 Cold Brew 落頂部', time: '00:45', detail: '放回 De\'Longhi 滴水盤，按 Cold Brew 模式低溫萃取咖啡直接淋上冰面。' },
      { title: '享受清甜蜜桃氣泡層次', time: '02:30', detail: '飲用前輕攪一下即成，入口先係白桃氣泡果香再帶中焙咖啡堅果尾韻。' }
    ],
    tips: '開啟「輕盈低糖替換」會自動換成無糖白桃氣泡水，0g 糖一樣咁有桃香！'
  },
  {
    id: 'b06', cat: 'bf', name: '青檸雪碧冷萃 (Coffee Sprite Fizz)', tag: '甜氣泡', mode: 'indulge',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 95, protein: 0, carbs: 24, fat: 0, sugar: 23, caffeine: 95,
    liteSwap: {
      name: '無糖雪碧青檸冷萃', kcal: 8, protein: 0, sugar: 0,
      replacements: [['雪碧', '無糖雪碧']]
    },
    ingredients: ['illy 中焙咖啡豆', '雪碧', '新鮮青檸', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍雪碧 160ml', '新鮮青檸 2 片（另擠少許汁）', '大粒冰塊 6 粒'],
    steps: '高杯加滿冰及青檸片，杯內倒入雪碧七分滿，面頭淋上 Cold Brew 冷萃。',
    detailedSteps: [
      { title: '杯壁貼青檸片並裝滿冰', time: '00:00', detail: '新鮮青檸切片去籽，將 2 片貼喺透明高杯（≤14cm）內壁，再擠 1/4 個青檸汁入杯，加滿大粒冰塊。' },
      { title: '緩緩倒入冰凍雪碧', time: '00:30', detail: '沿杯內側倒入冰凍雪碧至七分滿（千祈唔好倒入水箱）。' },
      { title: 'Cold Brew 模式直接疊層', time: '00:50', detail: '用 De\'Longhi Cold Brew 模式萃取咖啡緩緩落喺頂部冰塊上，呈現翠綠金啡漸層。' },
      { title: '輕提攪勻飲用', time: '02:30', detail: '用飲管輕插到底吸兩啖感受氣泡爽勁，再用飲管輕拌勻飲。' }
    ],
    tips: '加多兩片新鮮青檸皮輕輕捏一下釋放柑橘精油，味道即刻由「汽水」升級做 Cafe 特調！'
  },
  {
    id: 'b07', cat: 'bf', name: '黑朱古力碎凍奶泡卡布奇諾', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true,
    kcal: 135, protein: 8, carbs: 12, fat: 6, sugar: 9, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '全脂鮮奶', '排裝黑朱古力', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '全脂鮮奶 150ml（入 Cool 凍奶壺）', '85% 排裝黑朱古力 2 小格（約 10g 刨碎）', '大粒冰塊 5 粒'],
    steps: '冰杯萃取 Espresso，用凍奶壺打厚身全脂凍奶泡，面頭刨上 85% 黑朱古力碎。',
    detailedSteps: [
      { title: '預先刨好黑朱古力碎', time: '00:00', detail: '用小刨絲器將 85% 排裝黑朱古力刨成幼細碎屑備用，留少許大片做裝飾。' },
      { title: '冰杯接 1 份 Espresso', time: '00:30', detail: '透明高杯（≤14cm）放入 5 粒大冰塊，放上咖啡機萃取 1 份 Espresso 迅速冰鎮。' },
      { title: 'Cool 凍奶壺打厚身凍奶泡', time: '01:20', detail: '裝上全脂鮮奶 Cool 凍奶壺，揀選厚奶泡段數打出約 150ml 豐厚綿密凍奶泡覆蓋表面。' },
      { title: '撒滿黑朱古力碎＋Clean 奶壺', time: '02:20', detail: '趁奶泡企身撒上 85% 黑朱古力碎（無額外加糖漿，靠鮮奶乳糖同黑朱古力微甜），按奶壺 Clean 鍵清洗放回雪櫃。' }
    ],
    tips: '每杯有成 8g 蛋白質而糖分只有 9g，係朱古力奶香系中最健康減脂嘅經典款！'
  },
  {
    id: 'b08', cat: 'bf', name: '西西里檸檬氣泡冷萃', tag: '甜氣泡', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 45, protein: 0, carbs: 11, fat: 0, sugar: 8, caffeine: 95,
    liteSwap: {
      name: '阿洛酮糖西西里氣泡冷萃', kcal: 12, protein: 0, sugar: 0
    },
    ingredients: ['illy 中焙咖啡豆', '無糖梳打水', '新鮮檸檬', '清淨園低卡阿洛酮糖漿', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍無糖梳打水 160ml', '新鮮檸檬汁 20ml（約半個檸檬）＋1 片裝飾', '清淨園低卡阿洛酮糖漿 1.5 湯匙', '大粒冰塊 6 粒'],
    steps: '杯底攪勻檸檬汁與阿洛酮糖漿，加滿冰塊及梳打水，面頭萃取 Cold Brew。',
    detailedSteps: [
      { title: '榨鮮檸檬汁拌勻代糖糖漿', time: '00:00', detail: '高杯（≤14cm）先榨入半個新鮮檸檬汁（隔籽），加入 1.5 湯匙阿洛酮糖漿攪勻做檸檬糖底。' },
      { title: '加滿冰塊與冰檸檬片', time: '00:40', detail: '放入大粒冰塊至八分滿，貼一片檸檬片於杯壁增添清香。' },
      { title: '注入無糖梳打水留空間', time: '01:00', detail: '緩慢倒入無糖梳打水至七分滿並輕輕拌勻檸檬糖底。' },
      { title: '萃取 Cold Brew 做漸層', time: '01:20', detail: '置於 De\'Longhi 出口下按 Cold Brew 模式萃取咖啡，形成金黃透明分層，飲前攪勻即可。' }
    ],
    tips: '新鮮檸檬皮輕輕沿杯口抹一圈，第一啖飲落會有滿滿西西里柑橘香氣。'
  },
  {
    id: 'b09', cat: 'bf', name: '凍焦糖餅乾碎朱古力拿鐵', tag: '朱古力奶香', mode: 'indulge',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 215, protein: 6, carbs: 28, fat: 8, sugar: 19, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '全脂鮮奶', '焦糖餅乾', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '好時朱古力醬 15g', '全脂鮮奶 140ml（入 Cool 凍奶壺）', 'Lotus 焦糖餅乾 1.5 塊（1 塊壓碎＋半塊插邊）', '大粒冰塊 5 粒'],
    steps: '熱 Espresso 沖溶朱古力醬後加冰，用凍奶壺打入凍奶泡再撒上壓碎焦糖餅乾。',
    detailedSteps: [
      { title: '壓碎焦糖餅乾備用', time: '00:00', detail: '將 1 塊焦糖餅乾放入小袋壓成粗碎（保留少許脆粒口感更正），另留半塊作裝飾。' },
      { title: '杯底朱古力醬用熱 Espresso 沖溶', time: '00:30', detail: '高杯（≤14cm）杯底落好時朱古力醬，接 1 份熱 Espresso 徹底攪至濃滑無塊。' },
      { title: '加冰打入 Cool 全脂凍奶泡', time: '01:20', detail: '加入大冰塊至八分滿，裝上 Cool 凍奶壺打入冰凍全脂鮮奶泡。' },
      { title: '撒脆餅乾碎＋Clean 奶壺', time: '02:20', detail: '奶泡頂撒滿焦糖餅乾碎同插上半塊餅乾打卡；記得即時按奶壺 Clean 鍵沖洗！' }
    ],
    tips: '餅乾碎一定要上枱前先撒，唔好太早浸濕先可以食到脆口焦糖玉桂香。'
  },
  {
    id: 'b10', cat: 'bf', name: '荔枝梳打冷萃特調', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 80, protein: 0, carbs: 20, fat: 0, sugar: 18, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '荔枝味梳打水', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍荔枝味梳打水 170ml', '大粒冰塊 6 粒'],
    steps: '冰杯於杯內倒荔枝味梳打水至七分滿，面頭淋上 1 份 Cold Brew 冷萃。',
    detailedSteps: [
      { title: '大冰塊滿杯降溫', time: '00:00', detail: '透明高杯（≤14cm）加滿大粒冰塊至八分滿（荔枝梳打一定要雪到夠凍）。' },
      { title: '沿杯壁倒荔枝味梳打水', time: '00:20', detail: '將冰凍荔枝味梳打水沿杯側倒入至七分滿，保留足夠汽泡。' },
      { title: '直接萃取 Cold Brew 咖啡', time: '00:45', detail: '選擇 De\'Longhi Cold Brew 模式，讓冷萃咖啡順著冰面緩緩流下，自然形成漸層。' },
      { title: '輕攪後即飲', time: '02:30', detail: '用長匙由底部輕輕翻攪一次混合清甜荔枝同咖啡香，免洗奶壺極快手！' }
    ],
    tips: '中焙 illy 咖啡豆同清甜荔枝花香非常夾，完全唔會搶味；想更清爽可擠 2 滴檸檬汁。'
  },
  {
    id: 'b11', cat: 'bf', name: '低卡可可阿洛酮糖凍摩卡', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 110, protein: 8, carbs: 10, fat: 4, sugar: 4, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '全脂鮮奶', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '無糖可可粉 1.5 茶匙（約 5g）', '清淨園低卡阿洛酮糖漿 1.5 湯匙', '全脂鮮奶 150ml（入 Cool 凍奶壺）', '大粒冰塊 5–6 粒'],
    steps: '無糖可可粉加阿洛酮糖漿於杯內用熱 Espresso 徹底沖溶，加滿冰再打入凍奶泡。',
    detailedSteps: [
      { title: '高杯乾粉＋糖漿預混', time: '00:00', detail: '高杯（≤14cm）杯底落無糖可可粉及阿洛酮糖漿（先不放冰）。' },
      { title: '熱 Espresso 徹底沖溶無粉粒', time: '00:25', detail: '接 1 份熱 Espresso 落杯，用長匙或迷你攪拌棒攪勻約 10 秒至可可粉完全溶解成濃可可液。' },
      { title: '加滿冰塊再打 Cool 凍奶泡', time: '01:15', detail: '放入大粒冰塊至八分滿降溫，裝上全脂鮮奶 Cool 凍奶壺直接打滿凍奶泡。' },
      { title: '按 Clean 鍵清洗即成', time: '02:15', detail: '表面可輕撒極少可可粉裝飾，立即按奶壺 Clean 鍵沖洗後放回雪櫃！' }
    ],
    tips: '整杯只有 110 kcal、4g 糖但有成 8g 蛋白！用熱 Espresso（唔好用 Cold Brew）溶無糖可可粉先唔會結塊。'
  },
  {
    id: 'b12', cat: 'bf', name: '可樂冷萃特調 (Coffee Cola)', tag: '甜氣泡', mode: 'indulge',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 90, protein: 0, carbs: 23, fat: 0, sugar: 22, caffeine: 115,
    liteSwap: {
      name: '無糖可樂冷萃 (Zero Coffee Cola)', kcal: 6, protein: 0, sugar: 0,
      replacements: [['可樂', '無糖可樂']]
    },
    ingredients: ['illy 中焙咖啡豆', '可樂', '新鮮檸檬', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍可樂 160ml', '新鮮檸檬 1–2 片（可擠少許汁）', '大粒冰塊 6 粒'],
    steps: '滿杯冰於杯內倒入可樂七分滿，面頭萃取 Cold Brew 冷萃，焦糖氣泡極夾。',
    detailedSteps: [
      { title: '高杯加冰同檸檬片', time: '00:00', detail: '高杯（≤14cm）先擠幾滴新鮮檸檬汁並貼一片檸檬於杯壁，加滿大粒冰塊至八分滿。' },
      { title: '慢慢沿杯壁倒滿七分冰可樂', time: '00:25', detail: '緩緩倒入雪凍嘅可樂（倒太急會爆泡滿瀉），等氣泡稍為穩定至七分滿。' },
      { title: 'Cold Brew 模式萃取咖啡上層', time: '00:55', detail: '將杯放上 De\'Longhi 滴水盤，選擇 Cold Brew 模式萃取咖啡緩慢淋入冰面。' },
      { title: '留意氣泡微湧＋輕攪享用', time: '02:35', detail: '咖啡遇上可樂會產生綿密焦糖色微泡，輕攪半圈即可飲用，提神醒腦一絕！' }
    ],
    tips: '咖啡同可樂本身都有咖啡因（合計約 115mg），建議朝早飲提神；開輕盈替換即變 0 糖 Zero 可樂冷萃！'
  },
  {
    id: 'b13', cat: 'bf', name: '凍榛果朱古力燕麥奶泡拿鐵', tag: '朱古力奶香', mode: 'balanced',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 185, protein: 4, carbs: 24, fat: 8, sugar: 14, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', 'Oatly 咖啡師燕麥奶', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '好時朱古力醬 15g（約 1 湯匙）', 'Oatly 咖啡師燕麥奶 150ml（入 Cool 奶壺）', '大粒冰塊 5–6 粒'],
    steps: '杯底朱古力醬用熱 Espresso 沖溶，加冰用凍奶壺打入綿密燕麥凍奶泡。',
    detailedSteps: [
      { title: '檢查凍奶壺裝滿 Oatly 燕麥奶', time: '00:00', detail: '確保 LatteCrema Cool 凍奶壺裝有 150ml 以上雪凍 Oatly 咖啡師燕麥奶。' },
      { title: '杯底朱古力醬＋熱 Espresso 沖溶', time: '00:25', detail: '透明高杯（≤14cm）先落好時朱古力醬，接 1 份熱 Espresso 攪拌至完全融化。' },
      { title: '加滿冰塊降溫並打入燕麥奶泡', time: '01:15', detail: '加滿大冰塊搖勻降溫，裝上 Cool 凍奶壺打出厚身燕麥凍奶泡，烘出穀物堅果香氣。' },
      { title: 'Clean 奶壺放回雪櫃', time: '02:15', detail: '用長匙拌勻即可飲用，最後即按奶壺 Clean 鍵清潔放回雪櫃。' }
    ],
    tips: 'Oatly 燕麥奶自帶天然烘焙穀物香，配濃郁朱古力醬同中焙豆會有類似榛果摩卡嘅順滑風味！'
  },
  {
    id: 'b14', cat: 'bf', name: '西柚湯力冷萃 (Grapefruit Espresso Tonic)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 75, protein: 0, carbs: 18, fat: 0, sugar: 17, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '湯力水', '西柚', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍湯力水 160ml', '新鮮西柚 1–2 片（另擠少許西柚汁）', '大粒冰塊 6 粒'],
    steps: '高杯加冰與西柚片，倒入湯力水七分滿，面頭緩緩萃取 Cold Brew。',
    detailedSteps: [
      { title: '西柚切片貼杯壁並壓汁', time: '00:00', detail: '高杯（≤14cm）先擠約 1 湯匙新鮮西柚汁，貼一片粉紅西柚片於杯內壁再加滿大粒冰塊。' },
      { title: '緩緩倒湯力水至七分滿', time: '00:35', detail: '斜放高杯倒入冰凍湯力水至七分滿，保持充足氣泡感（切勿先攪拌以免走氣）。' },
      { title: 'Cold Brew 咖啡浮面漸層', time: '01:00', detail: '擺上 De\'Longhi 滴水盤以 Cold Brew 模式直接萃取咖啡落冰面，紅、金、深啡三色分層極靚！' },
      { title: '飲前輕攪融合果香', time: '02:40', detail: '上枱前用長匙輕翻一次即成，西柚微甘果香同湯力水奎寧酸甜超夾。' }
    ],
    tips: '一定要預留足夠空間（倒至七分滿即可），因為湯力水遇上冷萃咖啡會即時升起大量綿密氣泡。'
  },
  {
    id: 'b15', cat: 'bf', name: '凍雲呢拿朱古力奶蓋美式', tag: '朱古力奶香', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: false,
    kcal: 120, protein: 6, carbs: 13, fat: 5, sugar: 9, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '全脂鮮奶', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '全脂鮮奶 110ml（入 Cool 凍奶壺）', '無糖可可粉 1 茶匙（篩面用）', '清淨園低卡阿洛酮糖漿 1 湯匙', '大粒冰塊 6 粒'],
    steps: '杯內先出 Cold Brew 加冰及阿洛酮糖漿拌勻，面頭打一層厚凍奶泡再撒無糖可可粉。',
    detailedSteps: [
      { title: '高杯加冰拌糖底', time: '00:00', detail: '透明高杯（≤14cm）放入 5–6 粒大冰塊及 1 湯匙阿洛酮糖漿。' },
      { title: 'Cold Brew 模式直接萃取', time: '00:25', detail: '按 Cold Brew 模式直接將咖啡萃取入冰杯至七分滿，輕攪勻令冷萃帶微甜（可可粉唔落杯底，改放頂層）。' },
      { title: 'Cool 奶壺打厚身凍奶蓋', time: '02:00', detail: '裝上全脂鮮奶 Cool 凍奶壺，打約 3–4cm 厚嘅綿密凍奶泡封頂。' },
      { title: '面頭篩上無糖可可粉＋Clean', time: '02:45', detail: '用小篩喺白色奶蓋表面均勻篩上無糖可可粉成髒髒奶蓋感；按奶壺 Clean 鍵清洗放回雪櫃。' }
    ],
    tips: '飲嘅時候直接就口飲（唔好用飲管），先飲到濃郁可可奶蓋再飲到清爽微甜 Cold Brew！'
  },
  {
    id: 'b16', cat: 'bf', name: '蜂蜜柚子氣泡冷萃', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 88, protein: 0, carbs: 22, fat: 0, sugar: 20, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '韓式柚子茶醬', '無糖梳打水', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '韓式柚子茶醬 1 湯匙（約 22g，帶柚子皮絲）', '冰凍無糖梳打水 160ml', '大粒冰塊 6 粒'],
    steps: '杯底放 1 湯匙柚子茶醬攪勻，加冰與梳打水，面頭萃取 Cold Brew。',
    detailedSteps: [
      { title: '杯底先用少許梳打開稀柚子醬', time: '00:00', detail: '透明高杯（≤14cm）杯底舀入 1 湯匙韓式柚子茶醬，先倒約 20ml 無糖梳打水攪勻化開果醬，避免結成一團。' },
      { title: '加滿冰塊定型', time: '00:35', detail: '放入大粒冰塊至八分滿，鎖住柚子醬同果皮絲喺底層。' },
      { title: '加滿無糖梳打水至七分滿', time: '00:55', detail: '沿杯邊慢慢倒入剩餘無糖梳打水，留頂部位置接冷萃。' },
      { title: '萃取 Cold Brew 疊層', time: '01:20', detail: '用 De\'Longhi Cold Brew 模式萃取 1 份冷萃落冰面，飲前由底向上攪勻柚子果肉即成。' }
    ],
    tips: '揀連柚子果皮絲嘅韓式柚子醬特別香；用飲管攪勻杯底先飲唔會頭淡尾甜。'
  },
  {
    id: 'b17', cat: 'bf', name: '生椰可可冰震濃縮 (Shaken Coco Mocha)', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsHotMelt: true,
    kcal: 155, protein: 3, carbs: 15, fat: 9, sugar: 7, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '厚椰乳', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '無糖可可粉 1.5 茶匙（約 5g）', '清淨園低卡阿洛酮糖漿 1.5 湯匙', '冰凍厚椰乳 140ml', '大粒冰塊 5 粒'],
    steps: '熱 Espresso 於杯內沖溶無糖可可粉與阿洛酮糖漿，加滿冰及厚椰乳搖勻起泡。',
    detailedSteps: [
      { title: '可可粉＋阿洛酮糖漿入杯預備', time: '00:00', detail: '透明高杯（或雪克杯／密封隨行杯）先放入無糖可可粉與阿洛酮糖漿。' },
      { title: '熱 Espresso 徹底溶化可可粉', time: '00:25', detail: '接 1 份熱 Espresso 落杯，用電動攪拌棒或長匙徹底拌勻至無可可粉粒。' },
      { title: '加滿冰塊＋厚椰乳大力搖勻起泡', time: '01:05', detail: '倒入冰塊及 140ml 冰凍厚椰乳；如用雪克杯／有蓋杯可大力搖勻 10 秒打出綿密泡沫（或者直接喺高杯用電動攪拌棒打泡）。' },
      { title: '倒回冰杯即享', time: '01:45', detail: '免洗奶泡壺、低糖 7g，但做到似 Café 冰震濃縮般綿密厚椰可可泡沫！' }
    ],
    tips: '即使無雪克杯，只要先用高杯加冰同厚椰乳，再用迷你電動攪拌棒喺液面打 5 秒一樣有豐厚泡沫。'
  },
  {
    id: 'b18', cat: 'bf', name: '甜橙氣泡美式 (Sparkling Bumble Coffee)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 85, protein: 1, carbs: 20, fat: 0, sugar: 17, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '100% 鮮橙汁', '無糖梳打水', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍 100% 鮮橙汁 100ml', '冰凍無糖梳打水 70ml', '大粒冰塊 6 粒'],
    steps: '冰杯於杯內先倒橙汁與梳打水各半，面頭萃取 Cold Brew 形成黃黑分層。',
    detailedSteps: [
      { title: '滿杯大冰塊打底', time: '00:00', detail: '透明高杯（≤14cm）加滿大粒冰塊至八分滿（冰塊夠密先可以托住咖啡唔會即刻沉底）。' },
      { title: '先橙汁後梳打水做金黃底層', time: '00:20', detail: '先倒入 100ml 100% 鮮橙汁，再緩緩加入 70ml 無糖梳打水至七分滿（果汁密度高放最底最靚）。' },
      { title: '直接萃取 Cold Brew 形成雙色分層', time: '00:50', detail: '放於 De\'Longhi 出口下揀選 Cold Brew 模式，讓深啡咖啡緩慢疊喺金黃橙汁上方。' },
      { title: '打卡後拌勻享用', time: '02:30', detail: '打卡影完「大黃蜂 Bumble」黃黑漸層後攪勻飲，果酸甜香極清爽！' }
    ],
    tips: '一定要「高密度橙汁放底、梳打水中間、冷萃最頂」，漸層分明完全唔會混濁。'
  },
  {
    id: 'b19', cat: 'bf', name: '雙份濃縮凍朱古力歐蕾', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso x2 + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 150, protein: 8, carbs: 15, fat: 6, sugar: 11, caffeine: 160,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '全脂鮮奶', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 雙份熱 Espresso x2（約 75ml）', '好時朱古力醬 12g（約 2 茶匙）', '全脂鮮奶 150ml（入 Cool 凍奶壺）', '大粒冰塊 5 粒'],
    steps: '雙份濃郁熱 Espresso 沖溶杯底朱古力醬，加冰打入全脂凍奶泡，提神首選。',
    detailedSteps: [
      { title: '杯底預備適量朱古力醬', time: '00:00', detail: '透明高杯（≤14cm）落約 2 茶匙好時朱古力醬。' },
      { title: '接雙份熱 Espresso x2 徹底攪勻', time: '00:20', detail: '喺 De\'Longhi 選擇 x2 Double Espresso 萃取約 75ml 熱濃縮咖啡落杯，攪至朱古力醬完全溶合。' },
      { title: '加滿冰塊降溫再打凍奶泡', time: '01:25', detail: '放入大冰塊至八分滿搖勻降溫，裝上全脂鮮奶 Cool 凍奶壺打入大量凍奶泡平衡雙份濃香。' },
      { title: '按奶壺 Clean 鍵完成', time: '02:25', detail: '咖啡因達 160mg 提神最足，用完奶壺記得按 Clean 清洗並放回雪櫃！' }
    ],
    tips: '雙份熱 Espresso 溫度同水量較多，記得加足夠大冰塊搖凍先打凍奶泡，唔係奶泡好快融。'
  },
  {
    id: 'b20', cat: 'bf', name: '巨峰提子氣泡冷萃', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 82, protein: 0, carbs: 20, fat: 0, sugar: 18, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '提子味梳打水', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍提子味梳打水 170ml', '大粒冰塊 6 粒'],
    steps: '滿杯冰於杯內倒入提子味氣泡水至七分滿，面頭淋上 Cold Brew 冷萃。',
    detailedSteps: [
      { title: '高杯裝滿矽膠大粒冰', time: '00:00', detail: '透明高杯（≤14cm）放入 6 粒大冰塊至八分滿（提子梳打要夠凍）。' },
      { title: '沿杯壁倒提子梳打至七分滿', time: '00:20', detail: '緩緩倒入提子味梳打水至七分滿，保留果味汽泡。' },
      { title: 'Cold Brew 模式萃取咖啡', time: '00:45', detail: '選擇 De\'Longhi Cold Brew 模式，讓冷萃咖啡沿冰面慢慢滴落呈現紫啡漸層。' },
      { title: '輕攪融合提子與咖啡香', time: '02:30', detail: '飲前輕攪一圈即成，葡萄香氣同微烘焙咖啡意想不到咁夾！' }
    ],
    tips: '亦可將少量冷凍藍莓當冰粒放入一齊飲，打卡之餘果香更豐富。'
  },
  {
    id: 'b21', cat: 'bf', name: '凍薄荷黑朱古力奶蓋摩卡', tag: '朱古力奶香', mode: 'balanced',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 160, protein: 6, carbs: 17, fat: 7, sugar: 13, caffeine: 85,
    liteSwap: {
      name: '低卡薄荷可可奶蓋摩卡', kcal: 105, protein: 7, sugar: 4,
      replacements: [['好時朱古力醬', '無糖可可粉']],
      addIng: ['清淨園低卡阿洛酮糖漿']
    },
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '無糖薄荷糖漿', '全脂鮮奶', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '好時朱古力醬 15g（約 1 湯匙）', '無糖薄荷糖漿 1–1.5 茶匙（約 5–7ml）', '全脂鮮奶 140ml（入 Cool 凍奶壺）', '大粒冰塊 5–6 粒'],
    steps: '杯底落朱古力醬與薄荷糖漿用熱 Espresso 攪勻，加滿冰再打全脂凍奶泡。',
    detailedSteps: [
      { title: '薄荷朱古力杯底用熱 Espresso 沖溶', time: '00:00', detail: '高杯（≤14cm）杯底落好時朱古力醬及 1–1.5 茶匙無糖薄荷糖漿，接 1 份熱 Espresso 徹底攪至順滑。' },
      { title: '加滿冰塊並冷卻薄荷摩卡液', time: '00:50', detail: '加入 5–6 粒大冰塊至八分滿搖勻降溫，帶出清涼薄荷香氣。' },
      { title: 'Cool 凍奶壺打厚身凍奶蓋', time: '01:20', detail: '裝上全脂鮮奶 Cool 凍奶壺，打出厚厚凍奶泡覆蓋表面。' },
      { title: '按 Clean 清洗奶壺即完成', time: '02:20', detail: '入口係清涼薄荷配濃郁朱古力咖啡，用完奶壺即按 Clean 鍵放回雪櫃。' }
    ],
    tips: '薄荷糖漿味道較突出，初次試飲建議先落 1 茶匙（約 5ml），避免變「牙膏感」；喜愛極涼爽再加至 1.5 茶匙。'
  },
  {
    id: 'b22', cat: 'bf', name: '凍海鹽焦糖可可燕麥拿鐵', tag: '朱古力奶香', mode: 'balanced',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 175, protein: 4, carbs: 23, fat: 7, sugar: 13, caffeine: 85,
    liteSwap: {
      name: '低卡海鹽可可燕麥凍拿鐵', kcal: 125, protein: 4, sugar: 5,
      replacements: [['焦糖糖漿', '清淨園低卡阿洛酮糖漿']]
    },
    ingredients: ['illy 中焙咖啡豆', '無糖可可粉', '焦糖糖漿', 'Oatly 咖啡師燕麥奶', '海鹽', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '無糖可可粉 1 茶匙（約 3g）', '焦糖糖漿 1.5 湯匙（約 15ml）', 'Oatly 咖啡師燕麥奶 150ml（入 Cool 凍奶壺）', '海鹽 1 小撮', '大粒冰塊 5–6 粒'],
    steps: '無糖可可粉與焦糖糖漿用熱 Espresso 溶勻，加冰打入 Oatly 燕麥凍奶泡並撒海鹽。',
    detailedSteps: [
      { title: '杯底乾粉＋糖漿混合', time: '00:00', detail: '高杯（≤14cm）先落 1 茶匙無糖可可粉及焦糖糖漿。' },
      { title: '接熱 Espresso 溶化結塊', time: '00:25', detail: '直接萃取 1 份熱 Espresso 落杯，徹底攪勻至可可粉完全溶解並散發焦糖香。' },
      { title: '加冰打入 Oatly 燕麥凍奶泡', time: '01:10', detail: '放滿大粒冰塊，裝上 Oatly 咖啡師燕麥奶 Cool 凍奶壺打出綿密奶泡至滿杯。' },
      { title: '撒海鹽＋Clean 清洗奶壺', time: '02:10', detail: '奶泡面輕撒 1 小撮海鹽中和甜度帶出焦糖韻味；立即按 Clean 清洗奶壺。' }
    ],
    tips: '想控糖可開啟「輕盈低糖替換」，即變成海鹽阿洛酮糖可可燕麥拿鐵，糖分即時大減一半以上！'
  },
  {
    id: 'b23', cat: 'bf', name: '凍花生醬朱古力冰震濃縮 (PB Mocha Shakerato)', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsHotMelt: true,
    kcal: 180, protein: 9, carbs: 12, fat: 11, sugar: 5, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '無糖花生醬', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '全脂鮮奶', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '無糖花生醬 1 滿茶匙（約 12g）', '無糖可可粉 1 茶匙', '清淨園低卡阿洛酮糖漿 1.5 湯匙', '冰凍全脂鮮奶 130ml', '大粒冰塊 5 粒'],
    steps: '熱 Espresso 徹底拌溶花生醬、可可粉及阿洛酮糖漿，加冰與全脂鮮奶搖勻起泡。',
    detailedSteps: [
      { title: '熱 Espresso 乳化花生醬可可', time: '00:00', detail: '於高杯／搖搖杯放入無糖花生醬、無糖可可粉與阿洛酮糖漿，接 1 份熱 Espresso，趁熱用力攪勻（或用電動攪拌棒打 5 秒）令花生醬完全乳化成滑溜醬汁。' },
      { title: '加入冰塊快速降溫', time: '00:55', detail: '放 5 粒大冰塊入杯並攪動降溫，免得冰凍鮮奶落去變油水分離。' },
      { title: '倒入冰鮮奶並打泡／搖勻', time: '01:20', detail: '倒入 130ml 冰凍全脂鮮奶，蓋好搖搖杯大力搖 8–10 秒至出現堅果奶泡（或用電動攪拌棒打發 5 秒）。' },
      { title: '倒入高杯即享 9g 蛋白摩卡', time: '01:50', detail: '濃郁花生朱古力似 Reese\'s 杯風味但只有 5g 糖，仲免洗奶壺！' }
    ],
    tips: '必先用「熱 Espresso」趁熱乳化花生醬，先再落冰同凍鮮奶，否則凍咗花生醬好難攪散。'
  },
  {
    id: 'b24', cat: 'bf', name: '凍提拉米蘇芝士奶蓋摩卡', tag: '朱古力奶香', mode: 'indulge',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 190, protein: 7, carbs: 14, fat: 11, sugar: 7, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '無糖可可粉', '忌廉芝士', '全脂鮮奶', '清淨園低卡阿洛酮糖漿', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '忌廉芝士 18g（約 1 湯匙，室溫軟化）', '全脂鮮奶 130ml（20ml 拌芝士＋110ml 入奶壺）', '清淨園低卡阿洛酮糖漿 1.5 湯匙', '無糖可可粉 1 茶匙（半匙溶咖啡＋半匙篩面）', '大粒冰塊 5 粒'],
    steps: '熱 Espresso 溶半匙可可粉及糖漿加冰打入凍奶泡，再淋芝士奶蓋並篩可可粉成提拉米蘇風味。',
    detailedSteps: [
      { title: '調勻輕芝士奶蓋備用', time: '00:00', detail: '小碗內將軟化忌廉芝士、半湯匙阿洛酮糖漿與 20ml 全脂鮮奶用電動攪拌棒打 15 秒至順滑濃稠流動狀。' },
      { title: '熱 Espresso 溶可可打底', time: '00:45', detail: '高杯（≤14cm）放半茶匙可可粉同 1 湯匙阿洛酮糖漿，接 1 份熱 Espresso 攪勻，放滿冰塊。' },
      { title: 'Cool 奶壺打奶再淋芝士奶蓋', time: '01:30', detail: '用 Cool 凍奶壺打入約 110ml 全脂凍奶（八分滿），再緩緩倒上預調嘅芝士奶蓋。' },
      { title: '面頭篩可可粉＋Clean 奶壺', time: '02:30', detail: '均勻篩上無糖可可粉呈現 Tiramisu 經典外觀；奶壺按 Clean 鍵清洗放回雪櫃。' }
    ],
    tips: '忌廉芝士千祈唔好放入奶壺！只於小碗用電動攪拌棒打勻再倒上奶泡面，一樣綿厚香滑。'
  },
  {
    id: 'b25', cat: 'bf', name: '凍白朱古力雲呢拿燕麥凍拿鐵', tag: '朱古力奶香', mode: 'indulge',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 200, protein: 4, carbs: 27, fat: 8, sugar: 17, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '白朱古力醬', 'Oatly 咖啡師燕麥奶', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份熱 Espresso（約 40ml）', '白朱古力醬 15g（約 1 湯匙）', 'Oatly 咖啡師燕麥奶 150ml（入 Cool 奶壺）', '大粒冰塊 5–6 粒'],
    steps: '杯底白朱古力醬用熱 Espresso 徹底攪溶，加滿冰再打入 Oatly 燕麥凍奶泡。',
    detailedSteps: [
      { title: '高杯先放白朱古力醬', time: '00:00', detail: '透明高杯（≤14cm）杯底擠入 15g 白朱古力醬（切勿倒入咖啡機）。' },
      { title: '熱 Espresso 沖溶成焦糖奶油感', time: '00:25', detail: '萃取 1 份熱 Espresso 落杯，立即攪拌 10 秒至白朱古力醬完全溶合。' },
      { title: '加滿冰塊降溫', time: '01:15', detail: '放滿大粒冰塊至八分滿並輕晃冰鎮，降溫至冰涼。' },
      { title: 'Cool 凍奶壺打燕麥奶泡＋Clean', time: '01:40', detail: '裝上 Oatly 咖啡師燕麥奶 Cool 凍奶壺直接打入綿密奶泡至滿杯；即按奶壺 Clean 鍵清洗。' }
    ],
    tips: '白朱古力配燕麥奶帶有自然焦糖餅乾奶香，中焙咖啡豆嘅苦度會被柔和中和，極易入口！'
  },
  {
    id: 'b26', cat: 'bf', name: '青蘋果青檸梳打冷萃 (Green Apple Fizz)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 72, protein: 0, carbs: 18, fat: 0, sugar: 16, caffeine: 95,
    liteSwap: {
      name: '微甜蘋果青檸梳打冷萃', kcal: 42, protein: 0, sugar: 9
    },
    ingredients: ['illy 中焙咖啡豆', 'Appletiser 有氣蘋果汁', '無糖梳打水', '新鮮青檸', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', 'Appletiser 有氣蘋果汁 100ml', '無糖梳打水 70ml', '新鮮青檸 1/4 個（榨汁）＋1 片裝飾', '大粒冰塊 6 粒'],
    steps: '冰杯內加青檸汁、Appletiser 與無糖梳打水拌勻，面頭直接萃取 Cold Brew。',
    detailedSteps: [
      { title: '高杯擠青檸汁並加滿大冰塊', time: '00:00', detail: '高杯（≤14cm）先擠入 1/4 個新鮮青檸汁，貼一片青檸於杯壁再裝滿大粒冰塊。' },
      { title: '蘋果汁配無糖梳打減甜增氣泡', time: '00:30', detail: '先倒 100ml 冰凍 Appletiser，再加 70ml 無糖梳打水至七分滿，降低甜膩同時氣泡更足。' },
      { title: 'Cold Brew 模式直接萃取上層', time: '00:55', detail: '置於咖啡出口下按 Cold Brew 模式萃取，讓冷萃咖啡慢慢滑落冰面成漸層。' },
      { title: '輕翻一圈即飲', time: '02:35', detail: '飲用前用長匙輕提攪勻一次即完成，果香清酸極開胃！' }
    ],
    tips: '用「一半 Appletiser ＋ 一半梳打水」加青檸酸度，比純蘋果汁飲落更似酒吧 Mocktail！'
  },
  {
    id: 'b27', cat: 'bf', name: '薑汁汽水冷萃特調 (Coffee Ginger Ale)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 88, protein: 0, carbs: 22, fat: 0, sugar: 21, caffeine: 95,
    liteSwap: {
      name: '無糖薑汁汽水冷萃特調', kcal: 6, protein: 0, sugar: 0,
      replacements: [['薑汁汽水', '無糖薑汁汽水']]
    },
    ingredients: ['illy 中焙咖啡豆', '薑汁汽水', '新鮮檸檬', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍薑汁汽水 (Ginger Ale) 170ml', '新鮮檸檬 1–2 片', '大粒冰塊 6 粒'],
    steps: '高杯放滿大冰塊與檸檬片，倒入冰凍薑汁汽水七分滿，面頭萃取 Cold Brew。',
    detailedSteps: [
      { title: '檸檬片貼杯壁裝冰', time: '00:00', detail: '高杯（≤14cm）內放 1–2 片新鮮檸檬，擠 2 滴檸檬汁再加滿大粒冰塊。' },
      { title: '倒入冰凍薑汁汽水至七分滿', time: '00:25', detail: '沿杯壁緩緩倒入雪凍薑汁汽水（Ginger Ale），千祈唔好落入機身水箱。' },
      { title: '萃取 Cold Brew 做金啡分層', time: '00:50', detail: '按 De\'Longhi Cold Brew 模式萃取 1 份冷萃淋喺冰面，辛香薑味與咖啡焦香相遇。' },
      { title: '輕攪後立即享用', time: '02:30', detail: '拌勻半圈即可飲用，微辛甘甜超有驚喜，亦免洗奶壺！' }
    ],
    tips: '開「輕盈低糖替換」可轉用無糖薑汁汽水（0g 糖），保留生薑清香而熱量只有 6 kcal！'
  },
  {
    id: 'b28', cat: 'bf', name: '菠蘿青檸氣泡冷萃 (Pineapple Fizz Cold Brew)', tag: '甜氣泡', mode: 'indulge',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 78, protein: 0, carbs: 19, fat: 0, sugar: 16, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '100% 菠蘿汁', '無糖梳打水', '新鮮青檸', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '冰凍 100% 菠蘿汁 90ml', '冰凍無糖梳打水 80ml', '新鮮青檸 1/4 個（榨汁）', '大粒冰塊 6 粒'],
    steps: '高杯加冰倒入菠蘿汁、青檸汁及無糖梳打水，面頭淋上 Cold Brew 形成熱帶漸層。',
    detailedSteps: [
      { title: '杯底加青檸汁與菠蘿汁', time: '00:00', detail: '透明高杯（≤14cm）先擠入 1/4 個青檸汁，倒入 90ml 100% 菠蘿汁（高糖份天然密度高放底）。' },
      { title: '加滿冰塊再加無糖梳打水', time: '00:25', detail: '放入 6 粒大冰塊至八分滿，沿杯壁緩慢加入 80ml 無糖梳打水至七分滿。' },
      { title: 'Cold Brew 模式萃取浮面', time: '00:55', detail: '放於出口下按 Cold Brew 模式萃取咖啡，會自然形成金黃菠蘿配深啡冷萃分層。' },
      { title: '輕攪勻飲盡熱帶風情', time: '02:35', detail: '上枱影完相輕攪勻即可飲用，菠蘿酸甜加上氣泡非常消暑。' }
    ],
    tips: '選用無額外加糖嘅 100% 純菠蘿汁，加少許青檸汁可以大大提升果香層次而唔膩口。'
  },
  {
    id: 'b29', cat: 'bf', name: '蜂蜜青檸湯力雙份冷萃', tag: '甜氣泡', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 80, protein: 0, carbs: 20, fat: 0, sugar: 18, caffeine: 140,
    liteSwap: {
      name: '阿洛酮糖青檸湯力雙份冷萃', kcal: 55, protein: 0, sugar: 12,
      replacements: [['蜜糖', '清淨園低卡阿洛酮糖漿']]
    },
    ingredients: ['illy 中焙咖啡豆', '湯力水', '新鮮青檸', '蜜糖', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 Cold Brew 冷萃加濃（約 110ml，或 Cold Brew ＋ 半份濃縮）', '冰凍湯力水 160ml', '新鮮青檸 1/2 個（榨汁＋1 片）', '蜜糖 1 茶匙（約 7g）', '大粒冰塊 6 粒'],
    steps: '杯底以少許溫水或青檸汁先開勻蜜糖，加冰與湯力水，面頭淋特濃冷萃。',
    detailedSteps: [
      { title: '開勻蜂蜜青檸底（防凍凝）', time: '00:00', detail: '高杯（≤14cm）先放 1 茶匙蜜糖同半個青檸汁，加 10ml 室溫水徹底攪勻至蜜糖化開。' },
      { title: '裝滿大冰塊與青檸片', time: '00:40', detail: '加滿 6 粒大粒冰塊至八分滿並貼一片青檸片。' },
      { title: '倒入湯力水留空間', time: '01:00', detail: '沿杯邊慢慢倒入 160ml 冰凍湯力水至七分滿（保留氣泡）。' },
      { title: '萃取特濃 Cold Brew 提神', time: '01:25', detail: '選 Cold Brew 濃味段數（或 Cold Brew ＋ 半份濃縮）萃取入杯，飲前輕攪一圈即成！' }
    ],
    tips: '純蜜糖直接落冰水會變硬結塊，記得先用青檸汁同 10ml 溫水／室溫水攪勻先落冰！'
  },
  {
    id: 'b30', cat: 'bf', name: '藍莓氣泡美式冷萃 (Blueberry Espresso Fizz)', tag: '甜氣泡', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 42, protein: 0, carbs: 10, fat: 0, sugar: 5, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '藍莓', '無糖梳打水', '清淨園低卡阿洛酮糖漿', '新鮮檸檬', '大粒冰塊'],
    portions: ['illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '新鮮藍莓 10–12 粒（約 20g）', '無糖梳打水 160ml', '清淨園低卡阿洛酮糖漿 1.5 湯匙', '新鮮檸檬汁 1 湯匙', '大粒冰塊 6 粒'],
    steps: '藍莓加檸檬汁與阿洛酮糖漿於杯底輕壓出汁，加滿冰及梳打水，面頭萃取 Cold Brew。',
    detailedSteps: [
      { title: '杯底壓出新鮮藍莓果醬底', time: '00:00', detail: '高杯（≤14cm）放入 10 粒洗淨藍莓、1 湯匙檸檬汁及阿洛酮糖漿，用湯匙背輕輕壓爛 7–8 成釋出紫紅色果汁（留幾粒完整裝飾）。' },
      { title: '加滿冰塊定住果肉', time: '00:45', detail: '加入 6 粒大冰塊至八分滿，讓果蓉留在杯底。' },
      { title: '注入無糖梳打水至七分滿', time: '01:05', detail: '緩慢倒入無糖梳打水至七分滿，整杯呈優雅紫紅色氣泡。' },
      { title: 'Cold Brew 模式疊層上碟', time: '01:30', detail: '按 De\'Longhi Cold Brew 模式萃取 1 份咖啡落面，飲前用長匙由底攪勻即飲到莓果清甜！' }
    ],
    tips: '整杯只有 42 kcal 及 5g 天然果糖，有齊藍莓花青素同氣泡咖啡爽感！'
  }
];
