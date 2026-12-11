"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  1. GRADIENT-FILL SHUTTER PRELOADER                                */
/* ------------------------------------------------------------------ */
export function CinemaPreloader({ brand = "Anish", onReady }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 11 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(t);
        setPct(100);
        setTimeout(() => {
          setDone(true);
          onReady?.();
          setTimeout(() => setHidden(true), 1150);
        }, 280);
      } else {
        setPct(Math.floor(p));
      }
    }, 65);
    return () => clearInterval(t);
  }, [onReady]);

  if (hidden) return null;

  return (
    <div
      style={{
        clipPath: done ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
        transition: "clip-path 1.1s cubic-bezier(.77,0,.18,1)",
      }}
      className="fixed inset-0 z-[100] bg-black grid place-items-center select-none pointer-events-auto"
    >
      <b
        style={{
          fontFamily: "'Abril Fatface', Georgia, serif",
          fontWeight: 400,
          fontSize: "clamp(48px, 8vw, 96px)",
          lineHeight: 1,
          backgroundImage: `linear-gradient(90deg, #fff ${pct}%, #222 ${pct}%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {brand}
      </b>
      <small className="absolute bottom-[6vh] text-[12px] tracking-[0.3em] text-[#8a8a8a] font-mono">
        {pct}%
      </small>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. GOLD RULER THAT SWELLS TOWARD THE CURSOR (64 Ticks)            */
/* ------------------------------------------------------------------ */
const TICK_COUNT = 64;

export function SwellingGoldRuler() {
  const rulerRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onMove = (e) => {
      const el = rulerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const children = el.children;
      const y = e.clientY;

      for (let i = 0; i < children.length; i++) {
        const ty = r.top + 8 + i * ((r.height - 16) / (children.length - 1));
        const d = Math.abs(y - ty);
        const f = Math.max(0, 1 - d / 140);
        children[i].style.transform = `scaleX(${1 + f * 5.5})`;
        children[i].style.opacity = String(0.5 + f * 0.5);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={rulerRef}
      aria-hidden="true"
      className="hidden lg:flex fixed left-[252px] xl:left-[282px] top-0 bottom-0 w-4 z-[55] flex-col justify-between py-1.5 pointer-events-none"
    >
      {Array.from({ length: TICK_COUNT }).map((_, i) => (
        <i
          key={i}
          className="block h-[1px] w-[5px] bg-[#e8b83a] opacity-60 origin-left transition-[transform,opacity] duration-100 ease-linear"
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. ATLAS CONSTELLATION SKY: 3D PARALLAX + COMET TRAIL + METEORS   */
/* ------------------------------------------------------------------ */
export function ConstellationSky() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const c = canvasRef.current;
    if (!c) return;
    const x = c.getContext("2d");
    let W = 0;
    let H = 0;
    let S = [];
    let placed = [];
    let tr = [];
    let shoot = null;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let raf;

    const rs = () => {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
      S = Array.from({ length: Math.min(130, ((W * H) / 9000) | 0) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.3 + 0.4,
        t: Math.random() * 6,
        z: Math.random() * 0.9 + 0.1,
        u: 0,
      }));
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onClick = (e) => {
      if (
        e.target?.closest?.(
          "a, button, input, textarea, .darkroom-photo, .starmap-node, .atlas-lb"
        )
      ) {
        return;
      }
      placed.push({
        x: e.clientX,
        y: e.clientY,
        vx: 0,
        vy: 0,
        r: 2.2,
        t: 0,
        z: 0.3,
        u: 1,
      });
      if (placed.length > 8) placed.shift();
    };

    rs();
    window.addEventListener("resize", rs);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick);

    const meteorTimer = setInterval(() => {
      if (!shoot) {
        shoot = { x: Math.random() * W * 0.7, y: Math.random() * H * 0.3, l: 0 };
      }
    }, 5500);

    const draw = () => {
      x.clearRect(0, 0, W, H);
      const ox = mx - W / 2;
      const oy = my - H / 2;
      const all = S.concat(placed);

      for (let i = 0; i < all.length; i++) {
        const p = all[i];
        p.x += p.vx;
        p.y += p.vy;
        p.t += 0.03;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        p.px = p.x - ox * p.z * 0.05;
        p.py = p.y - oy * p.z * 0.05;

        const dm = Math.hypot(p.px - mx, p.py - my);
        x.fillStyle = `rgba(255,226,150,${
          p.u ? 1 : (0.55 + 0.45 * Math.sin(p.t)) * 0.8
        })`;
        x.beginPath();
        x.arc(
          p.px,
          p.py,
          p.r + (dm < 150 ? 1.2 * (1 - dm / 150) : 0),
          0,
          Math.PI * 2
        );
        x.fill();
      }

      for (let i = 0; i < all.length; i++) {
        const a = all[i];
        for (let j = i + 1; j < all.length; j++) {
          const b = all[j];
          const dd = Math.hypot(a.px - b.px, a.py - b.py);
          const m = a.u && b.u ? 260 : 120;
          if (dd < m) {
            x.strokeStyle = `rgba(232,184,58,${(1 - dd / m) * 0.35})`;
            x.lineWidth = 0.6;
            x.beginPath();
            x.moveTo(a.px, a.py);
            x.lineTo(b.px, b.py);
            x.stroke();
          }
        }
        const dm = Math.hypot(a.px - mx, a.py - my);
        if (dm < 200) {
          x.strokeStyle = `rgba(255,235,170,${(1 - dm / 200) * 0.8})`;
          x.lineWidth = 0.8;
          x.beginPath();
          x.moveTo(a.px, a.py);
          x.lineTo(mx, my);
          x.stroke();
          if (!a.u) {
            a.x += (mx - a.px) * 0.0015;
            a.y += (my - a.py) * 0.0015;
          }
        }
      }

      // Golden Comet Trail behind cursor
      tr.push([mx, my]);
      if (tr.length > 24) tr.shift();
      for (let i = 1; i < tr.length; i++) {
        const f = i / tr.length;
        x.strokeStyle = `rgba(255,226,150,${f * 0.55})`;
        x.lineWidth = f * 3;
        x.lineCap = "round";
        x.beginPath();
        x.moveTo(tr[i - 1][0], tr[i - 1][1]);
        x.lineTo(tr[i][0], tr[i][1]);
        x.stroke();
      }

      if (shoot) {
        const s = shoot;
        s.l++;
        const px = s.x + s.l * 9;
        const py = s.y + s.l * 4;
        const g = x.createLinearGradient(px, py, px - 110, py - 49);
        g.addColorStop(0, "rgba(255,240,190,.9)");
        g.addColorStop(1, "rgba(255,240,190,0)");
        x.strokeStyle = g;
        x.lineWidth = 1.4;
        x.beginPath();
        x.moveTo(px, py);
        x.lineTo(px - 110, py - 49);
        x.stroke();
        if (px > W || s.l > 150) shoot = null;
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(meteorTimer);
      window.removeEventListener("resize", rs);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[15] pointer-events-none"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  4. STUDIO DOT + CONTEXTUAL LABEL RING CURSOR                      */
/* ------------------------------------------------------------------ */
export function StudioCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [big, setBig] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`;
      }
    };

    const onOver = (e) => {
      const t = e.target?.closest?.("[data-cur], a, button, input, textarea");
      setBig(Boolean(t));
      setLabel(t?.dataset?.cur || "");
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        style={{
          transition:
            "width 0.35s cubic-bezier(.77,0,.18,1), height 0.35s cubic-bezier(.77,0,.18,1), margin 0.35s cubic-bezier(.77,0,.18,1), background 0.3s",
        }}
        className={`fixed left-0 top-0 rounded-full border border-[#e8b83a]/40 grid place-items-center ${
          big
            ? "w-[78px] h-[78px] -ml-[39px] -mt-[39px] bg-[#e8b83a]/[0.10]"
            : "w-[38px] h-[38px] -ml-[19px] -mt-[19px] bg-transparent"
        }`}
      >
        {label && (
          <span className="text-[9px] tracking-[0.18em] text-[#e8b83a] uppercase font-semibold">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 w-[6px] h-[6px] -ml-[3px] -mt-[3px] rounded-full bg-[#e8b83a]"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5. LIVE SIDEBAR CLOCK + ASTRONOMICAL MOON PHASE                   */
/* ------------------------------------------------------------------ */
const MOON_NAMES = [
  "New moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full moon",
  "Waning gibbous",
  "Last quarter",
  "Waning crescent",
];
const MOON_ICONS = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];

export function LiveStudioClock() {
  const [time, setTime] = useState("--:--:--");
  const [moon, setMoon] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString([], { hour12: false }));
    update();

    const ph =
      ((((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588) +
        29.530588) %
      29.530588 /
      29.530588;
    const k = Math.round(ph * 8) % 8;
    setMoon(`${MOON_ICONS[k]} ${MOON_NAMES[k]}`);

    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-auto text-[11px] tracking-[0.12em] text-[#666] pr-4 leading-[1.85]">
      <span className="inline-flex items-center">
        <i className="inline-block w-[6px] h-[6px] rounded-full bg-[#3ddc84] mr-2 animate-blink" />
        Kathmandu · Open
      </span>
      <br />
      Local time{" "}
      <b className="text-[#e8b83a] font-medium tabular-nums">{time}</b>
      <br />
      {moon && (
        <>
          <span className="text-[#888]">{moon}</span>
          <br />
        </>
      )}
      <span className="text-[#555]">Click the sky to plot a star</span>
    </div>
  );
}
