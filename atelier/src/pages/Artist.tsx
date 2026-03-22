import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/* ═══════════════════════════════════════════════════════
   GLOBAL STYLES & ANIMATIONS
═══════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; background: #0a0703; }

  @keyframes twinkle {
    0%, 100% { opacity: 1;   transform: scale(1); }
    50%       { opacity: 0.1; transform: scale(0.4); }
  }
  @keyframes swirlCW  { to { transform: rotate( 360deg); } }
  @keyframes swirlCCW { to { transform: rotate(-360deg); } }
  @keyframes moonGlow {
    0%, 100% { filter: drop-shadow(0 0 10px rgba(255,245,200,0.45)); }
    50%       { filter: drop-shadow(0 0 26px rgba(255,245,200,0.90)); }
  }
  @keyframes sunPulse {
    0%, 100% { box-shadow: 0 0 40px 20px rgba(255,160,0,0.50), 0 0 100px 55px rgba(255,90,0,0.22); }
    50%       { box-shadow: 0 0 65px 38px rgba(255,210,50,0.72), 0 0 140px 85px rgba(255,130,0,0.38); }
  }
  @keyframes waterFlow {
    0%   { background-position:  0% 50%; }
    100% { background-position: 200% 50%; }
  }
  @keyframes frameGlow {
    0%, 100% { box-shadow: 0 28px 90px rgba(0,0,0,0.85), 0 0 0 1px rgba(212,175,55,0.28), inset 0 0 40px rgba(212,175,55,0.05); }
    50%       { box-shadow: 0 28px 90px rgba(0,0,0,0.90), 0 0 0 1px rgba(212,175,55,0.55), inset 0 0 60px rgba(212,175,55,0.09); }
  }
  @keyframes spotlightPulse {
    0%, 100% { opacity: 0.75; }
    50%       { opacity: 1.00; }
  }
  @keyframes reveriePulse {
    0%, 100% { transform: scale(1);    opacity: 0.82; }
    50%       { transform: scale(1.03); opacity: 1.00; }
  }
  @keyframes paintFlicker {
    0%, 100% { opacity: 0.88; }
    50%       { opacity: 1.00; }
  }
  @keyframes ropeSway {
    0%, 100% { transform: rotate(-0.6deg); }
    50%       { transform: rotate( 0.6deg); }
  }
  @keyframes fade-artwork {
    0%   { opacity: 0; transform: scale(1.012); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes drawLine {
    from { transform: scaleY(0); }
    to   { transform: scaleY(1); }
  }
  @keyframes textReveal {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (max-width: 800px) {
    .atelier-row { flex-direction: column !important; align-items: center !important; }
    .atelier-text-panel { width: 100% !important; max-width: 560px; padding-top: 20px !important; }
  }
`;

/* ═══════════════════════════════════════════════════════
   ARTWORK 1 — NOCTURNE  (after Van Gogh)
═══════════════════════════════════════════════════════ */
const STARS: [number, number, number, number][] = [
  [8,6,2,0],[15,9,1.5,0.3],[22,4,2.5,0.7],[31,7,1.5,1.1],[38,3,2,0.5],
  [45,8,3,1.5],[52,5,1.5,0.2],[58,11,2,0.8],[65,4,1.5,1.3],[72,7,2.5,0.4],
  [79,3,2,0.9],[85,9,1.5,1.6],[91,5,3,0.1],[18,15,2,0.6],[28,13,1.5,1.0],
  [42,17,2,0.3],[55,12,2.5,1.4],[68,16,1.5,0.7],[82,14,2,1.8],[12,22,1.5,0.4],
  [25,20,2,0.9],[38,25,1.5,0.2],[48,21,2.5,1.1],[62,24,2,0.6],[75,19,1.5,1.3],
  [88,23,2.5,0.8],[5,30,2,1.5],[20,32,1.5,0.3],[35,28,2,0.7],[50,31,1.5,1.0],
  [65,30,3,0.4],[78,27,1.5,1.7],[92,33,2,0.1],[10,40,1.5,0.6],[27,38,2,1.2],
  [43,42,2.5,0.9],[58,37,1.5,0.3],[73,41,2,1.5],[87,39,1.5,0.8],[16,48,2,0.2],
  [32,46,3,1.1],[48,50,1.5,0.7],[63,47,2,1.4],[78,51,1.5,0.5],[93,45,2.5,1.8],
  [6,55,1.5,0.9],[22,57,2,0.3],[38,54,2.5,1.6],[55,58,1.5,0.4],[71,55,2,1.0],
];

const SWIRLS: [number, number, number, number, string, number][] = [
  [15, 10, 200,  90, 'rgba(100,140,240,0.22)', 22],
  [25, 18, 260, 110, 'rgba( 80,200,220,0.16)', 18],
  [30,  8, 180,  75, 'rgba(140,160,255,0.18)', 26],
  [40, 22, 320, 130, 'rgba( 60,180,210,0.14)', 14],
  [20, 30, 240, 100, 'rgba(100,120,230,0.20)', 20],
  [50, 12, 290, 115, 'rgba( 90,200,230,0.15)', 16],
  [10, 25, 210,  85, 'rgba(120,140,250,0.17)', 24],
  [60,  5, 350, 145, 'rgba( 70,160,220,0.12)', 12],
];

