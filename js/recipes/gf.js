// 50 Girlfriend Unsweetened (25 走甜 0g) & Lightly Sweetened (25 微甜 <=5g) Caffeinated Tea-Coffee
// 100% Shrimp-Free, 100% Tomato-Free, Caffeinated

export const GF_RECIPES = [
  {
    id: 'g01', cat: 'gf', name: '三層漸層走甜凍抹茶咖啡 (Dirty Matcha)', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 115, protein: 7, carbs: 10, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '全脂鮮奶', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g（約 1 平茶匙）＋溫水 30ml', '全脂鮮奶 150ml（入 Cool 凍奶壺或 Hot 熱奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（如揀熱飲則免冰）'],
    steps: '杯底用 30ml 溫水＋電動攪拌棒打勻無糖抹茶粉（0糖）→ 加冰打入奶泡 → 面頭淋 1 份 Espresso 成綠白啡三層。',
    detailedSteps: [
      { title: '高杯內用溫水＋電動攪拌棒打勻抹茶', time: '00:00', detail: '透明高杯（≤14cm）放入 2.5g 無糖宇治抹茶粉及 30ml 約 50°C 溫水，用迷你手持電動攪拌棒貼杯底打 10–15 秒至起細沫無結塊（切勿將抹茶粉倒入水箱／奶壺）。' },
      { title: '加滿大冰塊定出綠底層（熱飲跳過）', time: '00:40', detail: '若做凍飲，放入 5 粒大冰塊鎖住底層抹茶；如選熱飲則保留溫熱抹茶液直接準備打熱奶。' },
      { title: '用 LatteCrema 奶壺打入鮮奶泡', time: '01:05', detail: '凍飲用 Cool 凍奶壺、熱飲換 Hot 熱奶壺，直接打入 150ml 全脂鮮奶泡至七至八分滿，自然浮出翠綠＋純白雙層。' },
      { title: '淋上 Espresso 成三層漸層＋Clean 奶壺', time: '02:05', detail: '再單獨萃取 1 份 Espresso 慢慢倒上奶泡頂層，呈現綠、白、啡三層 Dirty 效果；即按奶壺 Clean 鍵清洗放回雪櫃。' }
    ],
    tips: '想三層漸層最分明，可先萃取 Espresso 落小量杯再慢慢由匙背淋落奶泡面，視覺效果滿分！'
  },
  {
    id: 'g02', cat: 'gf', name: '微甜宇治抹茶燕麥濃縮拿鐵', tag: '微甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 145, protein: 4, carbs: 19, fat: 6, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'Oatly 咖啡師燕麥奶', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', 'Oatly 咖啡師燕麥奶 150ml（入凍／熱奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內抹茶粉加半茶匙阿洛酮糖漿用攪拌棒打勻，注入 Oatly 燕麥奶泡及 1 份 Espresso（凍熱皆宜）。',
    detailedSteps: [
      { title: '高杯打勻微甜抹茶底', time: '00:00', detail: '高杯（≤14cm）落無糖抹茶粉、30ml 溫水及 1 茶匙阿洛酮糖漿，用電動攪拌棒徹底打勻。' },
      { title: '按凍／熱模式準備冰塊', time: '00:40', detail: '凍飲於此時放入 5 粒大冰塊；熱飲則預熱杯身唔放冰。' },
      { title: '奶壺打入 Oatly 燕麥奶泡', time: '01:00', detail: '選擇對應 Cool 或 Hot 奶壺打入 Oatly 咖啡師燕麥奶泡，穀物香氣跟抹茶一拍即合。' },
      { title: '萃取 Espresso＋Clean 奶壺', time: '02:00', detail: '最後於頂層加入 1 份 Espresso，飲前輕攪勻；即按奶壺 Clean 鍵自動清洗。' }
    ],
    tips: 'Oatly 燕麥奶本身約有 4g 天然麥芽糖分，配合低卡阿洛酮糖漿帶出剛剛好嘅茶室微甜感！'
  },
  {
    id: 'g03', cat: 'gf', name: '走甜濃抹雙份濃縮鮮奶咖啡', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 120, protein: 8, carbs: 10, fat: 5, sugar: 0, caffeine: 145, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 3g（濃茶版）＋溫水 35ml', '全脂鮮奶 160ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份濃 Espresso（或 Double Shot 提神）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '加重至 3g 無糖抹茶粉於杯內打勻，配全脂奶泡及 Espresso，茶香回甘極濃。',
    detailedSteps: [
      { title: '3g 濃抹於杯底打至細膩茶湯', time: '00:00', detail: '高杯落足 3g 無糖宇治抹茶粉（完全 0 添加糖）加 35ml 溫水，用電動攪拌棒打發 15 秒至表面浮起抹茶泡。' },
      { title: '依凍／熱喜好加冰及牛奶', time: '00:45', detail: '凍飲加 5 粒大冰塊後用 Cool 凍奶壺打入 160ml 奶泡；熱飲直接用 Hot 熱奶壺。' },
      { title: '注入濃郁 Espresso 提神', time: '01:45', detail: '將杯放到咖啡出口下，萃取 1 份濃 Espresso（咖啡因合共約 145mg）慢慢疊喺奶泡頂。' },
      { title: '即按奶壺 Clean 鍵清洗', time: '02:30', detail: '飲用前攪勻感受濃茶回甘與牛奶脂香，記得即按奶壺 Clean 鍵保養！' }
    ],
    tips: '抹茶粉量比平時多半克，用 35ml 溫水（約 50°C，唔好用滾水免苦澀）打勻特別滑溜。'
  },
  {
    id: 'g04', cat: 'gf', name: '微甜白朱古力碎抹茶濃縮拿鐵', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true, needsHotMelt: true,
    kcal: 165, protein: 7, carbs: 16, fat: 8, sugar: 5, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '全脂鮮奶', '白朱古力醬', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋熱水 30ml', '白朱古力醬 1 平茶匙（約 6g，控糖 ≤5g）', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯底抹茶液僅加 1 茶匙白朱古力醬用溫水／熱 Espresso 溶勻提香（微甜不膩），配奶泡。',
    detailedSteps: [
      { title: '杯底先用溫熱水溶勻抹茶＋白朱古力', time: '00:00', detail: '高杯放入 1 平茶匙白朱古力醬與無糖抹茶粉，先加 30ml 較熱水（約 65°C）用電動攪拌棒徹底攪勻溶化白朱古力，嚴禁倒入機身或奶壺。' },
      { title: '補入 1 份熱 Espresso 鎖香', time: '00:50', detail: '想白朱古力更融和，亦可直接先接 1 份熱 Espresso 落抹茶醬底再攪勻。' },
      { title: '加冰（凍飲）並打入全脂奶泡', time: '01:30', detail: '凍飲加 5 粒大冰塊降溫再裝 Cool 奶壺打奶泡；熱飲則用 Hot 熱奶壺打出熱奶泡。' },
      { title: '即時 Clean 清洗奶壺', time: '02:30', detail: '白朱古力帶出的奶香極夾宇治抹茶且只有 5g 糖，完事記得按奶壺 Clean 鍵。' }
    ],
    tips: '僅用「1 平茶匙」白朱古力醬就足以帶出香甜可可脂香，又穩守女朋友每日 ≤5g 糖目標！'
  },
  {
    id: 'g05', cat: 'gf', name: '走甜海鹽奶蓋抹茶冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 105, protein: 6, carbs: 8, fat: 5, sugar: 0, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'illy 中焙咖啡豆', '全脂鮮奶', '海鹽', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 100ml）', '全脂鮮奶 110ml（入 Cool 凍奶壺）', '海鹽 1 小撮（約 0.3g）', '大粒冰塊 6 粒'],
    steps: '杯內無糖抹茶液打勻加冰及 Cold Brew 攪勻，面頭打厚身凍奶泡並撒少許海鹽帶出抹茶甘甜。',
    detailedSteps: [
      { title: '打勻走甜宇治抹茶底', time: '00:00', detail: '高杯（≤14cm）內用 30ml 溫水＋電動攪拌棒將無糖抹茶粉打至順滑無粉粒。' },
      { title: '加滿冰塊並萃取 Cold Brew', time: '00:40', detail: '放入 6 粒大冰塊，直接按 De\'Longhi Cold Brew 模式萃取 1 份冷萃落抹茶液中並輕攪勻成抹茶冷萃。' },
      { title: 'Cool 凍奶壺打厚身鮮奶蓋', time: '02:15', detail: '裝上全脂鮮奶 Cool 凍奶壺，打出約 3cm 厚綿密凍奶泡浮於面層。' },
      { title: '撒海鹽提甘＋Clean 奶壺', time: '03:00', detail: '面層撒上 1 小撮海鹽，鹹鮮會自然襯托出宇治抹茶嘅甘甜味，完全 0 糖；用完即按 Clean。' }
    ],
    tips: '鹹味係無糖抹茶最好拍檔！用奶蓋撒海鹽就口飲，飲感豐富完全唔似 0 糖飲品。'
  },
  {
    id: 'g06', cat: 'gf', name: '走甜京都焙茶濃縮拿鐵 (Hojicha Espresso)', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 115, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    portions: ['無糖焙茶粉 3g（約 1 滿茶匙）＋溫水 35ml', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內無糖焙茶粉用攪拌棒打勻，配全脂奶泡與 Espresso，炭焙茶香與中焙咖啡豆絕配。',
    detailedSteps: [
      { title: '高杯溫水打勻炭焙茶粉', time: '00:00', detail: '透明高杯（≤14cm）加入 3g 無糖焙茶粉與 35ml 約 60°C 溫水，用電動攪拌棒徹底打散（焙茶粉較沉，多打 5 秒更均勻）。' },
      { title: '選凍或熱配置奶泡', time: '00:45', detail: '凍飲放 5 粒大冰塊後用 Cool 凍奶壺打奶泡；熱飲直接用 Hot 熱奶壺打出綿密熱奶泡。' },
      { title: '頂部淋上 1 份 Espresso', time: '01:45', detail: '萃取 1 份 Espresso 慢慢注入奶泡中央，焙茶堅果炭香同咖啡豆完美融合。' },
      { title: '即按奶壺 Clean 鍵保養', time: '02:30', detail: '輕攪後飲用（0g 添加糖，7g 蛋白質），即刻按 Clean 清洗奶壺。' }
    ],
    tips: '焙茶咖啡因本身比抹茶低少少，搭配 1 份 Espresso 剛剛好約 105mg，提神之餘好溫和唔削胃。'
  },
  {
    id: 'g07', cat: 'gf', name: '微甜蜂蜜生椰抹茶咖啡', tag: '微甜', mode: 'balanced',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsWhisk: true,
    kcal: 155, protein: 3, carbs: 15, fat: 9, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '厚椰乳', '蜜糖', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '純蜜糖 半茶匙（約 3.5–4g）', '厚椰乳 140ml（凍飲雪凍 / 熱飲隔水微溫）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內無糖抹茶粉加半茶匙蜜糖打勻，倒入厚椰乳與 Espresso，椰香自然清甜。',
    detailedSteps: [
      { title: '溫水＋電動攪拌棒開勻抹茶蜜糖', time: '00:00', detail: '高杯（≤14cm）放入 2.5g 抹茶粉、半茶匙蜜糖與 30ml 溫水，用電動攪拌棒打勻至蜜糖完全溶化。' },
      { title: '加冰（凍飲）倒入厚椰乳', time: '00:45', detail: '凍飲加 5 粒大冰塊後直接倒入 140ml 冰凍厚椰乳；若做熱飲則用 1 份 Espresso 加預熱厚椰乳（厚椰乳唔落奶壺免塞喉）。' },
      { title: '緩緩加入 1 份 Espresso', time: '01:15', detail: '置於 De\'Longhi 出口萃取 1 份 Espresso 淋面，形成白、綠、啡三層椰香抹茶拿鐵。' },
      { title: '輕攪飲盡免洗奶壺', time: '02:00', detail: '免洗奶壺極快完成！椰奶自然清甜加半茶匙蜜糖剛剛好 4g 糖。' }
    ],
    tips: '想做熱飲版厚椰乳：可以先用杯接住厚椰乳於微波爐叮 25 秒，或者放微波加熱後用攪拌棒打微泡再淋 Espresso。'
  },
  {
    id: 'g08', cat: 'gf', name: '走甜抹茶氣泡冷萃 (Zero Matcha Fizz)', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 15, protein: 1, carbs: 2, fat: 0, sugar: 0, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '冰凍無糖梳打水 150ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '杯內無糖抹茶液打底加滿冰與梳打水，面頭萃取 Cold Brew，零糖零負擔。',
    detailedSteps: [
      { title: '極少量溫水打濃縮抹茶液', time: '00:00', detail: '高杯（≤14cm）落 2g 無糖抹茶粉＋25ml 溫水用電動攪拌棒打勻（水太少較濃縮，記得打徹底）。' },
      { title: '放滿冰塊並緩慢加無糖梳打水', time: '00:40', detail: '放入 6 粒大冰塊至八分滿，沿杯壁慢慢倒入 150ml 無糖梳打水（避免激起大量抹茶泡沫）。' },
      { title: 'Cold Brew 模式直接萃取咖啡', time: '01:10', detail: '於咖啡機出口按 Cold Brew 模式萃取 1 份冷萃落冰面，形成超靚翡翠氣泡分層。' },
      { title: '輕攪飲用（0g 糖・15 kcal）', time: '02:45', detail: '飲前輕提攪拌半圈即成，極致清爽解膩又免洗奶壺！' }
    ],
    tips: '梳打水先沿杯邊倒入時動作要慢，否則氣泡會令抹茶茶沫瞬間湧起；整杯僅 15 kcal！'
  },
  {
    id: 'g09', cat: 'gf', name: '微甜柚子抹茶氣泡冷萃', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 42, protein: 1, carbs: 9, fat: 0, sugar: 5, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '韓式柚子茶醬', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '韓式柚子茶醬 1 平茶匙（約 8g，控糖 5g）', '冰凍無糖梳打水 155ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '杯底放少許柚子醬（約 5g 糖）與打勻無糖抹茶液攪勻，加冰、梳打水及 Cold Brew。',
    detailedSteps: [
      { title: '溫水開勻柚子醬與抹茶粉', time: '00:00', detail: '高杯（≤14cm）先放 1 平茶匙韓式柚子茶醬（約 5g 糖）、2g 抹茶粉及 25ml 溫水，用電動攪拌棒打勻化開果醬。' },
      { title: '加滿冰塊鎮住柚子抹茶底', time: '00:45', detail: '放入 6 粒大冰塊至八分滿降溫。' },
      { title: '緩緩倒入無糖梳打水', time: '01:05', detail: '沿杯內側慢慢注入 155ml 冰凍無糖梳打水至七分滿。' },
      { title: '萃取 Cold Brew 完成三色特調', time: '01:30', detail: '按 Cold Brew 模式萃取冷萃咖啡落面，飲前由底向上輕攪勻柑橘果皮與茶啡香！' }
    ],
    tips: '精準量好「1 平茶匙（約 8g）」韓式柚子醬就可以鎖死喺 5g 糖內，又有清新柚子皮清香！'
  },
  {
    id: 'g10', cat: 'gf', name: '走甜玄米茶燕麥濃縮拿鐵', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 130, protein: 4, carbs: 15, fat: 6, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖玄米茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    portions: ['無糖玄米茶粉 3g（約 1 滿茶匙）＋溫水 35ml', 'Oatly 咖啡師燕麥奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '炒米香無糖玄米茶粉於杯內打勻，配 Oatly 燕麥奶泡與 1 份 Espresso。',
    detailedSteps: [
      { title: '杯內打勻炒米香玄米茶粉', time: '00:00', detail: '高杯（≤14cm）放入 3g 無糖玄米茶粉及 35ml 約 60°C 溫水，用電動攪拌棒打勻 15 秒至散發炒米香氣。' },
      { title: '依凍／熱配置奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊配 Cool 凍奶壺；熱飲則裝 Hot 熱奶壺打出 150ml Oatly 燕麥奶泡。' },
      { title: '萃取 1 份 Espresso 融合穀物香', time: '01:45', detail: '加 1 份 Espresso 落杯頂，玄米炒香＋燕麥奶＋中焙咖啡三重穀物烘培感極夾！' },
      { title: '按奶壺 Clean 鍵清潔', time: '02:30', detail: '完全 0 添加糖靠燕麥奶自然回甘，用完即按奶壺 Clean 鍵清洗。' }
    ],
    tips: '玄米茶粉比一般綠茶粉溫醇，加燕麥奶做熱飲特別溫暖舒服，完全唔苦澀。'
  },
  {
    id: 'g11', cat: 'gf', name: '走甜抹香鴛鴦（無糖抹茶＋厚奶冷萃）', tag: '走甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 110, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'illy 中焙咖啡豆', '全脂鮮奶', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 80–90ml）', '全脂鮮奶 130ml（入 Cool 凍奶壺）', '大粒冰塊 5 粒'],
    steps: '無糖抹茶濃縮液於杯內混合 Cold Brew，加冰打入全脂凍奶泡，茶啡比例平衡。',
    detailedSteps: [
      { title: '高杯先打勻無糖抹茶茶湯', time: '00:00', detail: '透明高杯（≤14cm）放入 2.5g 抹茶粉加 30ml 溫水，用電動攪拌棒徹底打勻。' },
      { title: '加冰並萃取 Cold Brew 調出「抹香鴛鴦」', time: '00:40', detail: '放入 5 粒大冰塊，按 Cold Brew 模式直接萃取咖啡入杯與抹茶先輕拌成「港式茶啡鴛鴦底」。' },
      { title: 'Cool 凍奶壺打入厚身全脂奶泡', time: '02:10', detail: '裝上全脂鮮奶 Cool 凍奶壺直接打入 130ml 凍奶泡封頂，茶味、咖啡味與奶香平衡。' },
      { title: '按 Clean 鍵完成 0 糖鴛鴦', time: '02:55', detail: '攪勻或就口飲皆宜，記緊按奶壺 Clean 鍵放回雪櫃！' }
    ],
    tips: '將傳統港式鴛鴦嘅紅茶換成日本無糖抹茶，配 Cold Brew 冷萃少咗酸澀多咗甘鮮回香。'
  },
  {
    id: 'g12', cat: 'gf', name: '微甜低卡阿洛酮糖抹茶白奶蓋咖啡', tag: '微甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 115, protein: 7, carbs: 10, fat: 5, sugar: 3, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '清淨園低卡阿洛酮糖漿', '全脂鮮奶', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '全脂鮮奶 120ml（入 Cool 凍奶壺）', '大粒冰塊 5–6 粒'],
    steps: '杯內抹茶粉加 1 茶匙阿洛酮糖漿打勻，加冰與 Cold Brew，面頭蓋厚凍奶泡。',
    detailedSteps: [
      { title: '杯底打勻微甜抹茶液', time: '00:00', detail: '高杯（≤14cm）落 2.5g 無糖抹茶粉、1 茶匙阿洛酮糖漿與 30ml 溫水，用電動攪拌棒打勻。' },
      { title: '加滿冰塊並萃取 Cold Brew', time: '00:40', detail: '放滿大冰塊，按 De\'Longhi Cold Brew 模式萃取咖啡落杯輕攪勻。' },
      { title: 'Cool 凍奶壺蓋上厚厚白奶蓋', time: '02:10', detail: '裝上全脂鮮奶 Cool 凍奶壺打入 120ml 綿密白奶泡蓋頂（糖分只係 3g 且達 7g 蛋白）。' },
      { title: '按奶壺 Clean 鍵清潔', time: '02:55', detail: '上枱前用飲管攪勻或直接就口飲，用完記得按奶壺 Clean！' }
    ],
    tips: '清淨園阿洛酮糖漿極低卡兼有微微焦糖感，用 1 茶匙已經好柔和夠甜。'
  },
  {
    id: 'g13', cat: 'gf', name: '走甜伯爵茶濃縮拿鐵 (Earl Grey Dirty)', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 110, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['無糖伯爵茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    portions: ['無糖伯爵茶粉 2g（約 1 平茶匙）＋溫水 30ml', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '佛手柑香氣無糖伯爵茶於杯內打底，注入全脂奶泡及 Espresso，花果茶香突出。',
    detailedSteps: [
      { title: '高杯打勻伯爵茶濃縮液', time: '00:00', detail: '透明高杯（≤14cm）加入 2g 無糖伯爵茶粉同 30ml 溫水，用電動攪拌棒打勻釋出天然佛手柑花果香。' },
      { title: '按凍／熱喜好打入全脂奶泡', time: '00:40', detail: '凍飲加 5 粒大冰塊後用 Cool 凍奶壺；熱飲則用 Hot 熱奶壺打入 150ml 絲滑全脂奶泡。' },
      { title: '頂部淋上 1 份 Espresso', time: '01:40', detail: '再萃取 1 份 Espresso 緩慢倒落奶泡表面，做成奶茶咖啡花香 Dirty。' },
      { title: 'Clean 奶壺放回雪櫃', time: '02:25', detail: '零添加糖亦飲到濃厚佛手柑奶茶感，記得按奶壺 Clean 鍵清洗。' }
    ],
    tips: '伯爵茶帶有柑橘皮清香，跟 illy 中焙咖啡豆嘅果酸調性非常協調！'
  },
  {
    id: 'g14', cat: 'gf', name: '微甜黑朱古力碎抹茶摩卡 (少甜版)', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 150, protein: 7, carbs: 14, fat: 7, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '排裝黑朱古力', '全脂鮮奶', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '85% 排裝黑朱古力 1 小格（約 5g 刨碎）', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內無糖抹茶液配 Espresso 與全脂奶泡，面頭刨少許 85% 黑朱古力碎增添可可微甘。',
    detailedSteps: [
      { title: '先刨好 85% 黑朱古力碎並打抹茶底', time: '00:00', detail: '刨細 1 小格 85% 黑朱古力（僅約 1g 糖）；高杯落 2.5g 無糖抹茶粉＋30ml 溫水用電動攪拌棒打勻。' },
      { title: '依凍／熱模式注入全脂奶泡', time: '00:45', detail: '凍飲放 5 粒大冰塊用 Cool 凍奶壺、熱飲換 Hot 熱奶壺，打入 150ml 全脂鮮奶泡。' },
      { title: '淋 Espresso 再撒黑朱古力碎', time: '01:45', detail: '面頭萃取 1 份 Espresso，即刻撒上 85% 黑朱古力碎；熱飲 version 朱古力碎仲會微微半融！' },
      { title: '即按奶壺 Clean 鍵', time: '02:30', detail: '可可苦甜感襯托出抹茶鮮香，整體糖分只係 ≤4g，完事按 Clean 清洗奶壺。' }
    ],
    tips: '揀 85% 以上黑朱古力，每 5g 只有唔夠 1g 糖，就算想食朱古力風味都完全唔怕超標！'
  },
  {
    id: 'g15', cat: 'gf', name: '走甜豆乳抹茶濃縮拿鐵', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 105, protein: 8, carbs: 6, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖豆漿', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '無糖豆漿 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '無糖抹茶粉於杯內打勻配無糖豆漿與 Espresso，豆香與宇治抹茶極夾。',
    detailedSteps: [
      { title: '杯底打勻無糖宇治抹茶底', time: '00:00', detail: '透明高杯（≤14cm）加入 2.5g 抹茶粉及 30ml 溫水，用電動攪拌棒打勻至無粉粒。' },
      { title: '用無糖豆漿打綿密植物奶泡', time: '00:40', detail: '凍飲加 5 粒大冰塊並將冰凍無糖豆漿倒入 Cool 奶壺（熱飲改用 Hot 奶壺），打出植物奶泡至八分滿。' },
      { title: '加入 1 份 Espresso 成「走甜豆乳抹拿」', time: '01:40', detail: '萃取 1 份 Espresso 淋入杯頂，豆漿高蛋白（整杯達 8g）兼零乳糖唔易脹氣。' },
      { title: '即刻 Clean 沖洗奶壺防豆渣殘留', time: '02:25', detail: '植物奶較易乾結，用完務必立即按奶壺 Clean 鍵清洗再倒出餘下豆漿。' }
    ],
    tips: '無糖豆漿唔單止 0 糖仲有 8g 優質植物蛋白，熱量只係 105 kcal，超級輕盈！'
  },
  {
    id: 'g16', cat: 'gf', name: '微甜蘋果清香抹茶冷萃', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 48, protein: 1, carbs: 11, fat: 0, sugar: 5, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'Appletiser 有氣蘋果汁', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '冰凍 Appletiser 有氣蘋果汁 40ml（精準控糖 ≤5g）', '冰凍無糖梳打水 120ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 80ml）', '大粒冰塊 6 粒'],
    steps: '杯內僅用 40ml 有氣蘋果汁加無糖梳打水（控糖 ≤5g），面頭淋無糖抹茶液與 Cold Brew。',
    detailedSteps: [
      { title: '小碗打好濃郁無糖抹茶液備用', time: '00:00', detail: '喺小杯用 25ml 溫水＋電動攪拌棒打勻 2g 無糖抹茶粉備用（今次抹茶放中上層會更顯蘋果青翠）。' },
      { title: '高杯倒精準 40ml Appletiser＋梳打', time: '00:40', detail: '透明高杯（≤14cm）倒 40ml 有氣蘋果汁（約 4.5g 天然糖）與 120ml 無糖梳打水，放入 6 粒大冰塊。' },
      { title: '緩緩倒入抹茶液再萃 Cold Brew', time: '01:05', detail: '將剛打勻嘅抹茶液沿冰塊輕輕倒落蘋果梳打上，再放 De\'Longhi 下萃取 1 份 Cold Brew。' },
      { title: '三層果茶冷萃輕攪即成', time: '02:35', detail: '免洗奶壺、清甜蘋果花香配宇治抹茶微甘，飲前輕攪拌一圈即成！' }
    ],
    tips: '一定要精準量出「40ml」有氣蘋果汁（大約兩湯匙半），既享受到 Appletiser 蘋果香又嚴守 ≤5g 糖上限！'
  },
  {
    id: 'g17', cat: 'gf', name: '走甜雲呢拿籽抹茶燕麥拿鐵咖啡', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 135, protein: 4, carbs: 16, fat: 6, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', 'Oatly 咖啡師燕麥奶 160ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內打勻無糖抹茶配 Oatly 燕麥奶本身穀物微甜與 Espresso，完全無需加糖。',
    detailedSteps: [
      { title: '溫水＋電動攪拌棒打滑抹茶液', time: '00:00', detail: '高杯（≤14cm）加入 2.5g 無糖抹茶粉同 30ml 溫水打發 15 秒至茶沫綿密。' },
      { title: '依凍／熱設定打入 Oatly 燕麥奶', time: '00:40', detail: '凍飲加 5 粒大冰塊後用 Cool 凍奶壺、熱飲直接用 Hot 熱奶壺，打出 160ml Oatly 燕麥奶泡。' },
      { title: '淋入 1 份 Espresso 帶出天然穀甜', time: '01:40', detail: '萃取 1 份 Espresso 淋喺燕麥奶泡頂，燕麥酶解產生自然清甜感（0g 添加糖）。' },
      { title: '按奶壺 Clean 鍵清洗', time: '02:25', detail: '輕攪融合即可享用，用完記得按奶壺 Clean 鍵沖洗！' }
    ],
    tips: '完全唔加任何糖漿靠 Oatly 咖啡師燕麥奶本身微甜就已經好好飲，係最受歡迎日常走甜選擇。'
  },
  {
    id: 'g18', cat: 'gf', name: '微甜焙茶黑糖一滴濃縮拿鐵', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 135, protein: 7, carbs: 14, fat: 5, sugar: 4, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', '全脂鮮奶', 'illy 中焙咖啡豆', '蜜糖'],
    portions: ['無糖焙茶粉 3g＋溫水 35ml', '蜜糖 半茶匙（約 4g 控糖）', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內打勻無糖焙茶粉配全脂奶泡及 Espresso，僅加半茶匙蜜糖點綴香氣。',
    detailedSteps: [
      { title: '高杯拌勻焙茶粉同半茶匙蜜糖', time: '00:00', detail: '高杯（≤14cm）加入 3g 無糖焙茶粉、半茶匙蜜糖與 35ml 較熱溫水（60°C），用電動攪拌棒徹底打散溶勻。' },
      { title: '加冰（凍飲）並用奶壺打入全脂奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊用 Cool 凍奶壺；熱飲直接使用 Hot 熱奶壺打入 150ml 奶泡。' },
      { title: '注入 1 份 Espresso 提香', time: '01:45', detail: '淋入 1 份 Espresso，半茶匙蜜糖剛好勾起焙茶焦糖堅果香而唔過甜。' },
      { title: '即按奶壺 Clean 鍵保養', time: '02:30', detail: '攪勻即可品嚐溫暖順口焙茶咖啡，完事按 Clean 清洗奶壺。' }
    ],
    tips: '想做掛壁感可將半茶匙蜜糖抹少許喺杯內壁，睇落更有週末精品茶室 Feel！'
  },
  {
    id: 'g19', cat: 'gf', name: '走甜青檸抹茶湯力冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 20, protein: 1, carbs: 4, fat: 0, sugar: 0, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖梳打水', '新鮮青檸', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '新鮮青檸 1/4 個（榨汁）＋1 片裝飾', '冰凍無糖梳打水 150ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '杯內青檸汁配無糖梳打水、打勻無糖抹茶液與 Cold Brew，清爽醒神。',
    detailedSteps: [
      { title: '小杯預打濃縮無糖抹茶液', time: '00:00', detail: '小杯中將 2g 無糖抹茶粉加 25ml 溫水用電動攪拌棒打勻備用。' },
      { title: '高杯備青檸梳打冰底', time: '00:35', detail: '透明高杯（≤14cm）擠入 1/4 個新鮮青檸汁、貼一片青檸片，放滿 6 粒大冰塊再緩慢倒入 150ml 無糖梳打水。' },
      { title: '疊上抹茶液與 Cold Brew 冷萃', time: '01:05', detail: '輕輕倒入打勻嘅抹茶液，然後放上咖啡機按 Cold Brew 模式萃取 1 份冷萃落頂層。' },
      { title: '飲前輕攪（0g 糖・極清爽）', time: '02:35', detail: '用長匙輕翻半圈即飲，青檸柑橘清香把抹茶同咖啡味道融合得非常立體！' }
    ],
    tips: '青檸汁帶天然酸度但接近零糖，令無糖梳打水飲起嚟更有氣泡果感，炎夏最醒神！'
  },
  {
    id: 'g20', cat: 'gf', name: '微甜椰青水抹茶冷萃 (Zero-Fat Matcha Coco)', tag: '微甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 52, protein: 1, carbs: 12, fat: 0, sugar: 5, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '100% 純椰青水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '冰凍 100% 純椰青水 160ml（無添加糖）', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '杯內純椰青水帶天然微甜（零脂肪），加入打勻無糖抹茶液與 Cold Brew 層次分明。',
    detailedSteps: [
      { title: '小杯打勻無糖宇治抹茶液', time: '00:00', detail: '小杯內以 25ml 溫水＋電動攪拌棒打勻 2g 抹茶粉至完全無粒。' },
      { title: '高杯滿冰倒入 100% 純椰青水', time: '00:35', detail: '高杯（≤14cm）加滿 6 粒大冰塊，倒入 160ml 雪凍 100% 純椰青水至七分滿（純椰青水天然甜味正好約 5g 糖）。' },
      { title: '緩緩淋抹茶液再萃 Cold Brew', time: '01:00', detail: '先沿冰塊慢慢倒入抹茶液做成翠綠雲朵，再按 Cold Brew 模式萃取咖啡落最頂層。' },
      { title: '影靚漸層後攪勻飲用', time: '02:30', detail: '零脂肪、免洗奶壺且補充電解質，係健身減脂期最佳微甜特調！' }
    ],
    tips: '選用無額外加糖嘅 100% 透明純椰青水（唔係濃椰漿），天然甜度低至 ~5g 而清爽如水。'
  },
  {
    id: 'g21', cat: 'gf', name: '走甜京都焙茶燕麥濃縮拿鐵', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 125, protein: 4, carbs: 15, fat: 6, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    portions: ['無糖焙茶粉 3g＋溫水 35ml', 'Oatly 咖啡師燕麥奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻無糖焙茶粉，按凍／熱注入 Oatly 燕麥奶泡與 1 份 Espresso，烘焙堅果香氣十足。',
    detailedSteps: [
      { title: '高杯溫水打散無糖焙茶粉', time: '00:00', detail: '高杯（≤14cm）落 3g 無糖焙茶粉加 35ml 約 60°C 溫水，用電動攪拌棒打發 15 秒至絲滑無渣。' },
      { title: '按凍或熱選奶壺打 Oatly 燕麥奶', time: '00:45', detail: '凍飲放 5 粒大冰塊用 Cool 凍奶壺、熱飲換 Hot 熱奶壺，打入 150ml 燕麥奶泡。' },
      { title: '淋入 1 份 Espresso 做雙重烘焙', time: '01:45', detail: '萃取 1 份 Espresso 淋於燕麥奶泡中央，焙茶炭火香、燕麥香同咖啡香融為一體。' },
      { title: 'Clean 清洗奶壺', time: '02:30', detail: '0g 添加糖亦自然醇厚，完事即按奶壺 Clean 鍵放回雪櫃。' }
    ],
    tips: '焙茶與 Oatly 燕麥奶都帶有強烈穀物焙煎香味，配埋一齊做熱飲喺凍朝早飲特別暖胃！'
  },
  {
    id: 'g22', cat: 'gf', name: '走甜玄米茶豆乳濃縮拿鐵', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 100, protein: 8, carbs: 6, fat: 5, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖玄米茶粉', '無糖豆漿', 'illy 中焙咖啡豆'],
    portions: ['無糖玄米茶粉 3g＋溫水 35ml', '無糖豆漿 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻無糖玄米茶粉，搭配無糖豆漿奶泡與 Espresso，炒米豆香配 8g 高蛋白零糖輕盈。',
    detailedSteps: [
      { title: '高杯打勻炒米香玄米茶液', time: '00:00', detail: '高杯（≤14cm）放入 3g 無糖玄米茶粉及 35ml 溫水，用電動攪拌棒徹底攪散。' },
      { title: '用無糖豆漿打出細密豆乳泡', time: '00:40', detail: '凍飲加 5 粒大冰塊用 Cool 奶壺，熱飲用 Hot 奶壺，將冰凍無糖豆漿打泡至八分滿。' },
      { title: '加入 1 份 Espresso', time: '01:40', detail: '萃取 1 份 Espresso 慢慢注入面層，帶出日系炒米豆香拿鐵風味。' },
      { title: '即時 Clean 沖洗奶壺', time: '02:25', detail: '整杯僅 100 kcal、0g 糖但提供 8g 蛋白質；記得按 Clean 徹底沖走豆漿！' }
    ],
    tips: '玄米嘅炒米香同黃豆嘅豆乳香極度般配，走甜飲都完全無豆腥味！'
  },
  {
    id: 'g23', cat: 'gf', name: '走甜伯爵茶西柚氣泡冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 22, protein: 0, carbs: 5, fat: 0, sugar: 0, caffeine: 120,
    ingredients: ['無糖伯爵茶粉', '西柚', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖伯爵茶粉 2g＋溫水 25ml', '新鮮西柚 1 片（另擠少許汁）', '冰凍無糖梳打水 155ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '高杯放西柚片、無糖梳打水與冰塊，緩緩疊上打勻伯爵茶液及 Cold Brew 冷萃。',
    detailedSteps: [
      { title: '小杯先打好無糖伯爵茶液', time: '00:00', detail: '小杯內以 25ml 溫水＋電動攪拌棒打勻 2g 無糖伯爵茶粉，釋放佛手柑香氣。' },
      { title: '高杯放西柚片＋冰＋無糖梳打', time: '00:35', detail: '高杯（≤14cm）貼一片新鮮粉紅西柚於杯壁並輕擠幾滴西柚汁，加滿 6 粒大冰塊後緩慢倒入 155ml 無糖梳打水。' },
      { title: '倒入伯爵茶液並萃取 Cold Brew', time: '01:05', detail: '輕倒伯爵茶液落氣泡中，再放上咖啡機按 Cold Brew 模式萃取咖啡疊於頂層。' },
      { title: '輕攪後享受花果柑橘氣泡', time: '02:35', detail: '0 添加糖僅 22 kcal、免洗奶壺，西柚與佛手柑雙重柑橘香超級清新！' }
    ],
    tips: '西柚嘅粉紅外觀加伯爵琥珀茶色與深啡冷萃，係影相打卡最靚又最低卡嘅無糖特調！'
  },
  {
    id: 'g24', cat: 'gf', name: '走甜焙茶海鹽奶蓋冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 105, protein: 6, carbs: 8, fat: 5, sugar: 0, caffeine: 115,
    ingredients: ['無糖焙茶粉', '全脂鮮奶', '海鹽', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖焙茶粉 3g＋溫水 30ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '全脂鮮奶 110ml（入 Cool 凍奶壺）', '海鹽 1 小撮', '大粒冰塊 6 粒'],
    steps: '高杯打勻無糖焙茶加冰及 Cold Brew，面頭打厚身凍奶泡撒海鹽，炭焙鹹奶蓋 0 糖極滑。',
    detailedSteps: [
      { title: '高杯溫水打勻無糖焙茶底', time: '00:00', detail: '高杯（≤14cm）內落 3g 無糖焙茶粉同 30ml 溫水，用電動攪拌棒徹底打勻。' },
      { title: '加滿冰塊並萃取 Cold Brew 拌勻', time: '00:40', detail: '加 6 粒大冰塊入杯，按 Cold Brew 模式萃取咖啡直落焙茶液中並輕輕拌勻。' },
      { title: 'Cool 凍奶壺打厚身海鹽奶蓋底', time: '02:10', detail: '裝上全脂鮮奶 Cool 凍奶壺打出 3cm 厚綿密凍奶泡浮於頂層。' },
      { title: '撒海鹽＋Clean 奶壺', time: '02:55', detail: '於白奶泡面撒 1 小撮海鹽激發焙茶甘醇味，用完即按奶壺 Clean 鍵清洗放回雪櫃。' }
    ],
    tips: '就口直接透過冰海鹽奶蓋飲下層焙茶冷萃，鹹香奶脂與炭焙咖啡茶味一次入口超有層次！'
  },
  {
    id: 'g25', cat: 'gf', name: '走甜宇治抹茶檸檬梳打冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 18, protein: 1, carbs: 3, fat: 0, sugar: 0, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '新鮮檸檬', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '新鮮檸檬 1/4 個（榨汁）＋1 片裝飾', '冰凍無糖梳打水 150ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '檸檬汁配無糖梳打水加滿冰塊，淋上打勻無糖抹茶液與 Cold Brew，零糖提神。',
    detailedSteps: [
      { title: '小杯打勻無糖宇治抹茶濃縮', time: '00:00', detail: '小杯放 2g 抹茶粉＋25ml 溫水，用電動攪拌棒打滑至無粉粒。' },
      { title: '高杯檸檬汁＋冰＋無糖梳打水', time: '00:35', detail: '高杯（≤14cm）榨入 1/4 個新鮮檸檬汁（隔籽）、貼檸檬片，放滿 6 粒大冰塊再緩慢倒入 150ml 無糖梳打水。' },
      { title: '倒入抹茶液再萃 Cold Brew', time: '01:05', detail: '輕倒抹茶液入杯，再按 De\'Longhi Cold Brew 模式萃取 1 份冷萃淋上頂層。' },
      { title: '輕攪融合飲用', time: '02:35', detail: '僅 18 kcal、0g 添加糖，新鮮黃檸檬香氣把抹茶同冷萃收結得乾淨利落！' }
    ],
    tips: '免洗奶壺又零負擔，檸檬酸度可中和抹茶微苦，特別啱配較飽肚或有芝士嘅氣炸鍋早餐。'
  },
  {
    id: 'g26', cat: 'gf', name: '微甜伯爵蜂蜜燕麥濃縮拿鐵', tag: '微甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 145, protein: 4, carbs: 19, fat: 6, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['無糖伯爵茶粉', 'Oatly 咖啡師燕麥奶', '蜜糖', 'illy 中焙咖啡豆'],
    portions: ['無糖伯爵茶粉 2g＋溫水 30ml', '純蜜糖 半茶匙（約 4g 控糖）', 'Oatly 咖啡師燕麥奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '無糖伯爵茶粉加半茶匙蜜糖打勻，注入 Oatly 燕麥奶泡與 Espresso（凍熱皆宜）。',
    detailedSteps: [
      { title: '杯底用溫水打勻伯爵茶＋蜜糖', time: '00:00', detail: '高杯（≤14cm）加入 2g 無糖伯爵茶粉、半茶匙純蜜糖及 30ml 溫水，用電動攪拌棒徹底攪至溶化。' },
      { title: '按凍／熱模式注入燕麥奶泡', time: '00:40', detail: '凍飲加 5 粒大冰塊用 Cool 奶壺、熱飲換 Hot 奶壺，打入 150ml Oatly 咖啡師燕麥奶泡。' },
      { title: '淋入 1 份 Espresso', time: '01:40', detail: '再萃取 1 份 Espresso 淋於面層，蜜糖花香跟伯爵佛手柑芳香互相呼應！' },
      { title: '按 Clean 鍵清洗奶壺', time: '02:25', detail: '輕攪後品嚐（糖分僅 4g），完事記得即按奶壺 Clean 鍵。' }
    ],
    tips: '半茶匙蜜糖剛剛好襯托出伯爵茶嘅英式花果茶香，做熱飲特別有下午茶氣氛。'
  },
  {
    id: 'g27', cat: 'gf', name: '微甜玄米生椰濃縮拿鐵', tag: '微甜', mode: 'balanced',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsWhisk: true,
    kcal: 145, protein: 3, carbs: 13, fat: 9, sugar: 3, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖玄米茶粉', '厚椰乳', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆'],
    portions: ['無糖玄米茶粉 3g＋溫水 35ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '厚椰乳 140ml（凍飲雪凍 / 熱飲隔水微溫）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '玄米茶粉與阿洛酮糖漿打勻，倒入冰凍厚椰乳（或加熱）配 1 份 Espresso，炒米椰香濃滑。',
    detailedSteps: [
      { title: '高杯打勻微甜炒米茶湯', time: '00:00', detail: '高杯（≤14cm）放入 3g 無糖玄米茶粉、1 茶匙阿洛酮糖漿及 35ml 溫水，用電動攪拌棒打滑無結塊。' },
      { title: '加冰並倒入厚椰乳（唔入奶壺）', time: '00:45', detail: '凍飲放入 5 粒大冰塊後倒入 140ml 冰凍厚椰乳；熱飲則先微波微熱厚椰乳再倒入（免入奶壺塞喉）。' },
      { title: '萃取 1 份 Espresso 淋面', time: '01:15', detail: '放到咖啡機出口下接 1 份 Espresso 落表面，形成迷人焦米椰奶分層。' },
      { title: '攪勻免洗奶壺即成', time: '02:00', detail: '玄米烤香同生椰乳滑感超有泰日 Fusion 風，糖分亦只係 3g！' }
    ],
    tips: '厚椰乳直接倒杯就已經極香滑兼免洗奶壺，朝早趕出門 3 分鐘就做到呢杯！'
  },
  {
    id: 'g28', cat: 'gf', name: '微甜焙茶黑朱古力碎凍拿鐵', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 150, protein: 7, carbs: 14, fat: 7, sugar: 4, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', '排裝黑朱古力', '全脂鮮奶', 'illy 中焙咖啡豆'],
    portions: ['無糖焙茶粉 3g＋溫水 35ml', '85% 排裝黑朱古力 1 小格（約 5g 刨碎）', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻無糖焙茶，配全脂奶泡及 Espresso，面頭刨上 85% 黑朱古力碎增添微甜可可韻。',
    detailedSteps: [
      { title: '刨碎 85% 黑朱古力並打勻焙茶', time: '00:00', detail: '刨細 1 小格 85% 黑朱古力備用；高杯將 3g 無糖焙茶粉加 35ml 溫水用電動攪拌棒打勻。' },
      { title: '依凍／熱配置奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊用 Cool 凍奶壺、熱飲改用 Hot 熱奶壺打出 150ml 綿密奶泡。' },
      { title: '淋 Espresso 再撒黑朱古力碎', time: '01:45', detail: '面頭加 1 份 Espresso，隨即撒滿 85% 黑朱古力碎帶出烘焙可可餘韻。' },
      { title: '即按奶壺 Clean 鍵保養', time: '02:30', detail: '焙茶微甘與黑朱古力相得益彰而糖分 ≤4g，記得按 Clean 清洗奶壺！' }
    ],
    tips: '用 85% 黑朱古力碎取代甜朱古力醬，令甜度安全留喺 4g 同時有極高滿足感。'
  },
  {
    id: 'g29', cat: 'gf', name: '微甜白桃抹茶氣泡冷萃', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 26, protein: 1, carbs: 5, fat: 0, sugar: 3, caffeine: 125,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖白桃氣泡水', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋溫水 25ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '冰凍無糖白桃氣泡水 155ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '高杯滿冰倒入無糖白桃氣泡水，緩緩疊上微甜抹茶液及 Cold Brew，果香柔和僅 26 kcal。',
    detailedSteps: [
      { title: '小杯打勻微甜宇治抹茶液', time: '00:00', detail: '小杯放入 2g 無糖抹茶粉、1 茶匙阿洛酮糖漿同 25ml 溫水，用電動攪拌棒打勻。' },
      { title: '高杯滿冰倒入無糖白桃氣泡水', time: '00:35', detail: '高杯（≤14cm）加滿 6 粒大冰塊，沿杯壁緩緩倒入 155ml 無糖白桃氣泡水（千祈唔好落水箱）。' },
      { title: '輕倒抹茶液並萃 Cold Brew', time: '01:05', detail: '慢慢倒入抹茶液入白桃氣泡，再置於出口按 Cold Brew 模式萃取冷萃咖啡淋面。' },
      { title: '輕拌飲用（僅 26 kcal / 3g 糖）', time: '02:35', detail: '白桃清香加上微甜抹茶及清爽冷萃，無負擔兼唔使洗奶壺！' }
    ],
    tips: '用「無糖白桃氣泡水」配「1 茶匙阿洛酮糖漿」可以精準控制添加糖喺 3g，比普通白桃汽水低糖 8 成！'
  },
  {
    id: 'g30', cat: 'gf', name: '微甜芝士奶蓋宇治抹茶濃縮', tag: '微甜', mode: 'indulge',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 155, protein: 7, carbs: 11, fat: 9, sugar: 4, caffeine: 115,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '忌廉芝士', '全脂鮮奶', '清淨園低卡阿洛酮糖漿', '海鹽', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '忌廉芝士 15g（室溫軟化）＋全脂鮮奶 20ml（打芝士奶蓋）', '全脂鮮奶 110ml（入 Cool 凍奶壺）', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '海鹽 1 小撮', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒'],
    steps: '杯底打勻抹茶加冰及奶底，淋 Espresso 後倒上微鹹芝士奶蓋（忌廉芝士只於杯內攪打）。',
    detailedSteps: [
      { title: '小碗打好微鹹芝士奶蓋', time: '00:00', detail: '將 15g 軟化忌廉芝士、20ml 鮮奶、1 茶匙阿洛酮糖漿及 1 小撮海鹽放小碗，用電動攪拌棒打發 20 秒至濃稠絲滑奶蓋狀（嚴禁將忌廉芝士放入奶壺）。' },
      { title: '高杯打勻抹茶液加冰及 Cool 鮮奶', time: '00:45', detail: '高杯（≤14cm）將 2.5g 無糖抹茶粉加 30ml 溫水打勻，放 5 粒大冰塊，用 Cool 凍奶壺打入 110ml 全脂鮮奶。' },
      { title: '加 1 份 Espresso 再淋上芝士奶蓋', time: '01:55', detail: '先注入 1 份 Espresso，再用湯匙緩緩倒上預打好嘅微鹹芝士奶蓋封頂。' },
      { title: 'Clean 清洗奶壺並就口品嚐', time: '02:35', detail: '直接就口飲感受鹹香芝士奶蓋配宇治抹茶拿鐵（控糖 4g）；完事即按奶壺 Clean 鍵！' }
    ],
    tips: '將忌廉芝士同鮮奶放小碗用電動攪拌棒打，20 秒就做到茶飲店級芝士奶蓋，仲完全保護 De\'Longhi 奶壺！'
  },
  {
    id: 'g31', cat: 'gf', name: '走甜鐵觀音濃縮鮮奶拿鐵', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 115, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 110, supportsTemp: true,
    ingredients: ['無糖鐵觀音茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    portions: ['無糖鐵觀音茶粉 3g（約 1 滿茶匙）＋溫水 35ml', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內用溫水＋電動攪拌棒打勻無糖鐵觀音茶粉，注入全脂奶泡與 1 份 Espresso（凍熱皆宜）。',
    detailedSteps: [
      { title: '高杯溫水打勻鐵觀音茶湯', time: '00:00', detail: '高杯（≤14cm）加入 3g 無糖鐵觀音茶粉與 35ml 約 60°C 溫水，用電動攪拌棒打 15 秒至蘭花焙香茶沫浮起（嚴禁將茶粉倒入機身／奶壺）。' },
      { title: '依凍／熱喜好打入全脂奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊用 Cool 凍奶壺；熱飲換 Hot 熱奶壺打出 150ml 絲滑全脂鮮奶泡。' },
      { title: '淋上 1 份 Espresso 融合烏龍茶香', time: '01:45', detail: '萃取 1 份 Espresso 淋入杯頂，重焙鐵觀音茶韻與咖啡完美平衡。' },
      { title: '即按奶壺 Clean 鍵清洗', time: '02:30', detail: '完全 0 添加糖且帶 7g 蛋白質，飲前攪勻即可；完事按 Clean 清洗奶壺！' }
    ],
    tips: '鐵觀音茶粉本身焙火香濃、回甘極強，唔落糖已經有濃郁台式碳焙鮮奶茶啡層次！'
  },
  {
    id: 'g32', cat: 'gf', name: '走甜炭焙烏龍燕麥濃縮拿鐵', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 125, protein: 4, carbs: 15, fat: 6, sugar: 0, caffeine: 110, supportsTemp: true,
    ingredients: ['無糖烏龍茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    portions: ['無糖烏龍茶粉 3g＋溫水 35ml', 'Oatly 咖啡師燕麥奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '無糖烏龍茶粉於杯內打勻，配 Oatly 燕麥奶泡與 1 份 Espresso，穀香襯托炭焙茶韻 0 糖順口。',
    detailedSteps: [
      { title: '杯內打勻炭焙烏龍茶底', time: '00:00', detail: '高杯（≤14cm）放 3g 無糖烏龍茶粉及 35ml 溫水，用電動攪拌棒徹底攪散至無沉澱。' },
      { title: '選凍或熱打入 Oatly 燕麥奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊用 Cool 凍奶壺、熱飲換 Hot 熱奶壺，打入 150ml Oatly 燕麥奶泡。' },
      { title: '頂層加入 1 份 Espresso', time: '01:45', detail: '萃取 1 份 Espresso 淋於燕麥奶泡表面，形成茶、奶、啡三層自然漸層。' },
      { title: '按 Clean 鍵清洗奶壺', time: '02:30', detail: '0 添加糖依然有燕麥天然穀甜，完事即按 Clean 清洗奶壺。' }
    ],
    tips: '炭焙烏龍配 Oatly 燕麥奶係精品茶飲店熱賣組合，熱飲特別香滑暖身！'
  },
  {
    id: 'g33', cat: 'gf', name: '走甜茉莉綠茶氣泡冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 15, protein: 0, carbs: 3, fat: 0, sugar: 0, caffeine: 115,
    ingredients: ['無糖茉莉綠茶粉', '無糖梳打水', '新鮮檸檬', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖茉莉綠茶粉 2g＋溫水 25ml', '冰凍無糖梳打水 150ml', '新鮮檸檬 1/4 個（榨汁提香）＋1 片裝飾', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '高杯放檸檬汁、冰塊及無糖梳打水，緩緩疊上打勻無糖茉莉綠茶液與 Cold Brew，花香極清爽。',
    detailedSteps: [
      { title: '小杯預打濃縮茉莉綠茶液', time: '00:00', detail: '小杯中以 25ml 溫水＋電動攪拌棒打勻 2g 無糖茉莉綠茶粉（散發淡雅茉莉花香）。' },
      { title: '高杯備檸檬無糖梳打冰底', time: '00:35', detail: '高杯（≤14cm）擠入 1/4 個檸檬汁並貼檸檬片，加滿 6 粒大冰塊再緩慢倒入 150ml 無糖梳打水。' },
      { title: '輕倒茉莉茶湯並萃 Cold Brew', time: '01:05', detail: '輕倒茉莉綠茶液入氣泡水，再於 De\'Longhi 按 Cold Brew 模式萃取冷萃咖啡於頂層。' },
      { title: '輕攪享用 0 糖花茶氣泡', time: '02:35', detail: '僅 15 kcal、0 糖又免洗奶壺，茉莉花香跟檸檬冷萃極清新解膩！' }
    ],
    tips: '無糖茉莉綠茶粉用約 45–50°C 溫水沖泡最能留住花香而唔出茶澀味。'
  },
  {
    id: 'g34', cat: 'gf', name: '走甜錫蘭紅茶豆乳港式鴛鴦', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 100, protein: 8, carbs: 6, fat: 5, sugar: 0, caffeine: 120, supportsTemp: true,
    ingredients: ['無糖錫蘭紅茶粉', '無糖豆漿', 'illy 中焙咖啡豆'],
    portions: ['無糖錫蘭紅茶粉 2.5g＋熱水 35ml', '無糖豆漿 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻無糖錫蘭紅茶粉，注入無糖豆漿奶泡與 Espresso，低卡高蛋白無糖港式豆乳鴛鴦。',
    detailedSteps: [
      { title: '高杯熱水打勻錫蘭紅茶茶底', time: '00:00', detail: '高杯（≤14cm）加入 2.5g 無糖錫蘭紅茶粉與 35ml 約 70°C 熱水，用電動攪拌棒打勻成濃紅茶液。' },
      { title: '無糖豆漿打入植物奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊並將冰無糖豆漿倒入 Cool 凍奶壺；熱飲則換 Hot 熱奶壺打出 150ml 豆乳奶泡。' },
      { title: '加入 1 份 Espresso 成「走甜豆乳鴛鴦」', time: '01:45', detail: '萃取 1 份 Espresso 淋入杯頂，紅茶醇厚跟豆香 Espresso 完美結合。' },
      { title: '即按奶壺 Clean 鍵沖洗', time: '02:30', detail: '整杯得 100 kcal、0g 糖但提供 8g 蛋白；記得即刻按 Clean 清洗走豆漿！' }
    ],
    tips: '錫蘭紅茶粉本身較耐高溫，用 70°C 溫熱水沖會比 50°C 更出香港茶餐廳茶香！'
  },
  {
    id: 'g35', cat: 'gf', name: '走甜黑芝麻玄米燕麥濃縮拿鐵', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 145, protein: 5, carbs: 16, fat: 7, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖玄米茶粉', '無糖黑芝麻粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    portions: ['無糖玄米茶粉 2g＋無糖黑芝麻粉 1 茶匙（約 4g）', '溫水 35ml', 'Oatly 咖啡師燕麥奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯內打勻無糖玄米茶粉與黑芝麻粉，注入 Oatly 燕麥奶泡及 1 份 Espresso，雙重堅果穀香。',
    detailedSteps: [
      { title: '高杯雙粉溫水打成芝麻炒米糊', time: '00:00', detail: '高杯（≤14cm）加入玄米茶粉、無糖黑芝麻粉及 35ml 溫水，用電動攪拌棒徹底打 15 秒至順滑起香。' },
      { title: '加冰（凍飲）並打 Oatly 燕麥奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊用 Cool 奶壺、熱飲用 Hot 奶壺，打入 150ml Oatly 燕麥奶泡。' },
      { title: '萃取 1 份 Espresso 融合', time: '01:45', detail: '將 1 份 Espresso 慢慢倒落頂層，炭灰色芝麻漸層超有質感。' },
      { title: '按 Clean 鍵清洗奶壺', time: '02:30', detail: '0 添加糖靠芝麻與炒米天然香氣已經好有滿足感，用完記得按 Clean！' }
    ],
    tips: '黑芝麻含豐富芝麻素與健康油脂，配玄米炒香做成熱飲特別滋潤！'
  },
  {
    id: 'g36', cat: 'gf', name: '走甜京都焙茶豆乳濃縮拿鐵', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 105, protein: 8, carbs: 6, fat: 5, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', '無糖豆漿', 'illy 中焙咖啡豆'],
    portions: ['無糖焙茶粉 3g＋溫水 35ml', '無糖豆漿 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻無糖焙茶粉，配高蛋白無糖豆漿奶泡與 Espresso，豆香烘焙 0 糖最輕盈。',
    detailedSteps: [
      { title: '杯底溫水打勻無糖焙茶液', time: '00:00', detail: '高杯（≤14cm）落 3g 無糖焙茶粉及 35ml 溫水，用電動攪拌棒打勻。' },
      { title: '用無糖豆漿打出細密植物奶泡', time: '00:40', detail: '凍飲加 5 粒大冰塊用 Cool 奶壺、熱飲用 Hot 奶壺，打入 150ml 無糖豆漿。' },
      { title: '淋上 1 份 Espresso', time: '01:40', detail: '萃取 1 份 Espresso 倒落頂層，炭焙茶與黃豆堅果氣息超夾。' },
      { title: '立即 Clean 清洗奶壺', time: '02:25', detail: '零糖零乳糖但有 8g 蛋白，完事記得即按 Clean 鍵清洗走豆漿。' }
    ],
    tips: '豆漿本身味道較淡，加重至 3g 焙茶粉就可以做出茶味好出嘅走甜 Hojicha Soy Latte。'
  },
  {
    id: 'g37', cat: 'gf', name: '走甜伯爵茶燕麥濃縮拿鐵', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 125, protein: 4, carbs: 15, fat: 6, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['無糖伯爵茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    portions: ['無糖伯爵茶粉 2g＋溫水 30ml', 'Oatly 咖啡師燕麥奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯底打勻無糖伯爵茶粉，注入 Oatly 燕麥奶泡與 1 份 Espresso，佛手柑花香配穀物甜感 0 糖。',
    detailedSteps: [
      { title: '杯底打滑無糖伯爵茶液', time: '00:00', detail: '高杯（≤14cm）放 2g 無糖伯爵茶粉同 30ml 溫水，用電動攪拌棒攪勻至佛手柑香氣散出。' },
      { title: '按凍／熱選奶壺打 Oatly 燕麥奶', time: '00:40', detail: '凍飲放 5 粒大冰塊配 Cool 奶壺、熱飲換 Hot 奶壺，打出 150ml 燕麥奶泡。' },
      { title: '注入 1 份 Espresso 做英式 Dirty', time: '01:40', detail: '萃取 1 份 Espresso 淋於面層，英式伯爵花香、燕麥與咖啡三層順滑融合。' },
      { title: '按 Clean 鍵保養奶壺', time: '02:25', detail: '飲前攪勻享受 0 糖伯爵燕麥咖啡，完事記得按奶壺 Clean 鍵！' }
    ],
    tips: 'Oatly 燕麥奶比鮮奶多一份天然麥香甜感，配合伯爵茶飲落完全唔覺得係走甜！'
  },
  {
    id: 'g38', cat: 'gf', name: '走甜烏龍海鹽凍奶蓋冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 105, protein: 6, carbs: 8, fat: 5, sugar: 0, caffeine: 115,
    ingredients: ['無糖烏龍茶粉', '全脂鮮奶', '海鹽', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖烏龍茶粉 3g＋溫水 30ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '全脂鮮奶 110ml（入 Cool 凍奶壺）', '海鹽 1 小撮', '大粒冰塊 6 粒'],
    steps: '高杯打勻烏龍茶液加冰及 Cold Brew，面頭打厚身凍奶泡撒海鹽，0 糖茶飲店海鹽烏龍奶蓋感。',
    detailedSteps: [
      { title: '高杯打勻無糖炭焙烏龍液', time: '00:00', detail: '高杯（≤14cm）放 3g 無糖烏龍茶粉＋30ml 溫水用電動攪拌棒打勻。' },
      { title: '加滿冰塊並萃 Cold Brew 拌勻', time: '00:40', detail: '放 6 粒大冰塊，按 Cold Brew 模式萃取 1 份咖啡落杯並輕攪成烏龍冷萃底。' },
      { title: 'Cool 凍奶壺打入厚凍奶泡', time: '02:10', detail: '裝上全脂鮮奶 Cool 凍奶壺打入 3cm 厚綿密白奶泡蓋頂。' },
      { title: '撒海鹽提甘＋Clean 奶壺', time: '02:55', detail: '奶蓋表面撒 1 小撮海鹽，就口飲感受鹹芝士般奶香配甘醇烏龍咖啡；用完即按 Clean！' }
    ],
    tips: '烏龍茶配少許海鹽特別容易帶出茶湯回甘感，完全唔洗落糖就飲到似台式海鹽奶蓋茶！'
  },
  {
    id: 'g39', cat: 'gf', name: '走甜抹茶杏仁奶濃縮拿鐵', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 78, protein: 3, carbs: 5, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖杏仁奶', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 30ml', '無糖杏仁奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內打勻無糖抹茶，注入低卡無糖杏仁奶泡與 Espresso，整杯僅 78 kcal / 0 糖極輕盈。',
    detailedSteps: [
      { title: '高杯溫水打勻宇治抹茶底', time: '00:00', detail: '高杯（≤14cm）加入 2.5g 無糖抹茶粉與 30ml 溫水，用電動攪拌棒打勻至無粉粒。' },
      { title: '無糖杏仁奶入奶壺打泡', time: '00:40', detail: '凍飲加 5 粒大冰塊配 Cool 凍奶壺、熱飲用 Hot 熱奶壺，打出堅果香杏仁奶泡。' },
      { title: '頂層加入 1 份 Espresso', time: '01:40', detail: '萃取 1 份 Espresso 淋面，杏仁堅果香、抹茶微甘與中焙咖啡極清爽。' },
      { title: '按 Clean 鍵清洗奶壺', time: '02:25', detail: '全系列中熱量最低嘅奶類 Dirty 抹茶拿鐵（78 kcal / 0g 糖），完事即按 Clean！' }
    ],
    tips: '無糖杏仁奶每杯少一半以上卡路里，最啱配芝士多士或牛角包等較飽肚早餐平衡熱量！'
  },
  {
    id: 'g40', cat: 'gf', name: '微甜鐵觀音蜂蜜濃縮拿鐵', tag: '微甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 135, protein: 7, carbs: 14, fat: 5, sugar: 4, caffeine: 110, supportsTemp: true,
    ingredients: ['無糖鐵觀音茶粉', '全脂鮮奶', '蜜糖', 'illy 中焙咖啡豆'],
    portions: ['無糖鐵觀音茶粉 3g＋溫水 35ml', '純蜜糖 半茶匙（約 4g 控糖）', '全脂鮮奶 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '杯內打勻鐵觀音茶粉與半茶匙蜜糖，注入全脂奶泡及 Espresso，茶香蜜韻柔和僅 4g 糖。',
    detailedSteps: [
      { title: '高杯打勻鐵觀音＋半茶匙蜜糖', time: '00:00', detail: '高杯（≤14cm）放入 3g 無糖鐵觀音茶粉、半茶匙蜜糖與 35ml 約 60°C 溫水，用電動攪拌棒攪打 15 秒溶勻。' },
      { title: '按凍／熱注入全脂奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊配 Cool 凍奶壺、熱飲改用 Hot 熱奶壺，打入 150ml 鮮奶泡。' },
      { title: '淋上 1 份 Espresso', time: '01:45', detail: '萃取 1 份 Espresso 淋入頂層，蜜香帶出鐵觀音焙茶餘韻。' },
      { title: '按 Clean 鍵清潔奶壺', time: '02:30', detail: '輕攪後品嚐花蜜茶香拿鐵（糖分 ≤4g），用完記得按奶壺 Clean 鍵！' }
    ],
    tips: '半茶匙蜂蜜已足夠帶出鐵觀音茶葉甜潤感，唔會蓋過茶味亦符合 ≤5g 微甜原則。'
  },
  {
    id: 'g41', cat: 'gf', name: '微甜桂花烏龍濃縮冷萃', tag: '微甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 38, protein: 0, carbs: 9, fat: 0, sugar: 4, caffeine: 115,
    ingredients: ['無糖烏龍茶粉', '桂花蜜', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖烏龍茶粉 2.5g＋溫水 25ml', '桂花蜜 1 平茶匙（約 6g，控糖 4g）', '冰凍無糖梳打水 150ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '高杯用溫水打勻烏龍茶粉與 1 平茶匙桂花蜜，加滿冰及無糖梳打水，面頭萃取 Cold Brew。',
    detailedSteps: [
      { title: '小杯溫水打勻烏龍與桂花蜜', time: '00:00', detail: '小杯放入 2.5g 無糖烏龍茶粉、1 平茶匙桂花蜜及 25ml 溫水，用電動攪拌棒攪勻至花蜜完全化開（鎖死 ≤4g 糖）。' },
      { title: '高杯裝冰倒入無糖梳打水', time: '00:40', detail: '高杯（≤14cm）加滿 6 粒大冰塊，倒入 150ml 冰凍無糖梳打水至七分滿。' },
      { title: '疊上桂花烏龍茶湯＋Cold Brew', time: '01:05', detail: '緩慢倒入桂花烏龍茶液，再放到咖啡機按 Cold Brew 模式萃取咖啡於頂層。' },
      { title: '輕攪飲盡高雅桂花氣泡', time: '02:35', detail: '免洗奶壺又只有 38 kcal，飲起嚟有滿口清雅桂花烏龍香！' }
    ],
    tips: '精準用「1 平茶匙」桂花蜜（唔好滿匙），已經香甜撲鼻又嚴守 4g 糖微甜指標！'
  },
  {
    id: 'g42', cat: 'gf', name: '微甜茉莉白桃冷萃茶咖', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 24, protein: 0, carbs: 5, fat: 0, sugar: 3, caffeine: 115,
    ingredients: ['無糖茉莉綠茶粉', '無糖白桃氣泡水', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖茉莉綠茶粉 2g＋溫水 25ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '冰凍無糖白桃氣泡水 155ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '高杯滿冰倒無糖白桃氣泡水，緩緩疊上微甜茉莉綠茶液及 Cold Brew，雙重花果香僅 24 kcal。',
    detailedSteps: [
      { title: '小杯打勻微甜茉莉綠茶液', time: '00:00', detail: '小杯加入 2g 無糖茉莉綠茶粉、1 茶匙阿洛酮糖漿與 25ml 溫水，用電動攪拌棒打勻。' },
      { title: '高杯裝滿冰倒無糖白桃氣泡水', time: '00:35', detail: '高杯（≤14cm）加滿 6 粒大冰塊，沿杯壁慢慢倒入 155ml 無糖白桃氣泡水（切忌落入機身水箱）。' },
      { title: '倒入茉莉茶液並萃 Cold Brew', time: '01:05', detail: '輕倒茉莉綠茶液入白桃氣泡，再於 De\'Longhi 按 Cold Brew 模式萃取 1 份冷萃淋面。' },
      { title: '輕拌享受蜜桃茉莉清香', time: '02:35', detail: '整杯僅 24 kcal / 3g 糖，白桃同茉莉花茶味道極浪漫又輕盈！' }
    ],
    tips: '茉莉花同白桃味極夾，比純水配梳打更加有水果茶氣息而完全唔肥！'
  },
  {
    id: 'g43', cat: 'gf', name: '微甜宇治抹茶士多啤梨凍拿鐵（控糖版）', tag: '微甜', mode: 'indulge',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 135, protein: 7, carbs: 14, fat: 5, sugar: 4, caffeine: 115,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '士多啤梨', '全脂鮮奶', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['辻利即溶無糖宇治抹茶粉 2.5g＋溫水 25ml', '新鮮士多啤梨 2 粒（約 30g 壓蓉，僅 ~1.5g 天然果糖）', '清淨園低卡阿洛酮糖漿 1 茶匙', '全脂鮮奶 130ml（入 Cool 凍奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒'],
    steps: '杯底壓出士多啤梨蓉拌阿洛酮糖漿，加冰用 Cool 奶壺打鮮奶，再淋無糖抹茶液與 Espresso 成粉白綠啡漸層。',
    detailedSteps: [
      { title: '小杯打抹茶液＋高杯底壓士多啤梨', time: '00:00', detail: '小杯以 25ml 溫水＋電動攪拌棒打勻抹茶液備用；透明高杯（≤14cm）放入 2 粒士多啤梨＋1 茶匙阿洛酮糖漿用匙壓出果泥。' },
      { title: '加冰並用 Cool 奶壺打鮮奶', time: '00:50', detail: '高杯放入 5 粒大冰塊鎖住草莓底，裝上全脂鮮奶 Cool 凍奶壺打入 130ml 鮮奶（粉紅＋純白雙層！）。' },
      { title: '緩緩淋上抹茶液與 Espresso', time: '01:55', detail: '沿冰塊輕倒翠綠抹茶液，再淋上 1 份 Espresso，呈現四色春日漸層打卡杯。' },
      { title: '即按奶壺 Clean 鍵清潔', time: '02:35', detail: '飲前攪勻感受草莓奶香配宇治抹茶咖啡（嚴控 ≤4g 糖）；用完即按 Clean！' }
    ],
    tips: '靠新鮮士多啤梨僅 2 粒做天然粉紅果泥（只有 ~1.5g 糖）加上零卡阿洛酮糖漿，既靚到似日本 Cafe 又完全唔超糖！'
  },
  {
    id: 'g44', cat: 'gf', name: '微甜烏龍生椰濃縮拿鐵', tag: '微甜', mode: 'balanced',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsWhisk: true,
    kcal: 145, protein: 3, carbs: 13, fat: 9, sugar: 3, caffeine: 110, supportsTemp: true,
    ingredients: ['無糖烏龍茶粉', '厚椰乳', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆'],
    portions: ['無糖烏龍茶粉 3g＋溫水 35ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '厚椰乳 140ml（凍飲雪凍 / 熱飲隔水微溫）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻無糖烏龍茶粉與阿洛酮糖漿，倒入厚椰乳配 1 份 Espresso，炭焙茶韻配椰奶絲滑且免洗奶壺。',
    detailedSteps: [
      { title: '高杯打勻微甜炭焙烏龍底', time: '00:00', detail: '高杯（≤14cm）放 3g 無糖烏龍茶粉、1 茶匙阿洛酮糖漿與 35ml 溫水，用電動攪拌棒打勻。' },
      { title: '加冰（凍飲）倒入厚椰乳', time: '00:45', detail: '凍飲加 5 粒大冰塊後直接倒入 140ml 冰凍厚椰乳；熱飲則略微加熱厚椰乳倒入（不入奶壺）。' },
      { title: '萃取 1 份 Espresso 淋面', time: '01:15', detail: '加 1 份 Espresso 於面層，烏龍焙香加厚椰乳奶感超級絲滑！' },
      { title: '攪勻即飲（免洗奶壺）', time: '02:00', detail: '糖分僅 3g 且免洗奶泡壺，平日朝早 3 分鐘內做好！' }
    ],
    tips: '生椰乳自帶天然清甜，只需 1 茶匙阿洛酮糖漿即提鮮！'
  },
  {
    id: 'g45', cat: 'gf', name: '微甜錫蘭港式絲滑微甜鴛鴦', tag: '微甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 145, protein: 7, carbs: 11, fat: 8, sugar: 4, caffeine: 120, supportsTemp: true,
    ingredients: ['無糖錫蘭紅茶粉', '淡奶', '全脂鮮奶', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆'],
    portions: ['無糖錫蘭紅茶粉 2.5g＋熱水 35ml', '黑白淡奶 20ml', '清淨園低卡阿洛酮糖漿 1 湯匙', '全脂鮮奶 120ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '熱水打勻錫蘭紅茶粉、阿洛酮糖漿與黑白淡奶做「茶走／微甜茶底」，配奶泡與 Espresso（凍熱皆宜）。',
    detailedSteps: [
      { title: '熱水打勻紅茶並加淡奶與糖漿', time: '00:00', detail: '高杯（≤14cm）將 2.5g 無糖錫蘭紅茶粉＋35ml 約 70°C 熱水用電動攪拌棒打勻，加入 20ml 黑白淡奶及 1 湯匙阿洛酮糖漿攪勻。' },
      { title: '按凍／熱模式注入鮮奶泡', time: '00:45', detail: '凍飲加 5 粒大冰塊配 Cool 奶壺、熱飲改用 Hot 熱奶壺打出 120ml 全脂奶泡。' },
      { title: '淋上 1 份 Espresso 完成微甜鴛鴦', time: '01:45', detail: '萃取 1 份 Espresso 淋入杯頂，還原香港精品茶記絲滑厚身鴛鴦但只得 ≤4g 糖！' },
      { title: '按奶壺 Clean 鍵清潔', time: '02:30', detail: '飲前攪勻品嚐，完事即按奶壺 Clean 鍵清洗。' }
    ],
    tips: '用「黑白淡奶 ＋ 阿洛酮糖漿」代替全糖煉奶，完美重現絲襪奶厚感同時幫女朋友控糖 ≤4g！'
  },
  {
    id: 'g46', cat: 'gf', name: '微甜柚子焙茶氣泡冷萃', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 42, protein: 0, carbs: 10, fat: 0, sugar: 5, caffeine: 110,
    ingredients: ['無糖焙茶粉', '韓式柚子茶醬', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖焙茶粉 2.5g＋溫水 25ml', '韓式柚子茶醬 1 平茶匙（約 8g，控糖 5g）', '冰凍無糖梳打水 155ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '杯底拌勻韓式柚子醬與焙茶液，加冰及無糖梳打水，面頭萃取 Cold Brew，柑橘焙香清爽控糖。',
    detailedSteps: [
      { title: '高杯打勻柚子醬與無糖焙茶', time: '00:00', detail: '高杯（≤14cm）加入 1 平茶匙韓式柚子茶醬（嚴格控糖 ≤5g）、2.5g 無糖焙茶粉及 25ml 溫水，用電動攪拌棒打勻化開果醬。' },
      { title: '放滿大冰塊固定果香底', time: '00:45', detail: '放入 6 粒大冰塊至八分滿降溫。' },
      { title: '沿杯壁倒無糖梳打水', time: '01:05', detail: '緩慢倒入 155ml 無糖梳打水至七分滿保留氣泡。' },
      { title: 'Cold Brew 模式萃取上層', time: '01:30', detail: '按 De\'Longhi Cold Brew 模式萃取 1 份冷萃落面，飲前攪勻柚子皮絲與烘焙咖啡茶香！' }
    ],
    tips: '焙茶嘅炒香同韓國柚子柑橘香超級夾，比一般凍檸茶更有日本和風感。'
  },
  {
    id: 'g47', cat: 'gf', name: '微甜黑芝麻抹茶豆乳拿鐵', tag: '微甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 140, protein: 9, carbs: 11, fat: 7, sugar: 3, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖黑芝麻粉', '無糖豆漿', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆'],
    portions: ['辻利即溶無糖宇治抹茶粉 2g＋無糖黑芝麻粉 1 茶匙（約 4g）', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '溫水 35ml', '無糖豆漿 150ml（入 Cool／Hot 奶壺）', 'illy 中焙咖啡豆 1 份 Espresso（約 40ml）', '大粒冰塊 5 粒（凍飲用）'],
    steps: '高杯打勻抹茶、黑芝麻粉與阿洛酮糖漿，注入無糖豆漿奶泡與 Espresso，養生高蛋白僅 3g 糖。',
    detailedSteps: [
      { title: '高杯打勻黑芝麻抹茶雙粉液', time: '00:00', detail: '高杯（≤14cm）放無糖抹茶粉、無糖黑芝麻粉、1 茶匙阿洛酮糖漿與 35ml 溫水，用電動攪拌棒攪勻至絲滑無渣。' },
      { title: '無糖豆漿入奶壺打出細滑泡', time: '00:45', detail: '凍飲加 5 粒大冰塊用 Cool 奶壺、熱飲換 Hot 奶壺，打入 150ml 無糖豆漿奶泡。' },
      { title: '頂層加入 1 份 Espresso', time: '01:45', detail: '萃取 1 份 Espresso 淋入杯頂，呈現灰黑、抹茶綠與乳白深啡多層視覺！' },
      { title: '即時 Clean 清洗奶壺', time: '02:30', detail: '單杯有成 9g 優質蛋白兼只有 3g 糖，完事記得即按 Clean 清洗奶壺！' }
    ],
    tips: '黑芝麻加抹茶屬於京都傳統和菓子配搭，配豆奶香滑之餘對頭髮皮膚都好有益！'
  },
  {
    id: 'g48', cat: 'gf', name: '微甜伯爵青檸氣泡冷萃', tag: '微甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 24, protein: 0, carbs: 5, fat: 0, sugar: 3, caffeine: 115,
    ingredients: ['無糖伯爵茶粉', '新鮮青檸', '無糖梳打水', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖伯爵茶粉 2g＋溫水 25ml', '清淨園低卡阿洛酮糖漿 1 茶匙（約 5ml）', '新鮮青檸 1/4 個（榨汁＋1 片裝飾）', '冰凍無糖梳打水 150ml', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '小杯打勻伯爵茶液與阿洛酮糖漿，高杯備青檸汁、冰塊與無糖梳打水，疊上茶湯與 Cold Brew。',
    detailedSteps: [
      { title: '小杯打勻微甜伯爵茶液', time: '00:00', detail: '小杯加入 2g 無糖伯爵茶粉、1 茶匙阿洛酮糖漿及 25ml 溫水，用電動攪拌棒打勻。' },
      { title: '高杯備新鮮青檸梳打冰底', time: '00:35', detail: '高杯（≤14cm）榨入 1/4 個青檸汁、貼一片青檸，加滿 6 粒大冰塊後緩慢倒入 150ml 無糖梳打水。' },
      { title: '輕倒伯爵茶液並萃 Cold Brew', time: '01:05', detail: '將微甜伯爵茶液沿冰塊輕輕倒入，再放到咖啡機按 Cold Brew 模式萃取咖啡疊於頂層。' },
      { title: '輕拌飲用（僅 24 kcal / 3g 糖）', time: '02:35', detail: '佛手柑與青檸柑橘氣息雙重爆發，清爽零負擔又免洗奶壺！' }
    ],
    tips: '青檸同伯爵茶入面嘅佛手柑都係柑橘類香氣，拼埋一齊飲似飲緊高級香草氣泡茶啡！'
  },
  {
    id: 'g49', cat: 'gf', name: '微甜焙茶芝士奶蓋冷萃', tag: '微甜', mode: 'indulge',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true, supportsTemp: false,
    kcal: 155, protein: 7, carbs: 11, fat: 9, sugar: 4, caffeine: 115,
    ingredients: ['無糖焙茶粉', '忌廉芝士', '全脂鮮奶', '清淨園低卡阿洛酮糖漿', '海鹽', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖焙茶粉 3g＋溫水 30ml', '忌廉芝士 15g（軟化）＋鮮奶 20ml＋海鹽 1 撮（打奶蓋）', '全脂鮮奶 100ml（入 Cool 凍奶壺）', '清淨園低卡阿洛酮糖漿 1 茶匙', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 5 粒'],
    steps: '高杯打勻焙茶加冰、Cold Brew 與 Cool 鮮奶，頂層蓋上小碗打勻嘅微鹹忌廉芝士奶蓋。',
    detailedSteps: [
      { title: '小碗打好微鹹芝士奶蓋', time: '00:00', detail: '小碗內放 15g 軟化忌廉芝士、20ml 鮮奶、1 茶匙阿洛酮糖漿與 1 小撮海鹽，用電動攪拌棒打發 20 秒成滑溜奶蓋（勿放入奶壺）。' },
      { title: '高杯打勻焙茶加冰及 Cold Brew', time: '00:45', detail: '高杯（≤14cm）將 3g 無糖焙茶粉＋30ml 溫水打勻，放 5 粒大冰塊，按 Cold Brew 模式萃取咖啡直落杯中，再用 Cool 奶壺打入 100ml 凍鮮奶。' },
      { title: '緩緩倒上微鹹芝士奶蓋封頂', time: '02:15', detail: '用湯匙把預調好嘅芝士奶蓋輕鋪於面層，可撒極少焙茶粉裝飾。' },
      { title: '按 Clean 鍵清洗奶壺並就口飲', time: '02:45', detail: '直接就口飲感受到炭焙茶咖同濃郁鹹芝士奶蓋完美結合（控糖 ≤4g）；記得按 Clean 清洗奶壺！' }
    ],
    tips: '芝士奶蓋一定要喺小碗用手持電動攪拌棒打發，唔單止 20 秒即成，仲百分百保護 De\'Longhi 奶壺管路！'
  },
  {
    id: 'g50', cat: 'gf', name: '微甜茉莉椰青水濃縮冷萃', tag: '微甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true, supportsTemp: false,
    kcal: 48, protein: 0, carbs: 11, fat: 0, sugar: 5, caffeine: 115,
    ingredients: ['無糖茉莉綠茶粉', '100% 純椰青水', 'illy 中焙咖啡豆', '大粒冰塊'],
    portions: ['無糖茉莉綠茶粉 2g＋溫水 25ml', '冰凍 100% 純椰青水 160ml（無添加糖）', 'illy 中焙咖啡豆 1 份 Cold Brew 冷萃（約 90ml）', '大粒冰塊 6 粒'],
    steps: '高杯加冰倒入 100% 純椰青水，淋上打勻無糖茉莉綠茶液與 Cold Brew，天然微甜零脂肪。',
    detailedSteps: [
      { title: '小杯打勻無糖茉莉綠茶濃縮液', time: '00:00', detail: '小杯放 2g 無糖茉莉綠茶粉與 25ml 溫水，用電動攪拌棒打勻釋出清香。' },
      { title: '高杯滿冰倒入 100% 純椰青水', time: '00:35', detail: '高杯（≤14cm）放滿 6 粒大冰塊，倒入 160ml 雪凍 100% 純椰青水至七分滿（純椰青水帶天然微甜約 5g 糖）。' },
      { title: '輕淋茉莉茶液並萃 Cold Brew', time: '01:00', detail: '沿冰塊慢慢倒入茉莉茶液，再於 De\'Longhi 按 Cold Brew 模式萃取 1 份冷萃落最頂層。' },
      { title: '攪勻飲用（零脂肪・免洗奶壺）', time: '02:30', detail: '椰青水嘅天然清甜將茉莉花香同冷萃咖啡串連得極清新，運動或早上補水首選！' }
    ],
    tips: '揀透明支裝無加糖嘅 100% 純椰青水（唔係濃椰漿），每杯僅 48 kcal、0g 脂肪，天然控糖 ≤5g！'
  }
];
