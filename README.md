# iSpace+ 智慧空間管理平台 - Demo 專案

> 晁碁科技 × 神通資訊 / Vite + React + TypeScript / Tailwind CSS

這是 **iSpace+ 會議室預訂模組**的高保真 Demo 專案，包含 10 個完整畫面。

---

## 🛠️ 技術棧

| 類別 | 技術 |
|------|------|
| 建構工具 | Vite 5 |
| 框架 | React 18 |
| 語言 | TypeScript 5 |
| 樣式 | Tailwind CSS 3 |
| 路由 | React Router 6 |
| 狀態管理 | React Context |

---

## ✅ 環境需求

- **Node.js 18+**（建議使用 18 或 20 LTS）
- **npm 9+** 或 yarn / pnpm

確認版本：

```bash
node --version   # v18.0.0 以上
npm --version    # v9.0.0 以上
```

如果還沒裝 Node.js，建議用 [nvm](https://github.com/nvm-sh/nvm) 安裝管理：

```bash
# macOS / Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 20
nvm use 20
```

Windows 使用 [nvm-windows](https://github.com/coreybutler/nvm-windows)。

---

## 🚀 快速開始

### 1. 安裝依賴

```bash
cd ispace-plus-demo
npm install
```

第一次安裝需要 1-3 分鐘，下載大約 200MB 套件。

### 2. 啟動開發伺服器

```bash
npm run dev
```

成功後會看到：

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

瀏覽器會自動打開 `http://localhost:5173/`

**直接點「登入」即可進入系統**（已預填測試帳號）。

### 3. 開發模式特性

- ⚡ **Hot Module Reload**：改 code 立即看到結果，不用 reload
- 🐛 **TypeScript 即時型別檢查**
- 🎨 **Tailwind JIT 編譯**：用什麼 class 才編譯什麼

---

## 📦 建置正式版

```bash
npm run build
```

輸出在 `dist/` 資料夾，可上傳到任何靜態網站主機（Vercel、Netlify、Cloudflare Pages...）。

預覽建置結果：

```bash
npm run preview
```

---

## 📁 專案結構

```
ispace-plus-demo/
├── package.json
├── vite.config.ts            # Vite 設定（含 @/ 路徑別名）
├── tsconfig.json             # TypeScript 設定
├── tailwind.config.js        # Tailwind 設定（含 Coral Energy 配色）
├── postcss.config.js
├── index.html                # 入口 HTML
├── README.md
└── src/
    ├── main.tsx              # React 進入點
    ├── App.tsx               # 路由與全域 layout
    ├── index.css             # Tailwind 引入
    ├── types.ts              # TypeScript 型別定義
    ├── data/
    │   └── fakeData.ts       # 假資料（會議室、預訂、團隊）
    ├── context/
    │   └── AppContext.tsx    # 全域狀態管理
    ├── components/
    │   ├── Sidebar.tsx       # 側邊導航
    │   ├── TopBar.tsx        # 頂部工具列
    │   └── Toast.tsx         # 通知元件
    └── pages/                # 10 個畫面
        ├── LoginPage.tsx
        ├── DashboardPage.tsx
        ├── RoomsPage.tsx
        ├── RoomDetailPage.tsx
        ├── BookingFormPage.tsx
        ├── BookingSuccessPage.tsx
        ├── MyBookingsPage.tsx
        ├── BookingEditPage.tsx
        ├── AdminReportsPage.tsx
        └── AdminRoomsPage.tsx
```

---

## 🗺️ 路由總覽

| 路徑 | 畫面 | 說明 |
|------|------|------|
| `/login` | 登入頁 | 進入點 |
| `/dashboard` | 首頁儀表板 | 今日重點 + KPI |
| `/rooms` | 會議室列表 | 篩選 + 預訂 |
| `/rooms/:id` | 會議室詳細 | 時間軸視圖 |
| `/booking/new` | 預訂表單 | 新增會議 |
| `/booking/success` | 預訂成功 | 確認頁 |
| `/my-bookings` | 我的會議 | 管理列表 |
| `/bookings/:id/edit` | 編輯會議 | 修改/取消 |
| `/admin/reports` | 使用率報表 | 管理員專用 |
| `/admin/rooms` | 會議室設定 | 管理員專用 |

---

## 🎨 設計系統

### Coral Energy 配色

| 名稱 | Tailwind class | Hex |
|------|---------------|-----|
| 主色（強調） | `bg-coral` | `#F96167` |
| 主色（深） | `bg-coral-dark` | `#C73E44` |
| 輔色 | `bg-gold` | `#F9E795` |
| 副色（信任） | `bg-navy` | `#2F3C7E` |
| 副色（深） | `bg-navy-dark` | `#1A2452` |

### 字體

優先順序：`Microsoft JhengHei` → `PingFang TC` → `Inter` → system-ui

---

## 🔧 常見問題

### Q: `npm install` 卡住？

確認網路狀態，或試 `npm install --registry https://registry.npmjs.org/`

### Q: 啟動後畫面白白的？

打開 Chrome DevTools (F12) → Console，看有沒有錯誤訊息。

### Q: 改了 code 沒反應？

- 確認 dev server 還在跑（terminal 沒被關掉）
- 試 `Ctrl+R` 強制 reload 瀏覽器
- 重啟 dev server：`Ctrl+C` 然後 `npm run dev`

### Q: 想要 TypeScript 嚴格檢查？

`npm run build` 會跑完整 TypeScript 編譯，會顯示所有型別錯誤。

---

## 📝 接下來可以做什麼

這是 **Phase 0 Demo 階段**的成果。未來要進入 **Phase 1 MVP**，需要加：

- [ ] 接後端 API（取代假資料）
- [ ] 真實使用者認證（OAuth / SSO）
- [ ] WebSocket 即時通知
- [ ] 行動 APP 響應式
- [ ] shadcn/ui 元件庫整合（替換現有粗糙元件）
- [ ] 單元測試 + E2E 測試

---

## 📧 聯絡

- 產品經理：Ingrid（ingrid@bizlution.com）
- 文件版本：v1.0
- 最後更新：2026/05/28
