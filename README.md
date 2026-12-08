# Home Café Planner ☕（無蝦・無蕃茄安心版）

香港情侶專用 **每週健康早餐與咖啡特調規劃 PWA** — 結合 **De'Longhi Magnifica Duo 全自動咖啡機** 同 **小米氣炸鍋**，平日 10 分鐘同步出餐，並提供雙人獨立營養追蹤、HKTVmall／本地超市分流採購清單，以及免註冊一撳 WhatsApp / QR Code 雙人同步。

---

## 資料夾結構（純靜態零編譯）

```text
home-cafe-planner/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── assets/
│   └── icons/
│       ├── apple-touch-icon.png  # 180×180 不透明 PNG（iOS 主畫面圖示）
│       ├── icon-192.png
│       ├── icon-512.png
│       ├── favicon-32.png
│       └── icon.svg
├── css/
│   ├── tokens.css                # Material 3 Expressive 暖調設計變數
│   ├── base.css                  # 版面骨架、Safe Area、浮動導航列與迷你計時器
│   ├── components.css            # 控制器、膠囊開關、底部彈窗、圓環計時器與逐步教學卡
│   └── views.css                 # 四大分頁格線與卡片樣式
└── js/
    ├── app.js                    # 啟動入口、Service Worker 註冊與事件委派
    ├── constants.js              # 香港食材分流資料、防敏（無蝦）／無蕃茄／無酒精正則規則
    ├── recipes.js                # 150 款內置食譜庫組裝、輕盈低糖替換與逐步教學正規化
    ├── recipes/
    │   ├── food.js               # 50 款小米氣炸鍋早餐（附精準份量＋逐步教學＋貼士）
    │   ├── bf.js                 # 50 款男朋友全凍飲特調（附精準份量＋逐步教學＋貼士）
    │   └── gf.js                 # 50 款女朋友走甜／微甜茶咖（附精準份量＋逐步教學＋貼士）
    ├── state.js                  # LocalStorage 狀態管理（支援 v3 自動遷移）
    ├── planner.js                # 智能減廢排程演算法（共用新鮮食材優先）
    ├── shopping.js               # 批次一／批次二自動分流採購清單
    ├── qrcode.js                 # 零外部依賴離線 QR Code 編碼器
    ├── sync.js                   # 免後端雙人同步（Deflate URL Hash + WhatsApp）
    ├── timer.js                  # 防背景失準倒數計時器 + Wake Lock + 提示音
    └── ui/
        ├── utils.js              # 安全轉義、Toast 與彈窗管理
        ├── plannerView.js        # 每週餐單介面
        ├── shoppingView.js       # 採購清單介面
        ├── healthView.js         # 雙人健康儀表板
        ├── libraryView.js        # 150 款食譜庫搜尋與篩選
        └── modals.js             # 10 分鐘同步、逐步教學詳情、新增／編輯食譜及雙人同步彈窗
```

---

## 免費無浮水印部署方法

所有資源均使用相對路徑（`./`），無需 `npm install` 或建置步驟，直接免費部署即可：

### 方法一：GitHub Pages（推薦・永久免費無浮水印）
1. 在 GitHub 建立一個 Public Repository（例如 `home-cafe-planner`），將資料夾內所有檔案推上去。
2. 到 Repo 的 **Settings → Pages**，Source 選擇 **Deploy from a branch** → 揀 `main` / `/ (root)` 儲存。
3. 稍等 1 分鐘即可用 `https://<你的用戶名>.github.io/home-cafe-planner/` 開啟使用。

### 方法二：Vercel（拖曳或連 GitHub 即部署）
1. 登入 [Vercel](https://vercel.com)，點選 **Add New → Project**，匯入上述 GitHub Repo（Framework Preset 揀 **Other**，Output Directory 留空）。
2. 按 **Deploy** 即取得永久免費 HTTPS 網址，無任何平台浮水印。

---

## iPhone / iPad「加入主畫面」全螢幕 PWA
1. 用 **Safari** 開啟已部署嘅 HTTPS 網址。
2. 點選底部（或右上角）**「分享」**圖示 → 選擇**「加入主畫面」**。
3. 主畫面即會出現專屬 180×180 漸層抹茶拿鐵圖示，點開即為全螢幕獨立 App，並支援離線快取。

---

## 雙人手機同步用法
1. 點擊右上角 **「💑 同步 / 安裝」**。
2. 按 **「💬 WhatsApp 傳俾對方」**（或讓對方直接掃描離線 **QR Code**）。
3. 對方在手機點擊連結開啟後，確認彈窗按 **「✅ 立即套用並同步」**，即可完整接收你的本週餐單、採購勾選、屋企常備庫存、收藏、健康目標及自訂食譜。
