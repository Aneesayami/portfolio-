"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  MapPin,
  Phone,
  Send,
  Globe,
  Check,
  Copy,
  Menu,
  X,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  EDITORIAL_EASE as EASE,
  MagneticButton,
  CountUp,
  SpotlightCard,
} from "../components/ArtPrimitives";

import {
  CinemaPreloader,
  SwellingGoldRuler,
  ConstellationSky,
  StudioCursor,
  LiveStudioClock,
} from "../components/StudioFX";

const YinYangHero = dynamic(() => import("../components/YinYangHero"), {
  ssr: false,
});

import VerticalAtlasHome from "../components/VerticalAtlasHome";

/* ------------------------------------------------------------------ */
/*  CONSTELLATIONS + VERIFIED DATA — ANISH MANANDHAR                  */
/* ------------------------------------------------------------------ */

const CON = {
  orion: {
    n: "Orion",
    s: "The Hunter",
    p: [
      [30, 22],
      [68, 24],
      [42, 48],
      [50, 46],
      [58, 44],
      [28, 78],
      [72, 76],
      [49, 10],
    ],
    e: [
      [7, 0],
      [7, 1],
      [0, 1],
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
    ],
  },
  cass: {
    n: "Cassiopeia",
    s: "The Queen",
    p: [
      [14, 58],
      [32, 34],
      [50, 56],
      [68, 30],
      [86, 52],
    ],
    e: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  lyra: {
    n: "Lyra",
    s: "The Lyre",
    p: [
      [50, 18],
      [40, 42],
      [62, 44],
      [36, 72],
      [64, 74],
    ],
    e: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
  },
  bear: {
    n: "Ursa Major",
    s: "The Great Bear",
    p: [
      [10, 38],
      [27, 44],
      [43, 52],
      [57, 60],
      [62, 80],
      [86, 84],
      [88, 58],
    ],
    e: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
};

const PROFILE = {
  name: "Anish Manandhar",
  location: "Kuleshwor-14, Kathmandu, Nepal",
  email: "aneesayami@gmail.com",
  phone: "+977 980-3088104",
  phoneRaw: "+9779803088104",
  cv: "/Anish_Manandhar_Resume.pdf",
  bio: `I am Anish Manandhar, a dedicated insurance professional working in Digital & Corporate Underwriting at IME Life Insurance Company Limited, Nepal. My professional interests lie at the intersection of insurance, technology, financial services and digital innovation.
Throughout my career, I have developed practical experience in digital insurance operations, corporate and group insurance, digital product development, payment gateway integration, and insurance system enhancement. I actively work on improving operational processes, supporting digital initiatives, coordinating system developments, and implementing technology-driven solutions that make insurance services more efficient and accessible.
My professional journey also includes experience in financial services and administrative operations, which has helped me develop a broader understanding of business operations, customer service, financial processes and organizational coordination.
`,
  objective:
    "I am passionate about exploring new technologies, solving practical business challenges and continuously improving the way things work. I believe that meaningful innovation comes from combining industry knowledge, technology and a commitment to continuous learning.",
};

const NAV_PAGES = [
  { id: "home", label: "Home" },
  { id: "gallery", label: "Gallery" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const HOME_SLIDES = [
  {
    id: "portrait",
    cat: "Portrait",
    title: "Anish Manandhar",
    text: "Teller Operator at Satkar Saving & Credit Co-operative and management graduate pursuing an MBS at Shanker Dev Campus. Dedicated to accurate daily reconciliation, structured administration, and clear member service.",
    exif: "f/1.8 · SATKAR CO-OP · 2Y 7M · KTM",
    cta: "Open Star Map",
    ctaAction: "gallery",
    image: "/anish-suit.jpg",
    hi: "#5a4516",
    imgPos: "center top",
    con: CON.orion,
  },
  {
    id: "banking",
    cat: "Banking & Finance",
    title: "Teller Operations",
    text: "Over 2 years and 7 months managing front-counter paperwork, deposit and withdrawal slips, member inquiries, and precision day-end cash balancing at Satkar Saving & Credit Co-operative, Samakhusi.",
    exif: "f/2.8 · DAY-END BALANCE · SAMAKHUSI",
    cta: "View Experience",
    ctaAction: "experience",
    image: "/anish-profile.jpg",
    hi: "#4a2233",
    imgPos: "center center",
    con: CON.cass,
  },
  {
    id: "academic",
    cat: "Management",
    title: "MBS Scholar",
    text: "Pursuing Master of Business Studies at Shanker Dev Campus, Tribhuvan University, building on a BBS from Henry Ford International College and distinction-level academics in Kathmandu.",
    exif: "f/4.0 · SHANKER DEV · TU · MBS",
    cta: "View About",
    ctaAction: "about",
    image: "/anish-suit.jpg",
    hi: "#1f4050",
    imgPos: "50% 22%",
    con: CON.lyra,
  },
  {
    id: "admin",
    cat: "Administration",
    title: "Corporate Systems",
    text: "Hands-on administrative and trade finance background across Tech One Global Nepal, Nepal Credit & Commerce Bank Ltd, and Prime Commercial Bank — spanning KYC, filing systems, procurement, and expense reconciliation.",
    exif: "f/5.6 · TRADE FINANCE · TECH ONE",
    cta: "Download CV",
    ctaAction: "cv",
    image: "/anish-profile.jpg",
    hi: "#33471f",
    imgPos: "center top",
    con: CON.bear,
  },
];

/* 8 Interactive Star Map Nodes (Anish's Education, Training & Banking Milestones) */
const STAR_MAP_NODES = [
  {
    t: "Anish Manandhar",
    c: "Portrait · Kathmandu",
    detail: "Teller Operator & Management Graduate",
    hi: "#5a4516",
    img: "/anish-suit.jpg",
    x: 30,
    y: 20,
  },
  {
    t: "SparkCon 2083",
    c: "IME Life Insurance",
    detail: "Corporate Culture & Professional Communication Training",
    hi: "#4d1f3f",
    img: "/DSC06413.jpg",
    x: 24,
    y: 31
  },
  {
    t: "SparkCon 2082",
    c: "IME Life Insurance",
    detail: "Leadership & Professional Training",
    hi: "#4d1f3f",
    img: "/SparkCon 2025.png",
    x: 30,
    y: 37,
  },
  {
    t: "IME Life Insurance Company Limited ",
    c: "Corporate/Digital Underwriting · 2y 3m",
    detail: "Lainchour, Kathmandu · Sep 2024 — Present",
    hi: "#5a4516",
    img: "/office.jpg",
    x: 28,
    y: 47,
  },
  {
    t: "Satkar Co-op",
    c: "Teller Operator · 2y 7m",
    detail: "Samakhusi, Kathmandu · Nov 2020 — June 2023",
    hi: "#4a2233",
    img: "/anish-profile.jpg",
    x: 25,
    y: 61,
  },
  {
    t: "BBS Graduate",
    c: "Henry Ford Int'l College",
    detail: "Tribhuvan University · Graduated 2018",
    hi: "#5a2a16",
    img: "/anish 1.jpg",
    x: 22,
    y: 75,
  },
  {
    t: "Tech One Global",
    c: "Admin Assistant · 11m",
    detail: "Banshidhar Marg · Mar 2016 — Feb 2017",
    hi: "#33471f",
    img: "/CCI02082021_0004.jpg",
    x: 17,
    y: 90,
  },
  {
    t: "NCC Bank Ltd",
    c: "Trade Finance Unit · 3m",
    detail: "Bagbazar, Kathmandu · Oct 2015 — Jan 2016",
    hi: "#2a2a55",
    img: "/CCI02082021_0002.jpg",
    x: 23,
    y: 85,
  },
  {
    t: "Intermediate Graduate",
    c: "Jubiland College",
    detail: "HSEB · Graduated 2014",
    hi: "#5a2a16",
    img: "/1000417393.jpg",
    x: 34,
    y: 70,
  },
  {
    t: "EDU Global Foundation",
    c: "Advance office package · 3m",
    detail: "Kalanki,Kathmandu · April 2014 — July 2014",
    hi: "#2a2a55",
    img: "/certificate.jpg",
    x: 39,
    y: 66,
  },
  {
    t: "SLC · 73.13%",
    c: "Kamal English Boarding",
    detail: "Government of Nepal · Distinction (2012)",
    hi: "#16494a",
    img: "/school.jpg",
    x: 52,
    y: 54,
  },
  {
    x: 58,
    y: 51,
  },
  {
    x: 61,
    y: 41,
  },
  {
    x: 66,
    y: 45,
  },
  {
    x: 68,
    y: 53,
  },
  {
    x: 66,
    y: 63,
  },
  {
    x: 61,
    y: 66,
  },
  {
    x: 59,
    y: 60,
  },
];

const STAR_MAP_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [16, 17],
  [17, 11],
];

const EXPERIENCE_COLUMNS = [
  {
    id: "Ime Life Insurance",
    title: "IME Life Insurance Company Limited",
    role: "Digital Insurance Operations & Corporate Underwriting Management",
    period: "Sep 2024 — Present",
    location: "Lainchour, Kathmandu",
    focus: "Corporate & Digital Insurance Operations",
    term: "2 yrs 3 Mth",
    statNum: 2.3,
    statDecimals: 1,
    statSuffix: " Yrs",
    image: "/ime.png",
    responsibilities: [
      "Managed and supported digital insurance operations, including online policy issuance, renewal, revival, and customer services.",
      "Supported corporate and group insurance operations, including group policy processing, premium calculation, and policy administration.",
      "Coordinated the development and enhancement of digital insurance products and services.",
      "payment gateway integration, digital payment solutions, transaction monitoring, and reconciliation processes.",
      "Coordinated with IT teams and vendors to enhance systems and automate workflows.",
    ],
  },
  {
    id: "satkar",
    title: "Satkar Saving and Credit Co-operative Limited",
    role: "Financial Transaction Management & Customer Service",
    period: "Nov 2020 — June 2023",
    location: "Samakhusi, Kathmandu",
    focus: "Teller Operator",
    term: "2 yrs 7 Mth",
    statNum: 2.7,
    statDecimals: 1,
    statSuffix: " Yrs",
    image: "/anish-suit.jpg",
    responsibilities: [
      "Handled daily cash deposits, withdrawals, and financial transactions.",
      "Prepared and processed deposit slips, withdrawal slips, and customer paperwork.",
      "Assisted customers with financial services, transaction procedures, and general inquiries.",
      "Maintained cash records and performed end-of-day cash balancing.",
      "Managed telephone inquiries and provided timely customer support.",
    ],
  },
  {
    id: "techone",
    title: "Tech One Global Nepal Pvt Limited",
    role: "Administrative Operations & Customer Support",
    period: "Mar 2016 — Feb 2017",
    location: "Banshidhar Marg",
    focus: "Administrative Assistant",
    term: "11 Months",
    statNum: 11,
    statDecimals: 0,
    statSuffix: " Mth",
    image: "/Wedding.png",
    responsibilities: [
      "Followed up with customers and handled their queries",
      "Developed and maintained the office filing system",
      "Managed office supply orders and researched suppliers to identify cost-effective deals.",
      "Maintained contact lists and updated administrative records.",
      "Prepared, submitted, and reconciled office expense reports.",
    ],
  },
  {
    id: "ncc",
    title: "Nepal Credit & Commerce Bank Limited",
    role: "Trade Finance Operations & Documentation",
    period: "Oct 2015 — Jan 2016",
    location: "Bagbazar, Kathmandu",
    focus: "Banking Operations – Centralized Trade Finance Unit",
    term: "3 Months · Intern",
    statNum: 3,
    statDecimals: 0,
    statSuffix: " Mth",
    image: "/anish-suit.jpg",
    responsibilities: [
      "Filing and preparing centralized trade documents",
      "Statement printing and document scanning",
      "Helping customers at the Centralized Trade Finance Unit",
    ],
  },

];

const REFERENCES = [
  { name: "Pawan Kumar Khadka", role: "Chief Executive Officer · IME Life Insurance", initials: "PKK" },
  { name: "Nishal Weerakon", role: "General Manager · Tech One", initials: "NW" },
  { name: "Madan Maharjan", role: "Deputy Manager · NCC Bank", initials: "MM" },
];

/* ------------------------------------------------------------------ */
/*  UTILITY: WEB AUDIO SHUTTER CLICK                                  */
/* ------------------------------------------------------------------ */
let sharedAudioCtx = null;
function playShutterSound() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AC();
    const ctx = sharedAudioCtx;
    const n = Math.floor(ctx.sampleRate * 0.07);
    const b = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < n; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    }
    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.22;
    src.buffer = b;
    src.connect(gain).connect(ctx.destination);
    src.start();
  } catch {
    // ignore
  }
}

