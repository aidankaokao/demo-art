# Atelier — Visual Studio

## 專案簡介
視覺藝術實驗室，收錄各種美麗的網頁視覺頁面。
技術棧：React + TypeScript + Vite，使用 react-router-dom 管理路由。

## 專案結構

```
ai-slides/
├── atelier/              ← 主要 React 專案
│   ├── src/
│   │   ├── pages/        ← 所有視覺頁面放這裡
│   │   │   ├── Home.tsx  ← 導覽首頁（卡片式導覽）
│   │   │   └── Artist.tsx← CSS 藝術展覽（4 幅 CSS 繪畫 + 旁側詩文動畫）
│   │   ├── App.tsx       ← React Router 路由設定
│   │   ├── main.tsx
│   │   └── index.css     ← 全域 reset only
│   ├── Dockerfile        ← 兩階段：node build → nginx serve
│   ├── nginx.conf        ← SPA fallback + 靜態資源快取設定
│   ├── docker-compose.yaml
│   └── .env              ← PORT=18001（容器對外端口）
└── CLAUDE.md
```

## 新增視覺頁面的步驟
1. 在 `atelier/src/pages/` 建立新的 `.tsx` 頁面元件
2. 在 `atelier/src/App.tsx` 新增對應 `<Route>`
3. 在 `atelier/src/pages/Home.tsx` 的 `GALLERY_ITEMS` 陣列新增一筆卡片資料

## 開發規範

### 樣式
- 所有頁面樣式使用 **inline style 物件** 或 `<style>` 標籤注入 CSS 字串
- 不建立獨立 `.css` 檔案（保持單一 `.tsx` 自包含）
- CSS 藝術頁面所有動畫透過 `@keyframes` 注入至 `document.head`

### 字型
- 標題：`Playfair Display`（Google Fonts）
- 內文/標籤：`Cormorant Garamond` 或 `DM Mono`
- 中文：`Noto Sans TC`

### 色彩系統（Home 頁面）
- 金色主調：`#c8a96e`（深色模式）/ `#8a5e20`（亮色模式）
- 使用 CSS 變數 `--gold`、`--gold-dim`、`--surface`、`--border`、`--text`、`--muted`

## 部署
- 使用者自行執行 `docker build -t atelier:latest .`
- 啟動：`docker compose up -d`
- 容器內 nginx 監聽 port 80，對外映射至 `.env` 的 `PORT`

## 注意事項
- **不要幫使用者執行 `npm run dev`**，由使用者自行啟動開發伺服器
- **不要幫使用者執行 docker build / docker compose**，部署由使用者自行操作
- 新增頁面時，樣式請保持與博物館/藝術展覽的整體氛圍一致
