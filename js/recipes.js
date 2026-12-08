// Complete 60-recipe database (20 Xiaomi Air Fryer Breakfasts + 20 Boyfriend Iced Drinks + 20 Girlfriend Tea-Coffee)
// 100% Shrimp-Free, 0 Alcohol, 100% Caffeinated Drinks, Girlfriend Sugar <= 5g

export const BASE_RECIPES = [
  // --- 20 XIAOMI AIR FRYER BREAKFASTS (Shrimp-Free, Per-Person Nutrition, <= 10 mins) ---
  {
    id: 'f01', cat: 'food', name: '芝士流心蛋厚切多士', tag: '高蛋白', mode: 'protein',
    device: '170°C · 7分鐘', mins: 7, kcal: 295, protein: 16, carbs: 26, fat: 13, sugar: 2,
    liteSwap: {
      name: '全麥厚多士芝士流心蛋', kcal: 270, protein: 17, sugar: 1,
      replacements: [['厚切方包', '全麥厚方包']]
    },
    ingredients: ['厚切方包', '雞蛋', '雙色芝士碎', '火腿片'],
    steps: '厚方包中間壓凹打入雞蛋，周圍鋪芝士碎及火腿碎，墊無漂白氣炸鍋紙盤 170°C 氣炸 7 分鐘即成流心。'
  },
  {
    id: 'f02', cat: 'food', name: '脆口酸種麵包配牛油果煙三文魚', tag: '高蛋白', mode: 'protein',
    device: '180°C · 4分鐘', mins: 4, kcal: 310, protein: 18, carbs: 24, fat: 15, sugar: 1,
    ingredients: ['酸種麵包', '牛油果', '煙三文魚', '新鮮檸檬'],
    steps: '酸種麵包墊紙盤 180°C 氣炸 4 分鐘至金黃香脆，搽牛油果蓉、鋪煙三文魚，滴檸檬汁撒黑椒。'
  },
  {
    id: 'f03', cat: 'food', name: '酥脆芝士火腿牛角包', tag: '5分鐘極速', mode: 'indulge',
    device: '160°C · 5分鐘', mins: 5, kcal: 365, protein: 13, carbs: 30, fat: 21, sugar: 4,
    liteSwap: {
      name: '酸種多士夾芝士火腿', kcal: 265, protein: 15, sugar: 1,
      replacements: [['急凍牛角包', '酸種麵包']]
    },
    ingredients: ['急凍牛角包', '芝士片', '火腿片'],
    steps: '急凍牛角包無需解凍墊紙盤 160°C 氣炸 5 分鐘至酥脆，切開夾入芝士片與火腿。'
  },
  {
    id: 'f04', cat: 'food', name: '氣炸蘑菇芝士焗貝果 (Bagel)', tag: '均衡日常', mode: 'balanced',
    device: '180°C · 5分鐘', mins: 5, kcal: 320, protein: 14, carbs: 42, fat: 10, sugar: 3,
    ingredients: ['原味貝果', '鮮蘑菇', '雙色芝士碎'],
    steps: 'Bagel 切半鋪上切片蘑菇及芝士碎，墊紙盤 180°C 氣炸 5 分鐘至外脆內煙韌。'
  },
  {
    id: 'f05', cat: 'food', name: '焦糖布丁乳酪厚多士', tag: '週末打卡', mode: 'indulge',
    device: '170°C · 9分鐘', mins: 9, kcal: 340, protein: 14, carbs: 38, fat: 14, sugar: 9,
    liteSwap: {
      name: '阿洛酮糖布丁乳酪多士', kcal: 285, protein: 14, sugar: 3,
      replacements: [['蜜糖', '清淨園低卡阿洛酮糖漿']]
    },
    ingredients: ['厚切方包', '雞蛋', '希臘乳酪', '蜜糖', '藍莓'],
    steps: '雞蛋＋希臘乳酪＋少許蜜糖拌勻倒入壓凹厚多士，放上藍莓墊紙盤 170°C 氣炸 9 分鐘。'
  },
  {
    id: 'f06', cat: 'food', name: '明太子玉子厚燒多士', tag: '均衡日常', mode: 'balanced',
    device: '175°C · 7分鐘', mins: 7, kcal: 315, protein: 15, carbs: 28, fat: 15, sugar: 2,
    ingredients: ['厚切方包', '雞蛋', '明太子醬', '紫菜碎'],
    steps: '厚方包塗明太子醬並打入雞蛋，墊紙盤 175°C 氣炸 7 分鐘，出爐撒紫菜碎。'
  },
  {
    id: 'f07', cat: 'food', name: '吞拿魚粟米芝士焗英式鬆餅', tag: '高蛋白', mode: 'protein',
    device: '180°C · 6分鐘', mins: 6, kcal: 290, protein: 21, carbs: 29, fat: 9, sugar: 2,
    ingredients: ['英式鬆餅', '水浸吞拿魚', '粒粒粟米', '雙色芝士碎'],
    steps: '英式鬆餅切半，鋪吞拿魚、粟米及芝士碎，墊紙盤 180°C 氣炸 6 分鐘至芝士微焦。'
  },
  {
    id: 'f08', cat: 'food', name: '氣炸黃金薯餅配雙太陽蛋', tag: '週末打卡', mode: 'indulge',
    device: '200°C · 10分鐘', mins: 10, kcal: 350, protein: 12, carbs: 32, fat: 19, sugar: 1,
    ingredients: ['急凍薯餅', '雞蛋'],
    steps: '急凍薯餅墊紙盤 200°C 先炸 6 分鐘，旁邊打蛋再一齊氣炸 4 分鐘。'
  },
  {
    id: 'f09', cat: 'food', name: '黑松露炒蛋牛角包', tag: '週末打卡', mode: 'indulge',
    device: '160°C · 5分鐘', mins: 5, kcal: 380, protein: 14, carbs: 29, fat: 23, sugar: 4,
    ingredients: ['急凍牛角包', '雞蛋', '黑松露醬'],
    steps: '牛角包墊紙盤 160°C 氣炸 5 分鐘；雞蛋加黑松露醬滑炒夾入即成。'
  },
  {
    id: 'f10', cat: 'food', name: '煙三文魚希臘乳酪酸種脆片', tag: '高蛋白', mode: 'protein',
    device: '180°C · 4分鐘', mins: 4, kcal: 265, protein: 22, carbs: 23, fat: 9, sugar: 2,
    ingredients: ['酸種麵包', '希臘乳酪', '煙三文魚', '新鮮檸檬'],
    steps: '酸種麵包氣炸 4 分鐘至脆口，抹上厚厚希臘乳酪代替忌廉芝士，鋪煙三文魚及檸檬皮屑。'
  },
  {
    id: 'f11', cat: 'food', name: '手抓餅芝士火腿蛋捲', tag: '5分鐘極速', mode: 'balanced',
    device: '180°C · 7分鐘', mins: 7, kcal: 375, protein: 15, carbs: 34, fat: 20, sugar: 2,
    ingredients: ['急凍手抓餅', '雞蛋', '芝士片', '火腿片'],
    steps: '手抓餅墊紙盤 180°C 炸 3 分鐘，打蛋加芝士火腿再炸 4 分鐘捲起。'
  },
  {
    id: 'f12', cat: 'food', name: '菠菜芝士煙肉無餅皮蛋批', tag: '高蛋白', mode: 'protein',
    device: '170°C · 9分鐘', mins: 9, kcal: 245, protein: 19, carbs: 5, fat: 16, sugar: 1,
    ingredients: ['雞蛋', '嫩菠菜', '雙色芝士碎', '煙肉碎'],
    steps: '蛋液拌入菠菜、煙肉碎與芝士碎倒入氣炸鍋紙盤，170°C 氣炸 9 分鐘成高蛋白蛋批。'
  },
  {
    id: 'f13', cat: 'food', name: '氣炸香蕉花生醬全麥多士', tag: '均衡日常', mode: 'balanced',
    device: '175°C · 5分鐘', mins: 5, kcal: 330, protein: 12, carbs: 39, fat: 14, sugar: 7,
    ingredients: ['全麥方包', '無糖花生醬', '香蕉'],
    steps: '全麥方包塗無糖花生醬鋪香蕉片，墊紙盤 175°C 氣炸 5 分鐘，焦香濃郁。'
  },
  {
    id: 'f14', cat: 'food', name: '慢煮雞胸牛油果芝士焗貝果', tag: '高蛋白', mode: 'protein',
    device: '180°C · 6分鐘', mins: 6, kcal: 330, protein: 25, carbs: 38, fat: 9, sugar: 2,
    ingredients: ['原味貝果', '即食慢煮雞胸肉', '牛油果', '雙色芝士碎'],
    steps: 'Bagel 切半塗牛油果蓉，鋪上撕成絲嘅即食慢煮雞胸肉與芝士碎，墊紙盤 180°C 氣炸 6 分鐘（高蛋白無海鮮）。'
  },
  {
    id: 'f15', cat: 'food', name: '法式火腿芝士三文治 (Croque Monsieur)', tag: '均衡日常', mode: 'balanced',
    device: '180°C · 6分鐘', mins: 6, kcal: 355, protein: 18, carbs: 28, fat: 18, sugar: 3,
    ingredients: ['厚切方包', '火腿片', '雙色芝士碎', '全脂鮮奶'],
    steps: '方包夾火腿芝士，面頭鋪芝士碎，墊紙盤 180°C 氣炸 6 分鐘至金黃拉絲。'
  },
  {
    id: 'f16', cat: 'food', name: '氣炸蒜蓉牛油法包配烚蛋', tag: '5分鐘極速', mode: 'balanced',
    device: '180°C · 4分鐘', mins: 4, kcal: 280, protein: 13, carbs: 31, fat: 11, sugar: 2,
    ingredients: ['法式長棍麵包', '蒜蓉牛油', '雞蛋'],
    steps: '法包切片抹薄蒜蓉牛油墊紙盤 180°C 氣炸 4 分鐘，配一隻高蛋白烚蛋。'
  },
  {
    id: 'f17', cat: 'food', name: '藍莓希臘乳酪燕麥杯配脆多士', tag: '高蛋白', mode: 'protein',
    device: '175°C · 5分鐘', mins: 5, kcal: 275, protein: 16, carbs: 34, fat: 8, sugar: 5,
    ingredients: ['酸種麵包', '希臘乳酪', '藍莓', '即食燕麥片'],
    steps: '酸種麵包墊紙盤 175°C 氣炸 5 分鐘至香脆，配藍莓希臘乳酪燕麥杯。'
  },
  {
    id: 'f18', cat: 'food', name: '照燒雞扒紫菜米漢堡', tag: '高蛋白', mode: 'protein',
    device: '185°C · 9分鐘', mins: 9, kcal: 370, protein: 25, carbs: 42, fat: 11, sugar: 4,
    ingredients: ['急凍照燒雞扒', '急凍米漢堡餅', '紫菜'],
    steps: '急凍米漢堡餅與雞扒同墊紙盤入氣炸鍋 185°C 氣炸 9 分鐘，夾紫菜享用。'
  },
  {
    id: 'f19', cat: 'food', name: '番茄水牛芝士羅勒酸種薄餅多士', tag: '均衡日常', mode: 'balanced',
    device: '180°C · 5分鐘', mins: 5, kcal: 285, protein: 14, carbs: 27, fat: 13, sugar: 3,
    ingredients: ['酸種麵包', '車厘茄', '雙色芝士碎'],
    steps: '酸種麵包鋪切片車厘茄與芝士碎，墊紙盤 180°C 氣炸 5 分鐘，清爽意式風味。'
  },
  {
    id: 'f20', cat: 'food', name: '脆皮朱古力香蕉口袋吐司', tag: '週末打卡', mode: 'indulge',
    device: '180°C · 6分鐘', mins: 6, kcal: 335, protein: 9, carbs: 48, fat: 12, sugar: 11,
    liteSwap: {
      name: '無糖可可香蕉全麥口袋多士', kcal: 265, protein: 10, sugar: 4,
      replacements: [['厚切方包', '全麥方包'], ['好時朱古力醬', '無糖可可粉']]
    },
    ingredients: ['厚切方包', '香蕉', '好時朱古力醬'],
    steps: '兩片方包夾香蕉片與朱古力醬壓實四邊，墊紙盤 180°C 氣炸 6 分鐘至外脆內軟。'
  },

  // --- 20 BOYFRIEND ICED CAFFEINATED DRINKS (10 Chocolate/Milky + 10 Sweet Sparkling, 0 Alcohol) ---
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
    steps: '杯底落好時朱古力醬，先接熱 Espresso 攪勻溶化 → 加滿大冰塊 → 用 LatteCrema Cool 打凍奶泡撒海鹽。'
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
    steps: '杯底朱古力醬用熱 Espresso 沖溶 → 加滿冰塊 → 用凍奶壺打 Oatly 燕麥奶泡 → 面頭刨黑朱古力碎。'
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
    steps: '高杯加滿大冰塊，杯內倒入 Appletiser 有氣蘋果汁至七分滿，直接用 Cold Brew 模式萃取咖啡落面形成漸層。'
  },
  {
    id: 'b04', cat: 'bf', name: '凍生椰朱古力拿鐵', tag: '朱古力奶香', mode: 'indulge',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsHotMelt: true,
    kcal: 210, protein: 3, carbs: 22, fat: 12, sugar: 15, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '厚椰乳', '大粒冰塊'],
    steps: '杯底落朱古力醬用熱 Espresso 攪勻溶化，加滿冰塊再倒入厚椰乳，香滑濃郁。'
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
    steps: '冰杯於杯內倒入白桃味氣泡水至七分滿，面頭直接萃取 1 份 Cold Brew 冷萃。'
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
    steps: '高杯加滿冰及青檸片，杯內倒入雪碧七分滿，面頭淋上 Cold Brew 冷萃。'
  },
  {
    id: 'b07', cat: 'bf', name: '黑朱古力碎凍奶泡卡布奇諾', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true,
    kcal: 135, protein: 8, carbs: 12, fat: 6, sugar: 9, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '全脂鮮奶', '排裝黑朱古力', '大粒冰塊'],
    steps: '冰杯萃取 Espresso，用凍奶壺打厚身全脂凍奶泡，面頭刨上 85% 黑朱古力碎。'
  },
  {
    id: 'b08', cat: 'bf', name: '西西里檸檬氣泡冷萃', tag: '甜氣泡', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 45, protein: 0, carbs: 11, fat: 0, sugar: 8, caffeine: 95,
    liteSwap: {
      name: '阿洛酮糖西西里氣泡冷萃', kcal: 12, protein: 0, sugar: 0
    },
    ingredients: ['illy 中焙咖啡豆', '無糖梳打水', '新鮮檸檬', '清淨園低卡阿洛酮糖漿', '大粒冰塊'],
    steps: '杯底攪勻檸檬汁與阿洛酮糖漿，加滿冰塊及梳打水，面頭萃取 Cold Brew。'
  },
  {
    id: 'b09', cat: 'bf', name: '凍焦糖餅乾碎朱古力拿鐵', tag: '朱古力奶香', mode: 'indulge',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 215, protein: 6, carbs: 28, fat: 8, sugar: 19, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '全脂鮮奶', '焦糖餅乾', '大粒冰塊'],
    steps: '熱 Espresso 沖溶朱古力醬後加冰，用凍奶壺打入凍奶泡再撒上壓碎焦糖餅乾。'
  },
  {
    id: 'b10', cat: 'bf', name: '荔枝梳打冷萃特調', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 80, protein: 0, carbs: 20, fat: 0, sugar: 18, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '荔枝味梳打水', '大粒冰塊'],
    steps: '冰杯於杯內倒荔枝味梳打水至七分滿，面頭淋上 1 份 Cold Brew 冷萃。'
  },
  {
    id: 'b11', cat: 'bf', name: '低卡可可阿洛酮糖凍摩卡', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 110, protein: 8, carbs: 10, fat: 4, sugar: 4, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '全脂鮮奶', '大粒冰塊'],
    steps: '無糖可可粉加阿洛酮糖漿於杯內用熱 Espresso 徹底沖溶，加滿冰再打入凍奶泡。'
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
    steps: '滿杯冰於杯內倒入可樂七分滿，面頭萃取 Cold Brew 冷萃，焦糖氣泡極夾。'
  },
  {
    id: 'b13', cat: 'bf', name: '凍榛果朱古力燕麥奶泡拿鐵', tag: '朱古力奶香', mode: 'balanced',
    device: 'Espresso + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 185, protein: 4, carbs: 24, fat: 8, sugar: 14, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', 'Oatly 咖啡師燕麥奶', '大粒冰塊'],
    steps: '杯底朱古力醬用熱 Espresso 沖溶，加冰用凍奶壺打入綿密燕麥凍奶泡。'
  },
  {
    id: 'b14', cat: 'bf', name: '西柚湯力冷萃 (Grapefruit Espresso Tonic)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 75, protein: 0, carbs: 18, fat: 0, sugar: 17, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '湯力水', '西柚', '大粒冰塊'],
    steps: '高杯加冰與西柚片，倒入湯力水七分滿，面頭緩緩萃取 Cold Brew。'
  },
  {
    id: 'b15', cat: 'bf', name: '凍雲呢拿朱古力奶蓋美式', tag: '朱古力奶香', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: false,
    kcal: 120, protein: 6, carbs: 13, fat: 5, sugar: 9, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '全脂鮮奶', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '大粒冰塊'],
    steps: '杯內先出 Cold Brew 加冰及阿洛酮糖漿拌勻，面頭打一層厚凍奶泡再撒無糖可可粉。'
  },
  {
    id: 'b16', cat: 'bf', name: '蜂蜜柚子氣泡冷萃', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 88, protein: 0, carbs: 22, fat: 0, sugar: 20, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '韓式柚子茶醬', '無糖梳打水', '大粒冰塊'],
    steps: '杯底放 1 湯匙柚子茶醬攪勻，加冰與梳打水，面頭萃取 Cold Brew。'
  },
  {
    id: 'b17', cat: 'bf', name: '生椰可可冰震濃縮 (Shaken Coco Mocha)', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsHotMelt: true,
    kcal: 155, protein: 3, carbs: 15, fat: 9, sugar: 7, caffeine: 85,
    ingredients: ['illy 中焙咖啡豆', '無糖可可粉', '清淨園低卡阿洛酮糖漿', '厚椰乳', '大粒冰塊'],
    steps: '熱 Espresso 於杯內沖溶無糖可可粉與阿洛酮糖漿，加滿冰及厚椰乳搖勻起泡。'
  },
  {
    id: 'b18', cat: 'bf', name: '甜橙氣泡美式 (Sparkling Bumble Coffee)', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 85, protein: 1, carbs: 20, fat: 0, sugar: 17, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '100% 鮮橙汁', '無糖梳打水', '大粒冰塊'],
    steps: '冰杯於杯內先倒橙汁與梳打水各半，面頭萃取 Cold Brew 形成黃黑分層。'
  },
  {
    id: 'b19', cat: 'bf', name: '雙份濃縮凍朱古力歐蕾', tag: '朱古力奶香', mode: 'protein',
    device: 'Espresso x2 + Cool 凍奶壺', usesMilkCarafe: true, needsHotMelt: true,
    kcal: 150, protein: 8, carbs: 15, fat: 6, sugar: 11, caffeine: 160,
    ingredients: ['illy 中焙咖啡豆', '好時朱古力醬', '全脂鮮奶', '大粒冰塊'],
    steps: '雙份濃郁熱 Espresso 沖溶杯底朱古力醬，加冰打入全脂凍奶泡，提神首選。'
  },
  {
    id: 'b20', cat: 'bf', name: '巨峰提子氣泡冷萃', tag: '甜氣泡', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false,
    kcal: 82, protein: 0, carbs: 20, fat: 0, sugar: 18, caffeine: 95,
    ingredients: ['illy 中焙咖啡豆', '提子味梳打水', '大粒冰塊'],
    steps: '滿杯冰於杯內倒入提子味氣泡水至七分滿，面頭淋上 Cold Brew 冷萃。'
  },

  // --- 20 GIRLFRIEND UNSWEETENED (走甜 0g) & LIGHTLY SWEETENED (微甜 <=5g) CAFFEINATED TEA-COFFEE ---
  {
    id: 'g01', cat: 'gf', name: '三層漸層走甜凍抹茶咖啡 (Dirty Matcha)', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 115, protein: 7, carbs: 10, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '全脂鮮奶', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯底用 30ml 溫水＋電動攪拌棒打勻無糖抹茶粉（0糖）→ 加冰打入奶泡 → 面頭淋 1 份 Espresso 成綠白啡三層。'
  },
  {
    id: 'g02', cat: 'gf', name: '微甜宇治抹茶燕麥濃縮拿鐵', tag: '微甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 145, protein: 4, carbs: 19, fat: 6, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'Oatly 咖啡師燕麥奶', '清淨園低卡阿洛酮糖漿', 'illy 中焙咖啡豆'],
    steps: '杯內抹茶粉加半茶匙阿洛酮糖漿用攪拌棒打勻，注入 Oatly 燕麥奶泡及 1 份 Espresso（凍熱皆宜）。'
  },
  {
    id: 'g03', cat: 'gf', name: '走甜濃抹雙份濃縮鮮奶咖啡', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 120, protein: 8, carbs: 10, fat: 5, sugar: 0, caffeine: 145, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    steps: '加重至 3g 無糖抹茶粉於杯內打勻，配全脂奶泡及 Espresso，茶香回甘極濃。'
  },
  {
    id: 'g04', cat: 'gf', name: '微甜白朱古力碎抹茶濃縮拿鐵', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true, needsHotMelt: true,
    kcal: 165, protein: 7, carbs: 16, fat: 8, sugar: 5, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '全脂鮮奶', '白朱古力醬', 'illy 中焙咖啡豆'],
    steps: '杯底抹茶液僅加 1 茶匙白朱古力醬用溫水／熱 Espresso 溶勻提香（微甜不膩），配奶泡。'
  },
  {
    id: 'g05', cat: 'gf', name: '走甜海鹽奶蓋抹茶冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 105, protein: 6, carbs: 8, fat: 5, sugar: 0, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'illy 中焙咖啡豆', '全脂鮮奶', '海鹽', '大粒冰塊'],
    steps: '杯內無糖抹茶液打勻加冰及 Cold Brew 攪勻，面頭打厚身凍奶泡並撒少許海鹽帶出抹茶甘甜。'
  },
  {
    id: 'g06', cat: 'gf', name: '走甜京都焙茶濃縮拿鐵 (Hojicha Espresso)', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 115, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    steps: '杯內無糖焙茶粉用攪拌棒打勻，配全脂奶泡與 Espresso，炭焙茶香與中焙咖啡豆絕配。'
  },
  {
    id: 'g07', cat: 'gf', name: '微甜蜂蜜生椰抹茶咖啡', tag: '微甜', mode: 'balanced',
    device: 'Espresso 熱萃', usesMilkCarafe: false, needsWhisk: true,
    kcal: 155, protein: 3, carbs: 15, fat: 9, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '厚椰乳', '蜜糖', 'illy 中焙咖啡豆'],
    steps: '杯內無糖抹茶粉加半茶匙蜜糖打勻，倒入厚椰乳與 Espresso，椰香自然清甜。'
  },
  {
    id: 'g08', cat: 'gf', name: '走甜抹茶氣泡冷萃 (Zero Matcha Fizz)', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true,
    kcal: 15, protein: 1, carbs: 2, fat: 0, sugar: 0, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯內無糖抹茶液打底加滿冰與梳打水，面頭萃取 Cold Brew，零糖零負擔。'
  },
  {
    id: 'g09', cat: 'gf', name: '微甜柚子抹茶氣泡冷萃', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true,
    kcal: 42, protein: 1, carbs: 9, fat: 0, sugar: 5, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '韓式柚子茶醬', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯底放少許柚子醬（約 5g 糖）與打勻無糖抹茶液攪勻，加冰、梳打水及 Cold Brew。'
  },
  {
    id: 'g10', cat: 'gf', name: '走甜玄米茶燕麥濃縮拿鐵', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 130, protein: 4, carbs: 15, fat: 6, sugar: 0, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖玄米茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    steps: '炒米香無糖玄米茶粉於杯內打勻，配 Oatly 燕麥奶泡與 1 份 Espresso。'
  },
  {
    id: 'g11', cat: 'gf', name: '走甜抹香鴛鴦（無糖抹茶＋厚奶冷萃）', tag: '走甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 110, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'illy 中焙咖啡豆', '全脂鮮奶', '大粒冰塊'],
    steps: '無糖抹茶濃縮液於杯內混合 Cold Brew，加冰打入全脂凍奶泡，茶啡比例平衡。'
  },
  {
    id: 'g12', cat: 'gf', name: '微甜低卡阿洛酮糖抹茶白奶蓋咖啡', tag: '微甜', mode: 'protein',
    device: 'Cold Brew + Cool 凍奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 115, protein: 7, carbs: 10, fat: 5, sugar: 3, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '清淨園低卡阿洛酮糖漿', '全脂鮮奶', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯內抹茶粉加 1 茶匙阿洛酮糖漿打勻，加冰與 Cold Brew，面頭蓋厚凍奶泡。'
  },
  {
    id: 'g13', cat: 'gf', name: '走甜伯爵茶濃縮拿鐵 (Earl Grey Dirty)', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 110, protein: 7, carbs: 9, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['無糖伯爵茶粉', '全脂鮮奶', 'illy 中焙咖啡豆'],
    steps: '佛手柑香氣無糖伯爵茶於杯內打底，注入全脂奶泡及 Espresso，花果茶香突出。'
  },
  {
    id: 'g14', cat: 'gf', name: '微甜黑朱古力碎抹茶摩卡 (少甜版)', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 150, protein: 7, carbs: 14, fat: 7, sugar: 4, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '排裝黑朱古力', '全脂鮮奶', 'illy 中焙咖啡豆'],
    steps: '杯內無糖抹茶液配 Espresso 與全脂奶泡，面頭刨少許 85% 黑朱古力碎增添可可微甘。'
  },
  {
    id: 'g15', cat: 'gf', name: '走甜豆乳抹茶濃縮拿鐵', tag: '走甜', mode: 'protein',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 105, protein: 8, carbs: 6, fat: 5, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖豆漿', 'illy 中焙咖啡豆'],
    steps: '無糖抹茶粉於杯內打勻配無糖豆漿與 Espresso，豆香與宇治抹茶極夾。'
  },
  {
    id: 'g16', cat: 'gf', name: '微甜蘋果清香抹茶冷萃', tag: '微甜', mode: 'balanced',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true,
    kcal: 48, protein: 1, carbs: 11, fat: 0, sugar: 5, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'Appletiser 有氣蘋果汁', '無糖梳打水', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯內僅用 40ml 有氣蘋果汁加無糖梳打水（控糖 ≤5g），面頭淋無糖抹茶液與 Cold Brew。'
  },
  {
    id: 'g17', cat: 'gf', name: '走甜雲呢拿籽抹茶燕麥拿鐵咖啡', tag: '走甜', mode: 'balanced',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 135, protein: 4, carbs: 16, fat: 6, sugar: 0, caffeine: 115, supportsTemp: true,
    ingredients: ['辻利即溶無糖宇治抹茶粉', 'Oatly 咖啡師燕麥奶', 'illy 中焙咖啡豆'],
    steps: '杯內打勻無糖抹茶配 Oatly 燕麥奶本身穀物微甜與 Espresso，完全無需加糖。'
  },
  {
    id: 'g18', cat: 'gf', name: '微甜焙茶黑糖一滴濃縮拿鐵', tag: '微甜', mode: 'indulge',
    device: 'Espresso + 凍/熱奶壺', usesMilkCarafe: true, needsWhisk: true,
    kcal: 135, protein: 7, carbs: 14, fat: 5, sugar: 4, caffeine: 105, supportsTemp: true,
    ingredients: ['無糖焙茶粉', '全脂鮮奶', 'illy 中焙咖啡豆', '蜜糖'],
    steps: '杯內打勻無糖焙茶粉配全脂奶泡及 Espresso，僅加半茶匙蜜糖點綴香氣。'
  },
  {
    id: 'g19', cat: 'gf', name: '走甜青檸抹茶湯力冷萃', tag: '走甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true,
    kcal: 20, protein: 1, carbs: 4, fat: 0, sugar: 0, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '無糖梳打水', '新鮮青檸', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯內青檸汁配無糖梳打水、打勻無糖抹茶液與 Cold Brew，清爽醒神。'
  },
  {
    id: 'g20', cat: 'gf', name: '微甜椰青水抹茶冷萃 (Zero-Fat Matcha Coco)', tag: '微甜', mode: 'protein',
    device: 'Cold Brew 冷萃模式', usesMilkCarafe: false, needsWhisk: true,
    kcal: 52, protein: 1, carbs: 12, fat: 0, sugar: 5, caffeine: 125, supportsTemp: false,
    ingredients: ['辻利即溶無糖宇治抹茶粉', '100% 純椰青水', 'illy 中焙咖啡豆', '大粒冰塊'],
    steps: '杯內純椰青水帶天然微甜（零脂肪），加入打勻無糖抹茶液與 Cold Brew 層次分明。'
  }
];