const Nocturne: React.FC = () => (
  <div style={{
    position: 'relative', width: '100%', height: '100%', overflow: 'hidden',
    background: 'linear-gradient(175deg, #06031a 0%, #0c1645 25%, #17286a 50%, #0b3068 70%, #040e2e 100%)',
  }}>
    {/* Swirling arcs */}
    {SWIRLS.map(([left, top, w, h, color, dur], i) => (
      <div key={i} style={{
        position: 'absolute',
        left: `${left}%`, top: `${top}%`,
        width: w, height: h,
        border: `2.5px solid ${color}`,
        borderRadius: '50%',
        transform: `rotate(${i * 28}deg)`,
        animation: `${i % 2 ? 'swirlCW' : 'swirlCCW'} ${dur}s linear infinite`,
        pointerEvents: 'none',
      }} />
    ))}
    {/* Second swirl layer */}
    {SWIRLS.map(([left, top, w, h, , dur], i) => (
      <div key={`b${i}`} style={{
        position: 'absolute',
        left: `${left + 18}%`, top: `${top + 8}%`,
        width: w * 0.7, height: h * 0.7,
        border: `1.5px solid rgba(180,200,255,${0.07 + i * 0.01})`,
        borderRadius: '50%',
        transform: `rotate(${-i * 22 + 60}deg)`,
        animation: `${i % 2 ? 'swirlCCW' : 'swirlCW'} ${dur + 8}s linear infinite`,
        pointerEvents: 'none',
      }} />
    ))}

    {/* Stars */}
    {STARS.map(([x, y, s, d], i) => (
      <div key={i} style={{
        position: 'absolute',
        left: `${x}%`, top: `${y}%`,
        width: s, height: s,
        borderRadius: '50%',
        background: i % 5 === 0 ? '#ffe4a0' : i % 3 === 0 ? '#c8d8ff' : '#ffffff',
        boxShadow: `0 0 ${s * 2}px ${s}px rgba(255,255,255,0.28)`,
        animation: `twinkle ${1 + d}s ease-in-out infinite`,
        animationDelay: `${d}s`,
      }} />
    ))}

    {/* Crescent moon */}
    <div style={{ position: 'absolute', top: '7%', right: '14%', animation: 'moonGlow 3s ease-in-out infinite' }}>
      <div style={{
        width: 52, height: 52, borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 38%, #fff9e8, #ffd966)',
        boxShadow: '0 0 18px 7px rgba(255,235,140,0.28)',
      }} />
      <div style={{
        position: 'absolute', top: -5, right: -9, width: 48, height: 48,
        borderRadius: '50%',
        background: 'radial-gradient(circle, #0e1a4a 40%, #0a1035 100%)',
      }} />
    </div>

    {/* Nebula glows */}
    {[
      { l: '18%', t: '14%', w: 220, h: 100, c: 'rgba(70,95,210,0.07)'  },
      { l: '48%', t:  '9%', w: 290, h: 115, c: 'rgba(50,145,200,0.06)' },
      { l: '68%', t: '18%', w: 190, h:  90, c: 'rgba(90,70,210,0.07)'  },
    ].map((b, i) => (
      <div key={i} style={{
        position: 'absolute', left: b.l, top: b.t, width: b.w, height: b.h,
        background: b.c, borderRadius: '50%', filter: 'blur(32px)', pointerEvents: 'none',
      }} />
    ))}

    {/* Rolling hills */}
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', background: '#020810' }}>
      {[
        { left: '-6%', w: '46%', h: '90%', bg: '#040c18', r: '50% 60% 0 0' },
        { left:  '28%', w: '40%', h: '72%', bg: '#030a12', r: '55% 45% 0 0' },
        { left:  '62%', w: '44%', h: '85%', bg: '#050e1c', r: '60% 50% 0 0' },
      ].map((hill, i) => (
        <div key={i} style={{
          position: 'absolute', bottom: 0, left: hill.left, width: hill.w, height: hill.h,
          background: hill.bg, borderRadius: hill.r,
        }} />
      ))}
      {/* Village glow */}
      <div style={{
        position: 'absolute', bottom: '44%', left: '46%',
        width: 4, height: 22,
        background: 'linear-gradient(to top, #ffd060, transparent)',
        boxShadow: '0 0 10px 5px rgba(255,200,80,0.35)',
      }} />
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════
   ARTWORK 2 — COMPOSITION NO. 7  (after Mondrian)
═══════════════════════════════════════════════════════ */
const MONDRIAN_CELLS: [number, number, number, number, string][] = [
  // col-start%, row-start%, col-span%, row-span%, color
  [ 0,  0, 32, 42, '#C8150E'],   // red    top-left
  [32,  0, 30, 26, '#F4EFE3'],   // white  top-center
  [62,  0, 20, 42, '#F4EFE3'],   // white  top-right-center
  [82,  0, 18, 60, '#1B3D78'],   // blue   tall-right
  [ 0, 42, 32, 30, '#F4EFE3'],   // white  mid-left
  [32, 26, 30, 46, '#F5C518'],   // yellow mid-center
  [62, 42, 20, 30, '#F4EFE3'],   // white  mid-right-center
  [ 0, 72, 32, 28, '#F4EFE3'],   // white  bot-left
  [32, 72, 30, 28, '#C8150E'],   // red    bot-center
  [62, 72, 20, 28, '#F4EFE3'],   // white  bot-right-center
  [82, 60, 18, 40, '#F4EFE3'],   // white  bot-right
];

const CompositionNo7: React.FC = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: '#1a1008', overflow: 'hidden' }}>
    {/* Cream base */}
    <div style={{ position: 'absolute', inset: 0, background: '#F4EFE3' }} />

    {MONDRIAN_CELLS.map(([x, y, w, h, color], i) => (
      <div key={i} style={{
        position: 'absolute',
        left:   `calc(${x}% + ${x === 0 ? 0 : 3}px)`,
        top:    `calc(${y}% + ${y === 0 ? 0 : 3}px)`,
        width:  `calc(${w}% - ${x === 0 ? 3 : 6}px)`,
        height: `calc(${h}% - ${y === 0 ? 3 : 6}px)`,
        background: color,
        animation: 'paintFlicker 4.5s ease-in-out infinite',
        animationDelay: `${i * 0.25}s`,
      }} />
    ))}

    {/* Black grid lines — verticals */}
    {[32, 62, 82].map(x => (
      <div key={x} style={{ position: 'absolute', top: 0, bottom: 0, left: `calc(${x}% - 3px)`, width: 6, background: '#111' }} />
    ))}
    {/* Black grid lines — horizontals */}
    {[26, 42, 60, 72].map((y, i) => {
      const spans: [string, string][] = [
        ['0%', '62%'],    // 26% line: only center columns
        ['0%', '82%'],    // 42% line: all but blue
        ['82%', '100%'],  // 60% line: only blue column
        ['0%', '82%'],    // 72% line: all but blue
      ];
      return (
        <div key={y} style={{
          position: 'absolute', top: `calc(${y}% - 3px)`, height: 6,
          left: spans[i][0], width: `calc(${spans[i][1]} - ${spans[i][0]})`,
          background: '#111',
        }} />
      );
    })}
  </div>
);