/* ------------------------------------------------------------------ */
/*  HOME STAGE — NEBULA, IRIS, FLASHLIGHT, VIEWFINDER & FILM STRIP    */
/* ------------------------------------------------------------------ */
function HomeAtlasStage({ onNavigate }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [exitingIdx, setExitingIdx] = useState(-1);
  const [barKey, setBarKey] = useState(0);
  const [shots, setShots] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [flashOn, setFlashOn] = useState(false);
  const [lockKey, setLockKey] = useState(0);
  const [exifText, setExifText] = useState(HOME_SLIDES[0].exif);

  const stageRef = useRef(null);
  const fbRef = useRef(null);
  const ghostRef = useRef(null);
  const imgRefs = useRef([]);
  const lockRef = useRef(false);
  const wheelTimeRef = useRef(0);
  const wheelVelRef = useRef(0);
  const touchXRef = useRef(0);

  const triggerFlash = useCallback(() => {
    setFlashOn(true);
    setFlashKey((k) => k + 1);
    setLockKey((k) => k + 1);
    setTimeout(() => setFlashOn(false), 560);
  }, []);

  const scrambleExif = useCallback((target) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setExifText(target);
      return;
    }
    let f = 0;
    const chars = "ABCDEF0123456789";
    const id = setInterval(() => {
      const out = [...target]
        .map((c, i) =>
          /[ ·/.]/.test(c) || i < f / 1.5
            ? c
            : chars[(Math.random() * 16) | 0]
        )
        .join("");
      setExifText(out);
      if (++f > target.length * 1.5) {
        clearInterval(id);
        setExifText(target);
      }
    }, 26);
    return () => clearInterval(id);
  }, []);

  const go = useCallback(
    (next, user = false) => {
      const target = (next + HOME_SLIDES.length) % HOME_SLIDES.length;
      if (target === slideIdx || lockRef.current) return;
      lockRef.current = true;
      setExitingIdx(slideIdx);
      setTimeout(() => {
        setSlideIdx(target);
        setBarKey((k) => k + 1);
        lockRef.current = false;
      }, 340);
      setTimeout(() => setExitingIdx(-1), 1350);
      triggerFlash();
      if (user) playShutterSound();
      scrambleExif(HOME_SLIDES[target].exif);
    },
    [slideIdx, triggerFlash, scrambleExif]
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const t = setTimeout(() => go(slideIdx + 1, false), 6000);
    return () => clearTimeout(t);
  }, [slideIdx, go]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(slideIdx + 1, true);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(slideIdx - 1, true);
      if (e.code === "Space" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        triggerFlash();
        playShutterSound();
        setShots((s) => s + 1);
      }
    };
    const onWheel = (e) => {
      wheelVelRef.current += e.deltaY * 0.02;
      const now = Date.now();
      if (now - wheelTimeRef.current > 1350 && Math.abs(e.deltaY) > 20) {
        wheelTimeRef.current = now;
        go(slideIdx + (e.deltaY > 0 ? 1 : -1), true);
      }
    };
    const onTouchStart = (e) => {
      touchXRef.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
      const d = e.changedTouches[0].clientX - touchXRef.current;
      if (Math.abs(d) > 50) go(slideIdx + (d < 0 ? 1 : -1), true);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [slideIdx, go, triggerFlash]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let fx = 240;
    let fy = 260;
    let lx = 240;
    let ly = 260;
    let gx = 0;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!reduced) {
        const px = (mx / window.innerWidth - 0.5) * -26;
        const py = (my / window.innerHeight - 0.5) * -26;
        imgRefs.current.forEach((el) => {
          if (el) {
            el.style.setProperty("--mx", `${px}px`);
            el.style.setProperty("--my", `${py}px`);
          }
        });
      }
    };

    const loop = () => {
      const stageEl = stageRef.current;
      if (stageEl) {
        const s = stageEl.getBoundingClientRect();
        const pw = s.width * 0.46;
        const ox = mx - s.left;
        const oy = my - s.top;
        const inside = ox >= 0 && ox <= pw && oy >= 0 && oy <= s.height;
        const tx = inside ? ox : pw / 2;
        const ty = inside ? oy : s.height * 0.42;
        fx += (tx - fx) * (inside ? 0.2 : 0.04);
        fy += (ty - fy) * (inside ? 0.2 : 0.04);
        lx += (ox - lx) * 0.14;
        ly += (oy - ly) * 0.14;
        if (fbRef.current) {
          fbRef.current.style.transform = `translate(${fx}px, ${fy}px)`;
        }
        stageEl.style.setProperty("--lx", `${lx}px`);
        stageEl.style.setProperty("--ly", `${ly}px`);
      }

      const ghostEl = ghostRef.current;
      if (ghostEl && !reduced) {
        const w = ghostEl.scrollWidth / 6 || 1;
        gx -= 0.5 + wheelVelRef.current;
        wheelVelRef.current *= 0.92;
        if (gx < -w) gx += w;
        if (gx > 0) gx -= w;
        ghostEl.style.transform = `translateX(${gx}px)`;
      }

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const handleCta = (slide, e) => {
    if (slide.ctaAction === "cv") {
      const a = document.createElement("a");
      a.href = PROFILE.cv;
      a.download = "Anish_Manandhar_Resume.pdf";
      a.click();
    } else {
      onNavigate(slide.ctaAction, e);
    }
  };

  const ghostUnit = `${HOME_SLIDES[slideIdx].title.toUpperCase()} — `;

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[calc(100svh-72px)] lg:h-screen min-h-[580px] overflow-hidden bg-[#0e0e0e]"
    >
      {/* Ambient Drifting Nebula */}
      <div className="nebula-bg" aria-hidden="true" />

      {/* Ghost Velocity Marquee Behind Right Column */}
      <div className="hidden lg:block absolute left-[46%] right-0 top-1/2 -translate-y-1/2 z-[1] overflow-hidden whitespace-nowrap pointer-events-none select-none">
        <span ref={ghostRef} className="ghost-stroke inline-block will-change-transform">
          {ghostUnit.repeat(6)}
        </span>
      </div>

      {/* Slides */}
      {HOME_SLIDES.map((s, k) => {
        const isOn = k === slideIdx && k !== exitingIdx;
        const isOut = k === exitingIdx;
        const words = s.title.split(" ");

        return (
          <article
            key={s.id}
            style={{
              visibility: isOn || isOut ? "visible" : "hidden",
              zIndex: isOn ? 3 : isOut ? 2 : 1,
            }}
            className={`absolute inset-0 grid grid-cols-1 lg:grid-cols-[minmax(0,46%)_1fr] grid-rows-[48%_1fr] lg:grid-rows-1 ${isOn ? "slide-active" : ""
              }`}
          >
            {/* Left Photo: Iris + Darkroom Flashlight + SVG Constellation */}
            <div
              data-cur="Light"
              onClick={() => {
                triggerFlash();
                playShutterSound();
                setShots((n) => n + 1);
              }}
              style={{
                clipPath:
                  isOn || isOut
                    ? "circle(100% at 50% 42%)"
                    : "circle(0% at 50% 42%)",
                transition: "clip-path 1.3s cubic-bezier(.77,0,.18,1)",
              }}
              className="darkroom-photo relative overflow-hidden"
            >
              <div
                ref={(el) => {
                  imgRefs.current[k] = el;
                }}
                style={{
                  backgroundImage: `url('${s.image}'), radial-gradient(ellipse at 50% 38%, ${s.hi} 0, #111 38%, #050505 75%)`,
                  backgroundSize: "cover",
                  backgroundPosition: s.imgPos,
                  transform: isOn
                    ? "scale(1.04) translate(var(--mx, 0px), var(--my, 0px))"
                    : "scale(1.28) translate(var(--mx, 0px), var(--my, 0px))",
                  transition: "transform 1.9s cubic-bezier(.77,0,.18,1)",
                }}
                role="img"
                aria-label={s.title}
                className="absolute -inset-[6%]"
              />
              <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-[#0e0e0e]" />

              <svg
                className="absolute inset-0 z-[3] w-full h-full pointer-events-none"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                {s.con.e.map(([a, b], i) => (
                  <line
                    key={i}
                    className="con-line"
                    pathLength="1"
                    style={{ "--d": i }}
                    x1={s.con.p[a][0]}
                    y1={s.con.p[a][1]}
                    x2={s.con.p[b][0]}
                    y2={s.con.p[b][1]}
                  />
                ))}
                {s.con.p.map((pt, i) => (
                  <circle
                    key={i}
                    className="con-star"
                    style={{ "--d": i }}
                    cx={pt[0]}
                    cy={pt[1]}
                    r="1.15"
                  />
                ))}
              </svg>

              <div
                style={{
                  opacity: isOn ? 1 : 0,
                  transition: "opacity 1s ease 1.5s",
                }}
                className="hidden sm:block absolute left-14 bottom-14 z-[4] pointer-events-none"
              >
                <span className="font-display text-2xl text-[#e8b83a] leading-none block">
                  {s.con.n}
                </span>
                <small className="block text-[10px] font-medium tracking-[0.2em] text-[#999] uppercase mt-1.5">
                  {s.con.s}
                </small>
              </div>
            </div>

            {/* Right Copy Column */}
            <div className="relative z-[4] self-center px-6 py-6 sm:px-12 lg:pl-[5vw] lg:pr-[6vw] max-w-[660px]">
              <div className="text-[11px] font-semibold tracking-[0.3em] text-[#777] uppercase overflow-hidden">
                <span
                  style={{
                    display: "inline-block",
                    transform: isOn
                      ? "none"
                      : isOut
                        ? "translateY(-115%)"
                        : "translateY(115%)",
                    transition: isOut
                      ? "transform 0.45s cubic-bezier(.77,0,.18,1)"
                      : "transform 0.85s cubic-bezier(.77,0,.18,1) 0.35s",
                  }}
                >
                  {s.cat}
                </span>
              </div>

              <h1 className="font-display text-[clamp(34px,4.2vw,58px)] leading-[1.12] my-3.5 lg:my-5 text-[#f2efe9] font-normal">
                {words.map((w, i) => (
                  <span
                    key={`${w}-${i}`}
                    className="inline-block overflow-hidden align-top pb-[0.08em] mr-[0.22em]"
                  >
                    <span
                      style={{
                        display: "inline-block",
                        transform: isOn
                          ? "none"
                          : isOut
                            ? "translateY(-115%)"
                            : "translateY(115%) rotate(5deg)",
                        transition: isOut
                          ? "transform 0.45s cubic-bezier(.77,0,.18,1)"
                          : `transform 0.9s cubic-bezier(.77,0,.18,1) ${i * 70 + 420
                          }ms`,
                      }}
                    >
                      {w}
                    </span>
                  </span>
                ))}
              </h1>

              <div
                style={{
                  opacity: isOn ? 1 : 0,
                  transform: isOn ? "none" : "translateY(24px)",
                  transition: isOn
                    ? "opacity 0.8s ease 0.85s, transform 0.8s cubic-bezier(.77,0,.18,1) 0.85s"
                    : "opacity 0.35s ease, transform 0.35s ease",
                }}
                className="relative pl-[18px] text-[14px] leading-[1.9] text-[#8d8d8d] max-w-[46ch]"
              >
                <span
                  style={{
                    transform: isOn ? "scaleY(1)" : "scaleY(0)",
                    transition:
                      "transform 0.9s cubic-bezier(.77,0,.18,1) 0.95s",
                  }}
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#e8b83a] origin-top"
                />
                {s.text}
              </div>

              <div
                style={{
                  opacity: isOn ? 1 : 0,
                  transform: isOn ? "none" : "translateY(24px)",
                  transition: isOn
                    ? "opacity 0.8s ease 1.05s, transform 0.8s cubic-bezier(.77,0,.18,1) 1.05s"
                    : "opacity 0.3s ease, transform 0.3s ease",
                }}
                className="mt-8"
              >
                <MagneticButton>
                  <button
                    data-cur="Open"
                    onClick={(e) => handleCta(s, e)}
                    className="group/btn relative inline-flex items-center gap-2 px-5 py-2.5 border border-[#e8b83a] text-[#e8b83a] hover:text-black text-[11px] font-semibold tracking-[0.2em] uppercase overflow-hidden transition-colors duration-300"
                  >
                    <span className="absolute inset-0 bg-[#e8b83a] translate-y-[101%] group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.77,0,.18,1)]" />
                    {s.ctaAction === "cv" && (
                      <Download className="w-3.5 h-3.5 relative z-10" />
                    )}
                    <span className="relative z-10">{s.cta}</span>
                  </button>
                </MagneticButton>
              </div>
            </div>
          </article>
        );
      })}

      {/* Camera Viewfinder Overlay */}
      <div className="hidden lg:block absolute left-[22px] top-[22px] bottom-[22px] w-[calc(46%-44px)] z-[6] pointer-events-none text-[10px] tracking-[0.18em] text-white/75">
        <b className="absolute left-0 top-0 w-[22px] h-[22px] border-t border-l border-white/70" />
        <b className="absolute right-0 top-0 w-[22px] h-[22px] border-t border-r border-white/70" />
        <b className="absolute left-0 bottom-0 w-[22px] h-[22px] border-b border-l border-white/70" />
        <b className="absolute right-0 bottom-0 w-[22px] h-[22px] border-b border-r border-white/70" />
        <span className="absolute left-[34px] top-1 inline-flex items-center">
          <i className="inline-block w-[7px] h-[7px] rounded-full bg-[#ff4538] mr-2 animate-blink" />
          REC
        </span>
        <span className="absolute left-[34px] bottom-1 tabular-nums font-mono">
          {exifText}
        </span>
      </div>

      {/* Tracking Autofocus Box */}
      <div
        ref={fbRef}
        key={lockKey}
        className="af-lock hidden lg:block absolute left-0 top-0 w-[60px] h-[60px] -ml-[30px] -mt-[30px] border border-[#e8b83a] z-[6] pointer-events-none"
      >
        <span className="absolute left-1/2 top-1/2 w-[9px] h-[1px] -ml-[4px] bg-[#e8b83a]" />
        <span className="absolute left-1/2 top-1/2 w-[1px] h-[9px] -mt-[4px] bg-[#e8b83a]" />
      </div>

      {/* Camera Shutter Flash */}
      {flashOn && (
        <div
          key={flashKey}
          className="shutter-flash absolute inset-0 bg-white z-[8] pointer-events-none"
        />
      )}

      {/* 35mm Film Strip Frame Selector */}
      <div className="hidden xl:flex absolute left-[calc(46%+5vw)] bottom-[30px] gap-1.5 z-[9] py-[7px] border-t-[5px] border-b-[5px] border-dotted border-[#2a2a2a]">
        {HOME_SLIDES.map((s, k) => (
          <button
            key={s.id}
            data-cur={`0${k + 1}`}
            onClick={() => go(k, true)}
            aria-label={`Frame ${k + 1}`}
            style={{
              backgroundImage: `url('${s.image}'), radial-gradient(circle at 50% 35%, ${s.hi}, #080808 80%)`,
              backgroundSize: "cover",
              backgroundPosition: s.imgPos,
            }}
            className={`w-[54px] h-[38px] border transition-all duration-300 ${k === slideIdx
              ? "opacity-100 border-[#e8b83a] -translate-y-2"
              : "opacity-45 border-[#333] hover:opacity-90 hover:-translate-y-1"
              }`}
          />
        ))}
      </div>

      {/* Bottom-Right HUD */}
      <div className="absolute right-6 lg:right-[5vw] bottom-5 lg:bottom-8 flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#777] z-[9]">
        <span className="hidden sm:inline">
          Shots <span className="text-[#f2efe9] font-semibold">{shots}</span>
        </span>
        <span>
          <span className="text-[#f2efe9] font-semibold">
            {String(slideIdx + 1).padStart(2, "0")}
          </span>{" "}
          / 0{HOME_SLIDES.length}
        </span>
        <div className="w-20 sm:w-[100px] h-[1px] bg-[#333] relative overflow-hidden">
          <i
            key={barKey}
            className="hud-bar-run absolute inset-0 bg-[#e8b83a] origin-left block"
          />
        </div>
        <button
          onClick={() => go(slideIdx - 1, true)}
          aria-label="Previous slide"
          className="w-[34px] h-[34px] rounded-full border border-[#333] text-[#aaa] hover:border-[#e8b83a] hover:text-[#e8b83a] flex items-center justify-center transition-colors"
        >
          ←
        </button>
        <button
          onClick={() => go(slideIdx + 1, true)}
          aria-label="Next slide"
          className="w-[34px] h-[34px] rounded-full border border-[#333] text-[#aaa] hover:border-[#e8b83a] hover:text-[#e8b83a] flex items-center justify-center transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  GALLERY: PANORAMIC INTERACTIVE STAR MAP ATLAS                     */
/* ------------------------------------------------------------------ */
function StarMapGallery({ onOpenNode }) {
  const containerRef = useRef(null);
  const worldRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let mx = window.innerWidth / 2;
    let wx = 0;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
    };

    const loop = () => {
      const box = containerRef.current;
      const world = worldRef.current;
      if (box && world) {
        const s = box.getBoundingClientRect();
        const ratio = Math.min(Math.max((mx - s.left) / s.width, 0), 1);
        const targetX = -ratio * s.width * 0.6;
        wx += (targetX - wx) * 0.06;
        world.style.transform = `translateX(${wx}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        background: "radial-gradient(ellipse at 30% 20%, #14122a, #07070d 70%)",
      }}
      className="relative w-full min-h-screen lg:h-screen overflow-hidden"
    >
      {/* Desktop Interactive Star Map */}
      <div className="hidden lg:block absolute inset-0">
        <div className="absolute left-11 top-10 z-[3] pointer-events-none">
          <h2 className="font-display text-[38px] text-white leading-none">
            Star Map
          </h2>
          <small className="block text-[11px] font-medium tracking-[0.25em] text-[#777] uppercase mt-2">
            Move your cursor to travel the sky · Click any star to open
          </small>
        </div>

        <div
          ref={worldRef}
          className="absolute left-0 top-0 h-full w-[160%] will-change-transform"
        >
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {STAR_MAP_EDGES.map(([a, b], i) => (
              <line
                key={i}
                className="starmap-line"
                x1={STAR_MAP_NODES[a].x}
                y1={STAR_MAP_NODES[a].y}
                x2={STAR_MAP_NODES[b].x}
                y2={STAR_MAP_NODES[b].y}
              />
            ))}
          </svg>

          {STAR_MAP_NODES.map((p, i) => (
            <button
              key={p.t}
              data-cur="Open"
              onClick={() => {
                playShutterSound();
                onOpenNode(i);
              }}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-label={p.t}
              className="starmap-node group absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-transparent border-0 hover:z-20 focus:outline-none"
            >
              {/* Pulsing Star */}
              <i className="starmap-pulse absolute left-1/2 top-1/2 w-[9px] h-[9px] -ml-[4.5px] -mt-[4.5px] bg-[#fff3c9] rounded-full shadow-[0_0_14px_3px_rgba(232,184,58,0.75)] transition-transform duration-300 group-hover:scale-50" />

              {/* Blooming Preview Card on Hover */}
              <span
                className={`pointer-events-none absolute left-1/2 top-1/2 ${p.img === "/DSC06413.jpg" ? "w-[220px]" : "w-[180px]"} -translate-x-1/2 -translate-y-1/2 scale-[0.2] opacity-0 group-hover:-translate-y-[62%] group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(.77,0,.18,1)] bg-[#0c0c0c] border border-[#e8b83a] p-2 text-left block shadow-2xl`}
              >
                <span
                  style={{
                    backgroundImage: `url('${p.img}'), radial-gradient(ellipse at 50% 35%, ${p.hi}, #070707 80%)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center top",
                  }}
                  className={`block ${p.img === "/DSC06413.jpg" ? "h-[165px]" : "h-[120px]"} w-full`}
                />
                <b className="block font-display font-normal text-[15px] mt-2 text-[#f2efe9]">
                  {p.t}
                </b>
                <small className="block text-[9px] tracking-[0.18em] uppercase text-[#888] mt-0.5">
                  {p.c}
                </small>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Clean Grid Fallback */}
      <div className="lg:hidden p-6 space-y-6">
        <div>
          <h2 className="font-display text-3xl text-white">Star Map</h2>
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#888] mt-1">
            Education, Training & Milestones
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STAR_MAP_NODES.map((p, i) => (
            <button
              key={p.t}
              onClick={() => onOpenNode(i)}
              className="text-left bg-[#0c0c12] border border-[#e8b83a]/30 p-3 hover:border-[#e8b83a] transition-colors"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.t}
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>
              <p className="font-display text-lg text-white mt-3">{p.t}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#e8b83a] mt-0.5">
                {p.c}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN APPLICATION                                                  */
/* ------------------------------------------------------------------ */
export default function Page() {
  const [showCosmicIntro, setShowCosmicIntro] = useState(true);
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(-1);
  const [activeJobIdx, setActiveJobIdx] = useState(-1);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [copiedField, setCopiedField] = useState("");

  const handleEnterPortfolio = useCallback(() => {
    setActivePage("home");
    setShowCosmicIntro(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleOpenCosmicIntro = useCallback(() => {
    setMobileMenuOpen(false);
    setLightboxIdx(-1);
    setActiveJobIdx(-1);
    setShowCosmicIntro(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Clean, instant page switch
  const navigateTo = useCallback(
    (pageId) => {
      setMobileMenuOpen(false);
      setLightboxIdx(-1);
      if (pageId === activePage) return;
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [activePage]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setLightboxIdx(-1);
        setActiveJobIdx(-1);
      } else if (lightboxIdx >= 0) {
        if (e.key === "ArrowRight")
          setLightboxIdx((i) => (i + 1) % STAR_MAP_NODES.length);
        if (e.key === "ArrowLeft")
          setLightboxIdx(
            (i) => (i - 1 + STAR_MAP_NODES.length) % STAR_MAP_NODES.length
          );
      } else if (activeJobIdx >= 0) {
        if (e.key === "ArrowRight")
          setActiveJobIdx((i) => (i + 1) % EXPERIENCE_COLUMNS.length);
        if (e.key === "ArrowLeft")
          setActiveJobIdx(
            (i) => (i - 1 + EXPERIENCE_COLUMNS.length) % EXPERIENCE_COLUMNS.length
          );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, activeJobIdx]);

  const handleCopy = (val, field) => {
    navigator.clipboard.writeText(val);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 1800);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    try {
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.7 },
        colors: ["#e8b83a", "#fff4c2", "#ffffff", "#d9a912"],
      });
    } catch {
      // ignore
    }
  };

  const activeStarNode = lightboxIdx >= 0 ? STAR_MAP_NODES[lightboxIdx] : null;
  const activeJobModal = activeJobIdx >= 0 ? EXPERIENCE_COLUMNS[activeJobIdx] : null;

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#f2efe9] flex flex-col lg:flex-row relative">
      {/* 1. Shutter Preloader */}
      <CinemaPreloader brand="Anish" />

      {/* 5. Precision Dot + Contextual Label Ring Cursor */}
      <StudioCursor />

      <AnimatePresence mode="wait">
        {showCosmicIntro ? (
          <motion.div
            key="cosmic-intro"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="w-full min-h-screen relative z-10"
          >
            <YinYangHero onEnterPortfolio={handleEnterPortfolio} />
          </motion.div>
        ) : (
          <motion.div
            key="portfolio-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="min-h-screen w-full flex flex-col lg:flex-row relative"
          >
            {/* 2. 35mm Animated Film Grain */}
            <div className="cinema-grain" aria-hidden="true" />

            {/* 4. Atlas Constellation Sky (3D Depth Parallax + Comet Trail + Click-to-Plot + Shooting Stars) */}
            <ConstellationSky />

            {/* 6. Cursor-Swelling 64-Tick Gold Ruler */}
            <SwellingGoldRuler />

            {/* ============================================================ */}
            {/*  FIXED LEFT SIDEBAR                                          */}
            {/* ============================================================ */}
            <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[260px] xl:w-[290px] bg-black z-50 pt-9 pb-7 pl-8 pr-6 flex-col select-none">
              <button
                onClick={(e) => navigateTo("home", e)}
                className="text-left focus:outline-none block"
              >
                <span className="mostudio-shimmer-logo text-[46px] xl:text-[50px] leading-none block">
                  Anish
                </span>
              </button>

              <nav className="mt-11 flex flex-col gap-3.5 items-start">
                {NAV_PAGES.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={(e) => navigateTo(item.id, e)}
                      className={`slot-nav-btn ${isActive ? "on" : ""}`}
                    >
                      <span data-t={item.label}>{item.label}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleOpenCosmicIntro}
                  className="slot-nav-btn mt-1 opacity-75 hover:opacity-100"
                >
                  <span data-t="Cosmic 3D">Cosmic 3D</span>
                </button>
              </nav>

              {/* Live Clock + Astronomical Moon Phase + Star Plot Hint */}
              <LiveStudioClock />

              {/* Newsletter + CV */}
              <div className="mt-5 pr-4 space-y-4">
                <div>
                  <label
                    htmlFor="sidebar-em"
                    className="block text-[11px] font-semibold tracking-[0.1em] text-[#9a9a9a] uppercase"
                  >
                    Subscribe for newsletter
                  </label>
                  {newsletterDone ? (
                    <p className="mt-2.5 text-xs text-[#e8b83a] flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" /> Subscribed
                    </p>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (newsletterEmail) setNewsletterDone(true);
                      }}
                    >
                      <input
                        id="sidebar-em"
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="you@email.com"
                        autoComplete="email"
                        className="block w-full mt-2.5 bg-transparent border-0 border-b border-[#333] text-[#f2efe9] py-2 text-[13px] outline-none focus:border-[#e8b83a] transition-colors placeholder-[#555]"
                      />
                    </form>
                  )}
                </div>

                <div className="pt-1 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#555] font-mono">
                  <a
                    href={PROFILE.cv}
                    download
                    className="hover:text-[#e8b83a] transition-colors"
                  >
                    CV · PDF ↓
                  </a>
                  <span>© {new Date().getFullYear()}</span>
                </div>
              </div>
            </aside>

            {/* ============================================================ */}
            {/*  MOBILE HEADER                                               */}
            {/* ============================================================ */}
            <header className="lg:hidden sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-[#1d1d1d] px-6 py-4 flex items-center justify-between">
              <button
                onClick={(e) => navigateTo("home", e)}
                className="focus:outline-none"
              >
                <span className="mostudio-shimmer-logo text-3xl leading-none">Anish</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation"
                className="text-white hover:text-[#e8b83a] p-1"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 bg-black border-b border-[#222] px-6 py-5 space-y-3 shadow-2xl"
                  >
                    {NAV_PAGES.map((item) => (
                      <button
                        key={item.id}
                        onClick={(e) => navigateTo(item.id, e)}
                        className={`block w-full text-left text-xs font-semibold uppercase tracking-[0.18em] py-2 ${activePage === item.id ? "text-[#e8b83a]" : "text-[#cccccc]"
                          }`}
                      >
                        {item.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={handleOpenCosmicIntro}
                      className="block w-full text-left text-xs font-semibold uppercase tracking-[0.18em] py-2 text-amber-200/80 hover:text-[#e8b83a]"
                    >
                      Cosmic 3D
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </header>

            {/* ============================================================ */}
            {/*  MAIN STAGE / PAGES                                          */}
            {/* ============================================================ */}
            <main className="flex-1 lg:pl-[260px] xl:pl-[290px] w-full min-h-screen bg-[#0e0e0e] relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: "easeOut" }}
                >
                  {activePage === "home" && <VerticalAtlasHome cvUrl={PROFILE.cv} />}

                  {activePage === "gallery" && (
                    <StarMapGallery onOpenNode={(idx) => setLightboxIdx(idx)} />
                  )}

                  {activePage === "about" && (
                    <SpotlightCard className="bg-[#0e0e0e] min-h-screen w-full">
                      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full items-start">
                        <div
                          data-cur="Anish"
                          className="relative flex items-start justify-center overflow-hidden group/portrait pt-2 lg:pt-4"
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_42%,rgba(232,184,58,0.06),transparent_72%)]"
                          />
                          <motion.div
                            initial={{ scale: 1.04, opacity: 0.5 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.0, ease: EASE }}
                            className="relative w-full"
                          >
                            <Image
                              src="/anish-profile-cutout.png"
                              alt="Anish Manandhar"
                              width={481}
                              height={537}
                              priority
                              unoptimized
                              style={{
                                maskImage:
                                  "linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)",
                                WebkitMaskImage:
                                  "linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)",
                              }}
                              className="w-full h-auto block grayscale contrast-125 group-hover/portrait:grayscale-0 group-hover/portrait:scale-[1.03] transition-all duration-1000 ease-out"
                            />
                          </motion.div>
                        </div>

                        <div className="relative z-20 flex flex-col justify-start px-8 pt-6 pb-14 sm:px-12 lg:pt-8 lg:px-14 xl:px-16">
                          <div className="max-w-xl">
                            <div className="space-y-4 text-[14px] leading-[1.85] text-[#D1D5DB] font-light">
                              {[
                                ...PROFILE.bio
                                  .split("\n")
                                  .map((p) => p.trim())
                                  .filter(Boolean),
                                PROFILE.objective,
                              ].map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                              ))}
                            </div>

                            <div className="mt-8 py-6 border-y border-white/[0.06] grid grid-cols-4 gap-4">
                              <div>
                                <p className="font-display text-2xl sm:text-3xl text-white">
                                  <CountUp to={2} />y <CountUp to={7} />m
                                </p>
                                <p className="text-[10px] uppercase tracking-widest text-[#666] mt-0.5">
                                  Satkar Co-op
                                </p>
                              </div>
                              <div>
                                <p className="font-display text-2xl sm:text-3xl text-white">
                                  <CountUp to={11} suffix="m" />
                                </p>
                                <p className="text-[10px] uppercase tracking-widest text-[#666] mt-0.5">
                                  Tech One
                                </p>
                              </div>
                              <div>
                                <p className="font-display text-2xl sm:text-3xl text-white">
                                  BBS
                                </p>
                                <p className="text-[10px] uppercase tracking-widest text-[#666] mt-0.5">
                                  Henry Ford International College
                                </p>
                              </div>
                              <div>
                                <p className="font-display text-2xl sm:text-3xl text-white">
                                  <CountUp to={73.13} decimals={2} suffix="%" />
                                </p>
                                <p className="text-[10px] uppercase tracking-widest text-[#666] mt-0.5">
                                  SLC Score
                                </p>
                              </div>
                            </div>

                            <div className="mt-8 grid grid-cols-3 gap-5 sm:gap-8 text-center">
                              {REFERENCES.map((ref) => (
                                <div
                                  key={ref.name}
                                  className="flex flex-col items-center group/ref"
                                >
                                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                                    <span className="absolute inset-0 rounded-full border border-dashed border-[#e8b83a]/0 group-hover/ref:border-[#e8b83a]/80 animate-spin-slow transition-colors duration-300" />
                                    <div className="w-[70px] h-[70px] sm:w-[84px] sm:h-[84px] rounded-full bg-[#191919] border border-[#2b2b2b] group-hover/ref:border-[#e8b83a] flex items-center justify-center transition-colors">
                                      <span className="font-display text-2xl text-[#e8b83a]">
                                        {ref.initials}
                                      </span>
                                    </div>
                                  </div>
                                  <h3 className="mt-3.5 text-sm font-semibold text-white">
                                    {ref.name}
                                  </h3>
                                  <p className="mt-0.5 text-[11px] text-[#666666] leading-snug">
                                    {ref.role}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  )}

                  {activePage === "experience" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 xl:grid-rows-[1fr_repeat(8,auto)_1fr] min-h-screen w-full">
                      {EXPERIENCE_COLUMNS.map((exp, idx) => (
                        <SpotlightCard
                          key={exp.id}
                          className="w-full min-h-[600px] lg:min-h-screen xl:min-h-0 px-8 py-14 flex flex-col justify-center xl:grid xl:grid-rows-subgrid xl:row-[span_10_/_span_10] xl:justify-items-start border-r border-white/[0.04]"
                        >
                          <span className="absolute top-0 left-0 right-0 h-[2px] bg-[#e8b83a] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />
                          <Image
                            src={exp.image}
                            alt={exp.title}
                            fill
                            unoptimized
                            className="object-cover object-center grayscale brightness-[0.28] group-hover:brightness-[0.46] group-hover:scale-105 transition-all duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" />

                          <div className="relative z-20 flex flex-col items-start w-full xl:contents">
                            <div className="hidden xl:block" aria-hidden="true" />

                            <div className="relative z-20 flex flex-col items-start w-full">
                              <span className="font-mono text-[10px] tracking-[0.25em] text-[#e8b83a]/80 mb-2">
                                0{idx + 1}
                              </span>
                              <h2 className="text-[22px] font-bold text-white leading-snug group-hover:text-[#e8b83a] transition-colors">
                                {exp.title}
                              </h2>
                            </div>

                            {[
                              ["ROLE", exp.role],
                              ["PERIOD", exp.period],
                              ["LOCATION", exp.location],
                              ["FOCUS", exp.focus],
                            ].map(([k, v], fieldIdx) => (
                              <div
                                key={k}
                                className={`relative z-20 w-full ${fieldIdx === 0 ? "mt-8" : "mt-5"
                                  }`}
                              >
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a8a8a]">
                                  {k}
                                </p>
                                <p className="text-[14px] font-medium text-white mt-0.5">
                                  {v}
                                </p>
                              </div>
                            ))}

                            <p className="relative z-20 mt-10 text-3xl font-extrabold text-white tracking-tight">
                              <CountUp
                                to={exp.statNum}
                                decimals={exp.statDecimals}
                                suffix={exp.statSuffix}
                              />
                            </p>

                            <div className="relative z-20 mt-4">
                              <MagneticButton>
                                <button
                                  data-cur="Explore"
                                  onClick={() => setActiveJobIdx(idx)}
                                  className="group/btn relative overflow-hidden border border-[#e8b83a] text-[#e8b83a] hover:text-black text-[11px] font-semibold uppercase tracking-[0.22em] px-5 py-2 transition-colors duration-300"
                                >
                                  <span className="absolute inset-0 bg-[#e8b83a] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
                                  <span className="relative z-10">EXPLORE</span>
                                </button>
                              </MagneticButton>
                            </div>

                            <div className="hidden xl:block" aria-hidden="true" />
                          </div>
                        </SpotlightCard>
                      ))}
                    </div>
                  )}

                  {activePage === "contact" && (
                    <div className="w-full">
                      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[78vh]">
                        <div className="lg:col-span-5 bg-[#e8b83a] text-black p-10 sm:p-12 xl:p-14 flex flex-col justify-center relative overflow-hidden">
                          <div className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full border border-black/10" />
                          <div className="pointer-events-none absolute -right-12 -bottom-12 w-48 h-48 rounded-full border border-black/10" />

                          <div className="relative z-10">
                            <h2 className="text-2xl sm:text-[30px] font-medium tracking-tight text-black">
                              Let&apos;s get in touch
                            </h2>
                            <p className="mt-3 text-[14px] leading-relaxed text-black/80 max-w-xs">
                              We&apos;re open for any suggestion or just to have a chat
                            </p>

                            <div className="mt-9 space-y-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center shrink-0">
                                  <MapPin className="w-4 h-4 text-black" />
                                </div>
                                <p className="text-[13px] leading-snug text-black/85">
                                  <strong className="font-semibold text-black">Address:</strong>{" "}
                                  {PROFILE.location}
                                </p>
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-black" />
                                  </div>
                                  <p className="text-[13px] text-black/85">
                                    <strong className="font-semibold text-black">Phone:</strong>{" "}
                                    <a href={`tel:${PROFILE.phoneRaw}`} className="hover:underline">
                                      {PROFILE.phone}
                                    </a>
                                  </p>
                                </div>
                                <button
                                  data-cur="Copy"
                                  onClick={() => handleCopy(PROFILE.phoneRaw, "phone")}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/10 hover:bg-black hover:text-[#e8b83a] text-[10px] font-mono uppercase tracking-wider transition-colors shrink-0"
                                >
                                  {copiedField === "phone" ? (
                                    <>
                                      <Check className="w-3 h-3" /> Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" /> Copy
                                    </>
                                  )}
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-4 min-w-0">
                                  <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center shrink-0">
                                    <Send className="w-4 h-4 text-black" />
                                  </div>
                                  <p className="text-[13px] text-black/85 break-all">
                                    <strong className="font-semibold text-black">Email:</strong>{" "}
                                    <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                                      {PROFILE.email}
                                    </a>
                                  </p>
                                </div>
                                <button
                                  data-cur="Copy"
                                  onClick={() => handleCopy(PROFILE.email, "email")}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/10 hover:bg-black hover:text-[#e8b83a] text-[10px] font-mono uppercase tracking-wider transition-colors shrink-0"
                                >
                                  {copiedField === "email" ? (
                                    <>
                                      <Check className="w-3 h-3" /> Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" /> Copy
                                    </>
                                  )}
                                </button>
                              </div>

                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center shrink-0">
                                  <Globe className="w-4 h-4 text-black" />
                                </div>
                                <p className="text-[13px] text-black/85">
                                  <strong className="font-semibold text-black">Resume:</strong>{" "}
                                  <a href={PROFILE.cv} download className="underline font-medium">
                                    Download PDF
                                  </a>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <SpotlightCard className="lg:col-span-7 bg-[#111111] p-10 sm:p-12 xl:p-14 flex flex-col justify-center">
                          <div className="relative z-20">
                            <h3 className="text-2xl font-bold uppercase tracking-wide text-white">
                              GET IN TOUCH
                            </h3>

                            {contactSent ? (
                              <div className="mt-8 p-8 border border-[#e8b83a]/40 bg-[#161616]">
                                <p className="text-[#e8b83a] font-semibold flex items-center gap-2">
                                  <Check className="w-4 h-4" /> Message Sent Successfully
                                </p>
                                <p className="mt-2 text-sm text-[#888888]">
                                  Thank you for reaching out. Anish will respond shortly.
                                </p>
                                <button
                                  onClick={() => setContactSent(false)}
                                  className="mt-5 bg-[#e8b83a] text-black rounded-full px-6 py-2.5 text-xs font-semibold hover:bg-white transition-colors"
                                >
                                  Send Another Message
                                </button>
                              </div>
                            ) : (
                              <form onSubmit={handleContactSubmit} className="mt-8 space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                  <div>
                                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                                      FULL NAME
                                    </label>
                                    <input
                                      type="text"
                                      required
                                      placeholder="Name"
                                      className="w-full bg-transparent border-b border-[#2a2a2a] py-3 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#e8b83a] transition-colors"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                                      EMAIL ADDRESS
                                    </label>
                                    <input
                                      type="email"
                                      required
                                      placeholder="Email"
                                      className="w-full bg-transparent border-b border-[#2a2a2a] py-3 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#e8b83a] transition-colors"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                                    SUBJECT
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    placeholder="Subject"
                                    className="w-full bg-transparent border-b border-[#2a2a2a] py-3 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#e8b83a] transition-colors"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#666666] mb-1">
                                    MESSAGE
                                  </label>
                                  <textarea
                                    rows={4}
                                    required
                                    placeholder="Message"
                                    className="w-full bg-transparent border-b border-[#2a2a2a] py-3 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#e8b83a] transition-colors resize-y"
                                  />
                                </div>

                                <div className="pt-2">
                                  <MagneticButton>
                                    <button
                                      data-cur="Send"
                                      type="submit"
                                      className="bg-[#e8b83a] hover:bg-white text-black font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_10px_28px_rgba(232,184,58,0.28)]"
                                    >
                                      Send Message
                                    </button>
                                  </MagneticButton>
                                </div>
                              </form>
                            )}
                          </div>
                        </SpotlightCard>
                      </div>

                      <div className="w-full h-[380px] bg-[#161616] relative overflow-hidden">
                        <iframe
                          title="Kuleshwor-14, Kathmandu, Nepal"
                          src="https://www.openstreetmap.org/export/embed.html?bbox=85.285%2C27.685%2C85.320%2C27.705&layer=mapnik&marker=27.6946%2C85.3016"
                          className="w-full h-full border-0 grayscale invert contrast-90 opacity-85"
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute bottom-5 left-6 bg-black/85 backdrop-blur-md border border-[#e8b83a]/40 px-4 py-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e8b83a]">
                            KULESHOWR-14 · KATHMANDU
                          </p>
                          <p className="font-mono text-[11px] text-white/80 mt-0.5">
                            27.6946° N, 85.3016° E
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* ATLAS CIRCULAR-IRIS LIGHTBOX FOR STAR MAP NODES */}
            <AnimatePresence>
              {activeStarNode && (
                <motion.div
                  initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0 }}
                  animate={{ clipPath: "circle(100% at 50% 50%)", opacity: 1 }}
                  exit={{ clipPath: "circle(0% at 50% 50%)", opacity: 0 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  onClick={() => setLightboxIdx(-1)}
                  className="atlas-lb fixed inset-0 z-[95] bg-black/93 backdrop-blur-md flex flex-col items-center justify-center gap-3.5 p-6"
                >
                  <button
                    onClick={() => setLightboxIdx(-1)}
                    aria-label="Close"
                    className="absolute top-6 right-6 text-white/70 hover:text-[#e8b83a] transition-colors"
                  >
                    <X className="w-7 h-7" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIdx(
                        (i) => (i - 1 + STAR_MAP_NODES.length) % STAR_MAP_NODES.length
                      );
                    }}
                    aria-label="Previous star"
                    className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 hover:border-[#e8b83a] hover:text-[#e8b83a] bg-black/60 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIdx((i) => (i + 1) % STAR_MAP_NODES.length);
                    }}
                    aria-label="Next star"
                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 hover:border-[#e8b83a] hover:text-[#e8b83a] bg-black/60 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      backgroundImage: `url('${activeStarNode.img}'), radial-gradient(ellipse at 50% 38%, ${activeStarNode.hi}, #080808 78%)`,
                      backgroundSize: "cover",
                      backgroundPosition: "center top",
                    }}
                    className={`w-[min(78vw,400px)] ${activeStarNode.img === "/DSC06413.jpg" ? "aspect-[9/9]" : activeStarNode.img === "/school.jpg" ? "aspect-[20/15]" : activeStarNode.img === "/certificate.jpg" ? "aspect-[20/15]" : "aspect-[3/4]"} border border-[#e8b83a] shadow-[0_24px_80px_rgba(0,0,0,0.9)]`}
                  />
                  <h2 className="font-display text-3xl sm:text-[34px] text-white mt-2">
                    {activeStarNode.t}
                  </h2>
                  <p className="text-[11px] tracking-[0.25em] uppercase text-[#e8b83a]">
                    {activeStarNode.c}
                  </p>
                  <p className="text-xs text-[#888]">{activeStarNode.detail}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* EXPERIENCE DETAILS MODAL */}
            <AnimatePresence>
              {activeJobModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveJobIdx(-1)}
                  className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-md flex items-center justify-center p-6"
                >
                  <motion.div
                    key={activeJobModal.id}
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#111111] border border-[#e8b83a]/40 max-w-lg w-full p-8 sm:p-10 relative shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                  >
                    <button
                      onClick={() => setActiveJobIdx(-1)}
                      aria-label="Close"
                      className="absolute top-6 right-6 text-[#777] hover:text-[#e8b83a] transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#e8b83a]">
                      0{activeJobIdx + 1} · {activeJobModal.period} · {activeJobModal.term}
                    </p>
                    <h3 className="mt-2 font-display text-3xl text-white">
                      {activeJobModal.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#bbbbbb]">
                      {activeJobModal.role} — {activeJobModal.location}
                    </p>

                    <ul className="mt-6 pt-6 border-t border-[#222] space-y-3">
                      {activeJobModal.responsibilities.map((r, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.06 + i * 0.05,
                            duration: 0.35,
                            ease: EASE,
                          }}
                          className="flex items-start gap-3 text-sm text-[#cccccc]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#e8b83a] mt-2 shrink-0" />
                          <span>{r}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-8 pt-5 border-t border-[#1e1e1e] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            setActiveJobIdx(
                              (i) =>
                                (i - 1 + EXPERIENCE_COLUMNS.length) %
                                EXPERIENCE_COLUMNS.length
                            )
                          }
                          className="w-9 h-9 border border-[#2a2a2a] hover:border-[#e8b83a] hover:text-[#e8b83a] flex items-center justify-center transition-colors"
                          aria-label="Previous role"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            setActiveJobIdx((i) => (i + 1) % EXPERIENCE_COLUMNS.length)
                          }
                          className="w-9 h-9 border border-[#2a2a2a] hover:border-[#e8b83a] hover:text-[#e8b83a] flex items-center justify-center transition-colors"
                          aria-label="Next role"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => setActiveJobIdx(-1)}
                        className="border border-[#e8b83a] text-[#e8b83a] hover:bg-[#e8b83a] hover:text-black text-[11px] font-semibold uppercase tracking-[0.2em] px-5 py-2 transition-colors"
                      >
                        CLOSE
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