export function getEffectiveRecipe(recipe, liteSwap) {
  if (!liteSwap || !recipe.liteSwap) {
    return { ...recipe, isSwapped: false };
  }

  const swap = recipe.liteSwap;
  let nextIngredients = [...(recipe.ingredients || [])];

  if (Array.isArray(swap.replacements)) {
    swap.replacements.forEach(([fromIng, toIng]) => {
      const idx = nextIngredients.indexOf(fromIng);
      if (idx !== -1) {
        nextIngredients[idx] = toIng;
      } else if (!nextIngredients.includes(toIng)) {
        nextIngredients.push(toIng);
      }
    });
  }

  if (Array.isArray(swap.addIng)) {
    swap.addIng.forEach((ing) => {
      if (!nextIngredients.includes(ing)) {
        nextIngredients.push(ing);
      }
    });
  }

  if (swap.altIng && !Array.isArray(swap.replacements) && !Array.isArray(swap.addIng)) {
    if (!nextIngredients.includes(swap.altIng)) {
      nextIngredients.push(swap.altIng);
    }
  }

  const needsHotMelt = nextIngredients.some((ing) =>
    /朱古力醬|可可粉|白朱古力/i.test(ing)
  );

  return {
    ...recipe,
    name: swap.name ?? recipe.name,
    kcal: swap.kcal ?? recipe.kcal,
    protein: swap.protein ?? recipe.protein,
    sugar: swap.sugar ?? recipe.sugar,
    ingredients: nextIngredients,
    needsHotMelt,
    isSwapped: true
  };
}