/* ═══════════════════════════════════════════════════════
   ARTWORK 3 — THE HORIZON  (after Turner)
═══════════════════════════════════════════════════════ */
const TheHorizon: React.FC = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
    {/* Sky */}
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: '62%',
      background: 'linear-gradient(180deg, #140228 0%, #3a0b56 14%, #7c1d6a 29%, #c24538 48%, #e8753a 64%, #f4a020 80%, #ffd45a 100%)',
    }} />

    {/* Atmospheric haze bands */}
    {[18, 30, 44].map((t, i) => (
      <div key={i} style={{
        position: 'absolute', top: `${t}%`, left: 0, right: 0,
        height: `${12 + i * 4}px`,
        background: `rgba(${240 - i * 20},${130 + i * 20},${80 + i * 30},${0.12 - i * 0.02})`,
        filter: 'blur(8px)',
        pointerEvents: 'none',
      }} />
    ))}

    {/* Sun */}
    <div style={{
      position: 'absolute', top: '36%', left: '50%', transform: 'translateX(-50%)',
      width: 76, height: 76, borderRadius: '50%',
      background: 'radial-gradient(circle at 42% 38%, #fffce0, #ffdf00 28%, #ff9d00)',
      animation: 'sunPulse 4s ease-in-out infinite',
      zIndex: 4,
    }} />

    {/* Horizon glow */}
    <div style={{
      position: 'absolute', top: 'calc(62% - 10px)', left: 0, right: 0,
      height: 20, background: 'linear-gradient(180deg, rgba(255,195,90,0.65), transparent)',
      filter: 'blur(5px)',
    }} />

    {/* Water */}
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '38%',
      background: 'linear-gradient(180deg, #190428 0%, #0c0620 55%, #070310 100%)',
    }}>
      {/* Sun column reflection */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 64, height: '100%',
        background: 'linear-gradient(180deg, rgba(255,190,0,0.72) 0%, rgba(255,110,0,0.28) 35%, transparent 80%)',
        filter: 'blur(3px)',
      }} />
      {/* Shimmer ripples */}
      {[8, 18, 28, 40, 52, 65, 78, 89].map((y, i) => (
        <div key={i} style={{
          position: 'absolute', top: `${y}%`, left: 0, right: 0, height: 1,
          backgroundImage: `linear-gradient(90deg, transparent 10%, rgba(255,${155 - i * 15},20,${0.18 - i * 0.018}) 40%, transparent 90%)`,
          backgroundSize: '200% 100%',
          animation: `waterFlow ${2.5 + i * 0.3}s linear infinite`,
          animationDelay: `${i * 0.15}s`,
        }} />
      ))}
    </div>

    {/* Left tree silhouettes */}
    {[{ x: -4, w: 10, h: 110, lw: 38, lh: 65 }, { x: 6, w: 8, h: 90, lw: 30, lh: 52 }, { x: 14, w: 7, h: 70, lw: 24, lh: 42 }].map((t, i) => (
      <div key={i} style={{
        position: 'absolute', bottom: '36%', left: `${t.x}%`, width: t.w, height: t.h,
        background: '#04010c', borderRadius: '2px',
      }}>
        <div style={{
          position: 'absolute', bottom: '58%', left: '50%', transform: 'translateX(-50%)',
          width: t.lw, height: t.lh,
          background: '#05010e', borderRadius: '48% 52% 32% 32%',
        }} />
      </div>
    ))}

    {/* Right tree silhouettes */}
    {[{ x: 88, w: 10, h: 100, lw: 34, lh: 58 }, { x: 94, w: 8, h: 78, lw: 28, lh: 46 }].map((t, i) => (
      <div key={i} style={{
        position: 'absolute', bottom: '36%', left: `${t.x}%`, width: t.w, height: t.h,
        background: '#04010c', borderRadius: '2px',
      }}>
        <div style={{
          position: 'absolute', bottom: '58%', left: '50%', transform: 'translateX(-50%)',
          width: t.lw, height: t.lh,
          background: '#05010e', borderRadius: '48% 52% 32% 32%',
        }} />
      </div>
    ))}

    {/* Cloud wisps */}
    {[{ l: '8%', t: '18%', w: 90, h: 22 }, { l: '28%', t: '12%', w: 130, h: 28 }, { l: '54%', t: '22%', w: 80, h: 18 }, { l: '72%', t: '15%', w: 110, h: 24 }].map((c, i) => (
      <div key={i} style={{
        position: 'absolute', left: c.l, top: c.t, width: c.w, height: c.h,
        background: `rgba(${215 + i * 8},${140 + i * 15},${90 + i * 20},${0.20 - i * 0.02})`,
        borderRadius: '50%', filter: 'blur(7px)', pointerEvents: 'none',
      }} />
    ))}
  </div>
);

