import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────────────
   Type definitions
───────────────────────────────────────────── */
interface GalleryItem {
  en: string;
  name: string;
  description: string;
  page?: string;
  disabled?: boolean;
}

/* ─────────────────────────────────────────────
   Gallery registry — add new pages here
───────────────────────────────────────────── */
const GALLERY_ITEMS: GalleryItem[] = [
  {
    en: "Artist",
    name: "藝術家",
    description: "博物館級 CSS 繪畫展覽。四幅靈感來自梵谷、蒙德里安、透納與林布蘭的純 CSS 藝術作品，自動輪播呈現。",
    page: "artist",
  },
  {
    en: "Coming Soon",
    name: "下一件作品",
    description: "新的視覺體驗正在創作中，敬請期待。",
    disabled: true,
  },
];

/* ─────────────────────────────────────────────
   SVG Icons
───────────────────────────────────────────── */
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="5" /><line x1="12" y1="19" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" /><line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="5" y2="12" /><line x1="19" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" /><line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Injected CSS (no external file needed)
───────────────────────────────────────────── */
const HOME_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@300;400&family=Noto+Sans+TC:wght@300;400;600&display=swap');

  .atelier-root {
    --bg:              #06080f;
    --surface:         rgba(255,255,255,0.06);
    --border:          rgba(255,255,255,0.10);
    --text:            #e2ddd4;
    --muted:           #5a5650;
    --gold:            #c8a96e;
    --gold-dim:        #7a6438;
    --gold-glow:       rgba(200,169,110,0.15);
    --disabled-bg:     rgba(255,255,255,0.02);
    --disabled-text:   rgba(255,255,255,0.12);
    --disabled-border: rgba(255,255,255,0.05);
    position: relative;
    min-height: 100vh;
    background:
      radial-gradient(ellipse 65% 55% at 20% 5%,  rgba(50,28,8,0.45)  0%, transparent 60%),
      radial-gradient(ellipse 55% 50% at 80% 90%,  rgba(28,18,5,0.40)  0%, transparent 55%),
      radial-gradient(ellipse 80% 40% at 50% 50%,  rgba(15,10,4,0.20)  0%, transparent 70%),
      linear-gradient(160deg, #0d0a06 0%, #06080f 50%, #080a0e 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 88px 24px 120px;
    font-family: 'Noto Sans TC', sans-serif;
    color: var(--text);
    transition: background 0.4s ease, color 0.4s ease;
    overflow-x: hidden;
  }

  /* Light mode */
  .atelier-root.light {
    --bg:              #f2ede4;
    --surface:         rgba(255,255,255,0.75);
    --border:          rgba(160,130,80,0.22);
    --text:            #1a1208;
    --muted:           #7a6848;
    --gold:            #8a5e20;
    --gold-dim:        #b08040;
    --gold-glow:       rgba(138,94,32,0.12);
    --disabled-bg:     rgba(0,0,0,0.03);
    --disabled-text:   rgba(0,0,0,0.18);
    --disabled-border: rgba(0,0,0,0.06);
    background:
      radial-gradient(ellipse 65% 55% at 20% 5%,  rgba(220,190,130,0.30) 0%, transparent 60%),
      radial-gradient(ellipse 55% 50% at 80% 90%,  rgba(200,170,110,0.22) 0%, transparent 55%),
      linear-gradient(160deg, #f5efe3 0%, #ede6d8 50%, #f0eadf 100%);
  }

  /* Grain texture */
  .atelier-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='260' height='260' filter='url(%23n)' opacity='0.038'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.6;
  }

  /* Top controls */
  .atelier-top {
    position: fixed;
    top: 20px; right: 24px;
    z-index: 200;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
  }

  .atelier-theme-btn {
    width: 40px; height: 40px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--gold);
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.3s, border-color 0.3s, transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .atelier-theme-btn:hover {
    border-color: var(--gold-dim);
    transform: scale(1.1) rotate(18deg);
    box-shadow: 0 0 14px var(--gold-glow);
  }
  .atelier-theme-btn svg { width: 17px; height: 17px; }

  /* Header */
  .atelier-header {
    text-align: center;
    margin-bottom: 72px;
    position: relative;
    z-index: 1;
    animation: fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both;
  }

  .atelier-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    font-weight: 300;
    letter-spacing: 0.38em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 18px;
    opacity: 0.85;
  }

  .atelier-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.2rem, 5.5vw, 3.8rem);
    font-weight: 400;
    font-style: italic;
    line-height: 1.18;
    letter-spacing: 0.02em;
    color: var(--text);
  }

  .atelier-title em {
    font-style: normal;
    color: var(--gold);
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  .atelier-divider {
    width: 48px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold-dim), transparent);
    margin: 26px auto 22px;
  }

  .atelier-subtitle {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    font-weight: 300;
    color: var(--muted);
    letter-spacing: 0.16em;
  }

  /* Card grid */
  .atelier-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 290px));
    justify-content: center;
    gap: 22px;
    width: 100%;
    max-width: 1100px;
    position: relative;
    z-index: 1;
  }

  /* Card base */
  .atelier-card {
    position: relative;
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 36px 30px 28px;
    text-decoration: none;
    color: var(--text);
    overflow: hidden;
    cursor: pointer;
    text-align: left;
    font-family: 'Noto Sans TC', sans-serif;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition:
      background 0.3s,
      border-color 0.35s,
      transform 0.35s cubic-bezier(0.16,1,0.3,1),
      box-shadow 0.35s;
    animation: fadeUp 0.85s cubic-bezier(0.16,1,0.3,1) both;
  }
  .atelier-card:nth-child(1) { animation-delay: 0.10s; }
  .atelier-card:nth-child(2) { animation-delay: 0.22s; }
  .atelier-card:nth-child(3) { animation-delay: 0.34s; }
  .atelier-card:nth-child(4) { animation-delay: 0.46s; }

  /* Gold shimmer on hover */
  .atelier-card::before {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg,
      transparent 0%,
      var(--gold-glow) 45%,
      rgba(200,169,110,0.10) 55%,
      transparent 100%
    );
    opacity: 0;
    transition: opacity 0.4s;
  }

  /* Top gold line sweep */
  .atelier-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 100%; height: 1.5px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    border-radius: 14px 14px 0 0;
    transition: right 0.55s cubic-bezier(0.16,1,0.3,1);
  }

  .atelier-card--active:hover {
    border-color: var(--gold-dim);
    transform: translateY(-4px);
    box-shadow: 0 18px 50px rgba(0,0,0,0.35), 0 0 0 1px rgba(200,169,110,0.08);
  }
  .atelier-card--active:hover::before { opacity: 1; }
  .atelier-card--active:hover::after  { right: 0; }

  /* Disabled card */
  .atelier-card--disabled {
    background: var(--disabled-bg);
    border-color: var(--disabled-border);
    cursor: not-allowed;
    color: var(--disabled-text);
  }
  .atelier-card--disabled::after { display: none; }

  /* Card interior */
  .card-en {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    font-weight: 300;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold-dim);
    margin-bottom: 18px;
    display: block;
    transition: color 0.3s;
  }
  .atelier-card--disabled .card-en { color: var(--disabled-border); }

  .card-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.85rem;
    font-weight: 400;
    font-style: italic;
    letter-spacing: 0.01em;
    line-height: 1.2;
    margin-bottom: 12px;
    transition: color 0.3s;
  }
  .atelier-card--active:hover .card-name { color: var(--gold); }

  .card-desc {
    font-size: 13px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.75;
    letter-spacing: 0.04em;
    flex: 1;
    transition: color 0.3s;
  }
  .atelier-card--disabled .card-desc { color: var(--disabled-text); }

  .card-footer {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 28px;
  }

  .card-arrow {
    font-size: 15px;
    color: var(--gold-dim);
    transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), color 0.3s;
    display: inline-block;
  }
  .atelier-card--active:hover .card-arrow { transform: translateX(5px); color: var(--gold); }

  .card-label {
    font-family: 'DM Mono', monospace;
    font-size: 10.5px;
    font-weight: 400;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold-dim);
    transition: color 0.3s;
  }
  .atelier-card--active:hover .card-label { color: var(--gold); }

  .card-badge {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 300;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: var(--disabled-border);
    padding: 4px 9px;
    border: 1px solid var(--disabled-border);
    border-radius: 4px;
  }

  /* Number accent top-right */
  .card-num {
    position: absolute;
    top: 22px; right: 26px;
    font-family: 'Playfair Display', serif;
    font-size: 3.2rem;
    font-weight: 700;
    font-style: italic;
    color: rgba(200,169,110,0.07);
    line-height: 1;
    user-select: none;
    pointer-events: none;
    transition: color 0.3s;
  }
  .atelier-card--active:hover .card-num { color: rgba(200,169,110,0.13); }
  .atelier-root.light .card-num { color: rgba(138,94,32,0.06); }
  .atelier-root.light .atelier-card--active:hover .card-num { color: rgba(138,94,32,0.11); }

  /* Footer */
  .atelier-footer {
    margin-top: 80px;
    font-family: 'DM Mono', monospace;
    font-size: 10.5px;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--muted);
    opacity: 0.45;
    position: relative;
    z-index: 1;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(26px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */
export default function Home() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(true);

  return (
    <>
      <style>{HOME_CSS}</style>
      <div className={`atelier-root${isDark ? "" : " light"}`}>

        {/* Theme toggle */}
        <div className="atelier-top">
          <button
            className="atelier-theme-btn"
            onClick={() => setIsDark(!isDark)}
            aria-label={isDark ? "切換為亮色模式" : "切換為深色模式"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        {/* Header */}
        <header className="atelier-header">
          <p className="atelier-eyebrow">Atelier &nbsp;·&nbsp; Visual Studio</p>
          <h1 className="atelier-title">
            美麗的 <em>視覺實驗室</em>
          </h1>
          <div className="atelier-divider" />
          <p className="atelier-subtitle">選取一件作品以進入</p>
        </header>

        {/* Gallery grid */}
        <nav className="atelier-grid">
          {GALLERY_ITEMS.map((item, i) =>
            item.disabled ? (
              <div
                key={item.en}
                className="atelier-card atelier-card--disabled"
                aria-disabled="true"
              >
                <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="card-en">{item.en}</span>
                <div className="card-name">{item.name}</div>
                <p className="card-desc">{item.description}</p>
                <div className="card-footer">
                  <span className="card-badge">Coming Soon</span>
                </div>
              </div>
            ) : (
              <button
                key={item.en}
                className="atelier-card atelier-card--active"
                onClick={() => navigate(`/${item.page!}`)}
              >
                <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="card-en">{item.en}</span>
                <div className="card-name">{item.name}</div>
                <p className="card-desc">{item.description}</p>
                <div className="card-footer">
                  <span className="card-arrow">→</span>
                  <span className="card-label">進入展覽</span>
                </div>
              </button>
            )
          )}
        </nav>

        {/* Footer */}
        <footer className="atelier-footer">
          Atelier &nbsp;·&nbsp; CSS Art Collection
        </footer>
      </div>
    </>
  );
}