/* ═══════════════════════════════════════════════════════
   ARTWORK 4 — REVERIE  (after Rembrandt)
═══════════════════════════════════════════════════════ */
const Reverie: React.FC = () => (
  <div style={{
    position: 'relative', width: '100%', height: '100%', overflow: 'hidden',
    background: 'radial-gradient(ellipse at 50% 38%, #3c1900 0%, #1e0d00 42%, #0c0400 100%)',
  }}>
    {/* Background brushstroke blobs */}
    {[
      { l: '8%',  t:  '4%', w: 130, h: 65,  c: 'rgba(175,85,18,0.28)',  r: -22, b: 9  },
      { l: '58%', t:  '7%', w: 110, h: 52,  c: 'rgba(215,125,38,0.18)', r:  17, b: 11 },
      { l: '28%', t: '68%', w: 165, h: 62,  c: 'rgba(135,58,10,0.38)',  r:   6, b: 7  },
      { l: '-2%', t: '38%', w:  95, h: 48,  c: 'rgba(195,95,28,0.22)',  r: -12, b: 13 },
      { l: '68%', t: '58%', w: 115, h: 58,  c: 'rgba(155,75,18,0.28)',  r:  27, b: 9  },
    ].map((b, i) => (
      <div key={i} style={{
        position: 'absolute', left: b.l, top: b.t, width: b.w, height: b.h,
        background: b.c, borderRadius: '50%',
        transform: `rotate(${b.r}deg)`, filter: `blur(${b.b}px)`,
      }} />
    ))}

    {/* Head */}
    <div style={{
      position: 'absolute', left: '50%', top: '8%', transform: 'translateX(-50%)',
      width: 112, height: 132,
      background: 'radial-gradient(ellipse at 40% 32%, #e8b06a, #c07438 55%, #7e421c)',
      borderRadius: '50% 50% 46% 46%',
      animation: 'reveriePulse 5.5s ease-in-out infinite',
      boxShadow: '0 0 32px rgba(195,115,45,0.28), 8px 12px 40px rgba(0,0,0,0.5)',
    }} />

    {/* Hair / top shadow */}
    <div style={{
      position: 'absolute', left: '50%', top: '5%', transform: 'translateX(-50%)',
      width: 136, height: 82,
      background: 'radial-gradient(ellipse at 50% 35%, rgba(30,10,2,0.95), transparent 72%)',
      borderRadius: '62% 62% 40% 40%',
    }} />
    {/* Side hair — left */}
    <div style={{
      position: 'absolute', left: 'calc(50% - 72px)', top: '14%',
      width: 32, height: 62,
      background: 'linear-gradient(180deg, rgba(18,6,1,0.9), transparent)',
      borderRadius: '40% 10% 30% 50%',
    }} />
    {/* Side hair — right */}
    <div style={{
      position: 'absolute', left: 'calc(50% + 40px)', top: '14%',
      width: 30, height: 58,
      background: 'linear-gradient(180deg, rgba(18,6,1,0.9), transparent)',
      borderRadius: '10% 40% 50% 30%',
    }} />

    {/* Neck */}
    <div style={{
      position: 'absolute', left: '50%', top: '37%', transform: 'translateX(-50%)',
      width: 44, height: 36,
      background: 'linear-gradient(180deg, #be7030, #9e5820)',
      borderRadius: '0 0 22px 22px',
    }} />

    {/* Shoulders/body */}
    <div style={{
      position: 'absolute', left: '50%', top: '45%', transform: 'translateX(-50%)',
      width: 190, height: 210,
      background: 'radial-gradient(ellipse at 50% 18%, #3e1c08 18%, #200c02 58%, #120501 100%)',
      borderRadius: '38% 38% 52% 52%',
      animation: 'reveriePulse 6.5s ease-in-out infinite',
      animationDelay: '0.6s',
      boxShadow: '0 10px 50px rgba(0,0,0,0.65)',
    }} />

    {/* Collar highlight */}
    <div style={{
      position: 'absolute', left: '50%', top: '46%', transform: 'translateX(-50%)',
      width: 70, height: 22,
      background: 'radial-gradient(ellipse, rgba(240,210,160,0.18), transparent 70%)',
      borderRadius: '50%',
    }} />

    {/* Left eye */}
    <div style={{
      position: 'absolute', left: 'calc(50% - 30px)', top: '22.5%',
      width: 24, height: 13, borderRadius: '50%',
      background: 'radial-gradient(ellipse, #170600 32%, #3c1800 65%, #280e00)',
      boxShadow: '0 0 6px rgba(0,0,0,0.55)',
    }}>
      <div style={{ position: 'absolute', top: '18%', left: '22%', width: 9, height: 9, background: 'rgba(255,215,160,0.18)', borderRadius: '50%' }} />
    </div>
    {/* Right eye */}
    <div style={{
      position: 'absolute', left: 'calc(50% + 6px)', top: '22.5%',
      width: 24, height: 13, borderRadius: '50%',
      background: 'radial-gradient(ellipse, #170600 32%, #3c1800 65%, #280e00)',
      boxShadow: '0 0 6px rgba(0,0,0,0.55)',
    }}>
      <div style={{ position: 'absolute', top: '18%', left: '22%', width: 9, height: 9, background: 'rgba(255,215,160,0.18)', borderRadius: '50%' }} />
    </div>

    {/* Brow ridge */}
    <div style={{
      position: 'absolute', left: 'calc(50% - 40px)', top: '20%',
      width: 80, height: 6,
      background: 'linear-gradient(90deg, transparent, rgba(60,20,5,0.55) 30%, rgba(60,20,5,0.55) 70%, transparent)',
      borderRadius: '50%', filter: 'blur(2px)',
    }} />

    {/* Nose */}
    <div style={{
      position: 'absolute', left: '50%', top: '27%', transform: 'translateX(-50%)',
      width: 18, height: 38,
      background: 'linear-gradient(180deg, transparent, rgba(110,52,16,0.52))',
      borderRadius: '0 0 50% 50%',
    }} />
    {/* Nose tip shadow */}
    <div style={{
      position: 'absolute', left: '50%', top: '33.5%', transform: 'translateX(-50%)',
      width: 26, height: 10,
      background: 'rgba(80,30,8,0.35)', borderRadius: '50%', filter: 'blur(2px)',
    }} />

    {/* Mouth */}
    <div style={{
      position: 'absolute', left: '50%', top: '34.5%', transform: 'translateX(-50%)',
      width: 36, height: 11,
      background: 'radial-gradient(ellipse, #8a2e12 42%, #5a1a06)',
      borderRadius: '0 0 50% 50%',
      boxShadow: '0 2px 8px rgba(0,0,0,0.45)',
    }} />
    {/* Upper lip */}
    <div style={{
      position: 'absolute', left: '50%', top: '33.8%', transform: 'translateX(-50%)',
      width: 34, height: 5,
      background: 'rgba(100,35,12,0.6)', borderRadius: '50%', filter: 'blur(1px)',
    }} />

    {/* Chiaroscuro highlight on forehead */}
    <div style={{
      position: 'absolute', left: 'calc(50% - 22px)', top: '10%',
      width: 44, height: 30,
      background: 'radial-gradient(ellipse, rgba(255,200,130,0.30), transparent 70%)',
      borderRadius: '50%',
    }} />
    {/* Cheek highlights */}
    <div style={{
      position: 'absolute', left: 'calc(50% - 40px)', top: '26%',
      width: 28, height: 18,
      background: 'radial-gradient(ellipse, rgba(255,180,100,0.20), transparent 70%)',
      borderRadius: '50%',
    }} />

    {/* Global chiaroscuro glow */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at 44% 32%, rgba(255,175,75,0.055), transparent 58%)',
      pointerEvents: 'none',
    }} />

    {/* Brushstroke texture accents */}
    {[
      { l: '16%', t: '54%', w: 62, h: 8,  c: 'rgba(210,135,55,0.38)', r: -32 },
      { l: '68%', t: '47%', w: 52, h: 7,  c: 'rgba(175,85,28,0.38)',  r:  22 },
      { l: '22%', t: '76%', w: 72, h: 9,  c: 'rgba(195,105,38,0.30)', r: -16 },
      { l: '60%', t: '70%', w: 58, h: 8,  c: 'rgba(155,72,22,0.38)',  r:  36 },
      { l: '45%', t: '85%', w: 80, h: 10, c: 'rgba(170,80,25,0.28)',  r:  -5 },
    ].map((s, i) => (
      <div key={i} style={{
        position: 'absolute', left: s.l, top: s.t, width: s.w, height: s.h,
        background: s.c, borderRadius: '50%',
        transform: `rotate(${s.r}deg)`, filter: 'blur(2.5px)',
      }} />
    ))}
  </div>
);

/* ═══════════════════════════════════════════════════════
   ARTWORKS REGISTRY
═══════════════════════════════════════════════════════ */
const ARTWORKS = [
  {
    component: Nocturne, title: 'Nocturne', year: '2024', medium: 'CSS on Canvas', ref: 'After Van Gogh',
    description: ['星河漩渦夜未央', '月色如金照丘崗', '幽村燈火一縷輕', '天地盡入此蒼茫'],
  },
  {
    component: CompositionNo7, title: 'Composition No. 7', year: '2024', medium: 'CSS on Canvas', ref: 'After Mondrian',
    description: ['方格之間無餘白', '紅藍黃築宇宙壁', '筆直一線分萬象', '秩序即是自由的詩'],
  },
  {
    component: TheHorizon, title: 'The Horizon', year: '2024', medium: 'CSS on Canvas', ref: 'After Turner',
    description: ['日落江天一色燒', '霞光碎入萬頃濤', '遠樹無聲立暮色', '光與水相忘逍遙'],
  },
  {
    component: Reverie, title: 'Reverie', year: '2024', medium: 'CSS on Canvas', ref: 'After Rembrandt',
    description: ['光從側來影從深', '一顏半隱半光明', '歲月刻於眉宇間', '靜默勝過千言聲'],
  },
];

const TEXT_ANIM_MS  = 2800;   // gold bar + 4 staggered lines fully visible
const READ_PAUSE_MS = 3500;   // reading dwell after text settles
const TOTAL_AUTO_MS = TEXT_ANIM_MS + READ_PAUSE_MS;
const FADE_MS       = 900;

/* ═══════════════════════════════════════════════════════
   CORNER ORNAMENT
═══════════════════════════════════════════════════════ */
const CornerOrnament: React.FC<{ position: 'tl'|'tr'|'bl'|'br' }> = ({ position }) => {
  const v = position.startsWith('t') ? 'top'    : 'bottom';
  const h = position.endsWith('l')  ? 'left'   : 'right';
  const bv = position.startsWith('t') ? 'Bottom' : 'Top';
  const bh = position.endsWith('l')  ? 'Right'  : 'Left';
  return (
    <div style={{
      position: 'absolute', [v]: 10, [h]: 10,
      width: 26, height: 26,
      border: '2px solid rgba(255,238,170,0.65)',
      [`border${bv}`]: 'none',
      [`border${bh}`]: 'none',
      borderRadius: 1,
    }} />
  );
};

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════ */
export default function Artist() {
  const [current, setCurrent]           = useState(0);
  const [visible, setVisible]           = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  // Inject global CSS once
  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, []);

  const navigate = (idx: number) => {
    if (transitioning || idx === current) return;
    setTransitioning(true);
    setVisible(false);
    setTimeout(() => {
      setCurrent(idx);
      setVisible(true);
      setTimeout(() => setTransitioning(false), FADE_MS);
    }, FADE_MS);
  };

  // Auto-rotate — waits for text animation + reading pause before advancing
  useEffect(() => {
    const id = setTimeout(() => {
      navigate((current + 1) % ARTWORKS.length);
    }, TOTAL_AUTO_MS);
    return () => clearTimeout(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const goHome           = useNavigate();
  const ArtworkComponent = ARTWORKS[current].component;
  const info             = ARTWORKS[current];

  return (
    <div style={{
      minHeight: '100vh',
      background: `
        radial-gradient(ellipse 80% 60% at 50% -5%, #2a1a08 0%, transparent 60%),
        radial-gradient(ellipse 100% 80% at 50% 110%, #1a0d04 0%, transparent 60%),
        #0a0703
      `,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Cormorant Garamond', serif",
      padding: '32px 20px 36px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Grain texture overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 200, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
        opacity: 0.7,
      }} />

      {/* Back to home button */}
      <button
        onClick={() => goHome('/')}
        title="回到首頁"
        style={{
          position: 'fixed', top: 20, left: 24, zIndex: 210,
          width: 40, height: 40, borderRadius: '50%',
          border: '1px solid rgba(212,175,55,0.28)',
          background: 'rgba(255,255,255,0.06)',
          color: '#c8a96e',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s cubic-bezier(0.16,1,0.3,1)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(212,175,55,0.65)';
          (e.currentTarget as HTMLButtonElement).style.boxShadow  = '0 0 14px rgba(212,175,55,0.22)';
          (e.currentTarget as HTMLButtonElement).style.transform  = 'scale(1.1)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(212,175,55,0.28)';
          (e.currentTarget as HTMLButtonElement).style.boxShadow  = 'none';
          (e.currentTarget as HTMLButtonElement).style.transform  = 'scale(1)';
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
          <polyline points="9 21 9 13 15 13 15 21" />
        </svg>
      </button>

      {/* Overhead spotlight */}
      <div style={{
        position: 'fixed', top: -240, left: '50%', transform: 'translateX(-50%)',
        width: 640, height: 760,
        background: 'radial-gradient(ellipse at 50% 2%, rgba(255,228,170,0.13) 0%, transparent 68%)',
        pointerEvents: 'none', zIndex: 1,
        animation: 'spotlightPulse 5s ease-in-out infinite',
      }} />
      {/* Secondary side lights */}
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '30%', height: '100%',
        background: 'linear-gradient(90deg, rgba(0,0,0,0.35), transparent)',
        pointerEvents: 'none', zIndex: 1,
      }} />
      <div style={{
        position: 'fixed', top: 0, right: 0, width: '30%', height: '100%',
        background: 'linear-gradient(-90deg, rgba(0,0,0,0.35), transparent)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      {/* Museum header */}
      <header style={{ textAlign: 'center', marginBottom: 28, position: 'relative', zIndex: 10 }}>
        <p style={{
          fontSize: 11, letterSpacing: '5.5px', color: '#a07e30',
          textTransform: 'uppercase', marginBottom: 10,
          fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
        }}>
          The Claude Gallery &nbsp;·&nbsp; Permanent Collection
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(20px, 3.8vw, 36px)',
          fontWeight: 400, fontStyle: 'italic',
          color: '#e6d09a', letterSpacing: '1.5px', margin: 0,
        }}>
          Masterworks of the Digital Age
        </h1>
        <div style={{
          height: 1, width: 180, margin: '14px auto 0',
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.55), transparent)',
        }} />
      </header>

      {/* Horizontal row: Gilded frame + Text panel */}
      <div className="atelier-row" style={{
        display: 'flex', flexDirection: 'row', alignItems: 'flex-start',
        gap: 40, position: 'relative', zIndex: 10,
      }}>

        {/* Gilded frame + artwork */}
        <div style={{ position: 'relative' }}>
          {/* Outer gilded frame */}
          <div style={{
            padding: 20,
            background: `
              linear-gradient(135deg,
                #7a5a10 0%, #d4af37 10%, #c49226 20%, #f0d060 30%,
                #a87820 45%, #d4af37 60%, #f0d060 72%, #c49226 84%,
                #7a5a10 100%
              )
            `,
            borderRadius: 2,
            animation: 'frameGlow 4.5s ease-in-out infinite',
            position: 'relative',
            boxShadow: '0 25px 90px rgba(0,0,0,0.85), 0 0 0 1px rgba(212,175,55,0.35), inset 0 0 25px rgba(0,0,0,0.5)',
          }}>
            {/* Corner ornaments */}
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            {/* Inner bevel */}
            <div style={{
              padding: 10,
              background: 'linear-gradient(145deg, #2e1e06, #150d02 60%, #2e1e06)',
              borderRadius: 1,
            }}>
              {/* Canvas */}
              <div style={{
                width: 'clamp(280px, 52vw, 580px)',
                height: 'clamp(200px, 36vw, 400px)',
                overflow: 'hidden', position: 'relative', borderRadius: 1,
                transition: `opacity ${FADE_MS}ms ease-in-out`,
                opacity: visible ? 1 : 0,
              }}>
                <ArtworkComponent />
                {/* Varnish sheen */}
                <div style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  background: 'linear-gradient(145deg, rgba(255,215,90,0.045) 0%, transparent 45%, rgba(0,0,0,0.07) 100%)',
                }} />
                {/* Canvas edge shadow */}
                <div style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)',
                }} />
              </div>
            </div>
          </div>

          {/* Frame drop shadow */}
          <div style={{
            position: 'absolute', bottom: -26, left: '8%', right: '8%', height: 28,
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.65), transparent)',
            filter: 'blur(12px)',
          }} />
        </div>

        {/* Text panel — key={current} resets CSS animations on each artwork change */}
        <div
          key={current}
          className="atelier-text-panel"
          style={{
            width: 200,
            display: 'flex',
            flexDirection: 'row',
            gap: 18,
            paddingTop: 28,
            opacity: visible ? 1 : 0,
            transition: `opacity ${FADE_MS}ms ease-in-out`,
          }}
        >
          {/* Gold vertical bar — draws itself top→bottom */}
          <div style={{
            width: 1,
            alignSelf: 'stretch',
            background: 'linear-gradient(to bottom, #d4af37, rgba(212,175,55,0.18))',
            flexShrink: 0,
            transformOrigin: 'top center',
            animation: 'drawLine 600ms ease forwards',
          }} />

          {/* Poem lines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Section label */}
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 9.5,
              letterSpacing: '3.5px',
              textTransform: 'uppercase',
              color: 'rgba(212,175,55,0.38)',
              opacity: 0,
              animation: 'textReveal 400ms ease forwards',
              animationDelay: '350ms',
            }}>
              詩評
            </span>

            {/* 4 staggered poem lines */}
            {info.description.map((line, i) => (
              <p key={i} style={{
                margin: 0,
                fontFamily: "'Cormorant Garamond', 'PingFang TC', 'Noto Serif TC', serif",
                fontSize: 15,
                fontWeight: 300,
                color: '#c8a96e',
                letterSpacing: '2.5px',
                lineHeight: 1.9,
                opacity: 0,
                animation: 'textReveal 500ms ease forwards',
                animationDelay: `${700 + i * 350}ms`,
              }}>
                {line}
              </p>
            ))}
          </div>
        </div>

      </div>{/* end atelier-row */}

      {/* Museum placard */}
      <div style={{
        marginTop: 30,
        padding: '18px 34px',
        background: 'linear-gradient(180deg, #1c1505, #130e03)',
        border: '1px solid rgba(212,175,55,0.22)',
        borderTop: '3px solid rgba(212,175,55,0.58)',
        maxWidth: 370, width: '100%',
        textAlign: 'left', position: 'relative', zIndex: 10,
        transition: `opacity ${FADE_MS}ms ease-in-out`,
        opacity: visible ? 1 : 0,
        boxShadow: '0 6px 24px rgba(0,0,0,0.55)',
      }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(17px, 2.8vw, 23px)',
          color: '#e6d09a', fontStyle: 'italic', marginBottom: 5,
        }}>
          {info.title}
        </div>
        <div style={{ fontSize: 12.5, color: '#7a6030', fontStyle: 'italic', letterSpacing: '0.8px', marginBottom: 10 }}>
          {info.ref}
        </div>
        <div style={{ height: 1, background: 'rgba(212,175,55,0.18)', margin: '8px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#5e4820', letterSpacing: '0.4px' }}>
          <span>Claude &nbsp;·&nbsp; {info.year}</span>
          <span style={{ fontStyle: 'italic' }}>{info.medium}</span>
        </div>
      </div>

      {/* Navigation dots */}
      <nav style={{
        display: 'flex', gap: 12, marginTop: 24,
        position: 'relative', zIndex: 10, alignItems: 'center',
      }}>
        {ARTWORKS.map((_, i) => (
          <button
            key={i}
            aria-label={`View ${ARTWORKS[i].title}`}
            onClick={() => navigate(i)}
            style={{
              width:  i === current ? 26 : 8,
              height: 8,
              borderRadius: i === current ? 4 : '50%',
              background: i === current ? '#D4AF37' : 'rgba(212,175,55,0.28)',
              border: 'none', cursor: 'pointer', padding: 0,
              transition: 'all 0.45s ease',
              boxShadow: i === current ? '0 0 10px rgba(212,175,55,0.55)' : 'none',
            }}
          />
        ))}
      </nav>

      {/* Velvet rope stanchions */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 'clamp(180px, 38vw, 460px)',
        marginTop: 22,
        position: 'relative',
        zIndex: 10,
      }}>
        {/* Rope */}
        <div style={{
          position: 'absolute',
          top: 18, left: 9, right: 9, height: 5,
          backgroundImage: 'repeating-linear-gradient(90deg, #6e0a0a, #8b1414 5px, #6e0a0a 10px)',
          borderRadius: 3,
          animation: 'ropeSway 4.5s ease-in-out infinite',
          transformOrigin: 'top center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.55)',
        }} />
        {[0, 1].map(i => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width: 20, height: 20, borderRadius: '50%',
              background: 'linear-gradient(145deg, #f0d060, #d4af37 45%, #8b6914)',
              boxShadow: '0 0 10px rgba(212,175,55,0.45)',
            }} />
            <div style={{
              width: 7, height: 52, margin: '2px 0',
              background: 'linear-gradient(90deg, #c49226, #f0d060 40%, #c49226)',
            }} />
            <div style={{
              width: 26, height: 9, borderRadius: 2,
              background: 'linear-gradient(180deg, #d4af37, #8b6914)',
              boxShadow: '0 3px 8px rgba(0,0,0,0.45)',
            }} />
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={{
        marginTop: 28, fontSize: 10.5, color: '#3e2e10',
        letterSpacing: '3.5px', textTransform: 'uppercase',
        position: 'relative', zIndex: 10,
      }}>
        Gallery Hours &nbsp;·&nbsp; Dawn to Dusk
      </footer>
    </div>
  );
}
