"use client";

import { useEffect, useRef, useState } from "react";

const ROLES_DATA = [
  {
    period: "Sep 2024 — Present · Lainchour, Kathmandu",
    title: "IME Life Insurance Company Limited",
    subtitle: "Digital Insurance Operations & Corporate Underwriting Management",
    bullets: [
      "Manage end-to-end digital policy issuance, online renewals, and lapsed policy revival workflows.",
      "Process corporate and group insurance underwriting, member additions/deletions, and premium schedules.",
      "Oversee digital payment gateway integrations, daily settlement reconciliation, and exception handling.",
      "Collaborate with internal IT teams and payment vendors to test and deploy underwriting system enhancements.",
    ],
  },
  {
    period: "Feb 2022 — Aug 2024 · Kathmandu, Nepal",
    title: "Satkar Saving & Credit Co-operative Ltd.",
    subtitle: "Front-Line Teller Operations & Member Account Services",
    bullets: [
      "Executed high-accuracy daily cash deposits, withdrawals, and cheque clearing operations.",
      "Performed strict day-end cash teller balancing and vault reconciliation.",
      "Managed member onboarding, KYC documentation, and recurring savings/loan ledger updates.",
    ],
  },
  {
    period: "2020 — 2022 · Kathmandu, Nepal",
    title: "Commercial Banking & Corporate Administration",
    subtitle: "Centralized Trade Finance & Financial Administration",
    bullets: [
      "Assisted with centralized trade finance documentation including Letters of Credit (LC) and Bank Guarantees.",
      "Maintained structured physical and digital compliance filing systems for audit readiness.",
      "Coordinated office procurement, vendor billing verification, and operational expense tracking.",
    ],
  },
  {
    period: "Academic Track · Tribhuvan University",
    title: "Master & Bachelor of Business Studies (MBS · BBS)",
    subtitle: "Finance, Accounting & Organizational Management",
    bullets: [
      "Completed Bachelor of Business Studies (BBS) and pursued Master of Business Studies (MBS) at Tribhuvan University.",
      "Focused coursework in Corporate Finance, Financial Institutions, Accounting Controls, and Risk Management.",
      "Graduated School Leaving Certificate (SLC) with First Division Distinction (73.13%).",
    ],
  },
];

export default function VerticalAtlasHome({ cvUrl = "/Anish_Manandhar_Resume.pdf" }) {
  const rootRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState(-1);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll(".reveal-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActiveRoleIdx(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const handleDownloadCV = () => {
    setToastMsg("Downloading CV dossier...");
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2800);

    const a = document.createElement("a");
    a.href = cvUrl;
    a.download = "Anish_Manandhar_Resume.pdf";
    a.click();
  };

  const activeRole = activeRoleIdx >= 0 ? ROLES_DATA[activeRoleIdx] : null;

  return (
    <div ref={rootRef} className="atlas-sans w-full bg-[#0e0e0e] text-[#f2efe9]">
      {/* Top Scroll Progress Ruler */}
      <div className="fixed top-0 left-0 lg:left-[260px] xl:left-[290px] right-0 h-[2px] bg-white/5 z-[70] pointer-events-none">
        <div
          style={{ width: `${scrollPct}%` }}
          className="h-full bg-[#e8b83a] transition-[width] duration-75 ease-out shadow-[0_0_10px_#e8b83a]"
        />
      </div>

      {/* Toast Notification Banner */}
      <div
        className={`fixed bottom-6 right-6 z-[96] transition-all duration-300 pointer-events-none bg-[#141414] border border-[#e8b83a] px-5 py-3 rounded-lg shadow-2xl flex items-center gap-3 text-xs tracking-wider ${
          toastMsg ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#e8b83a]" />
        <span className="text-[#f2efe9] font-medium">
          {toastMsg || "Downloading CV dossier..."}
        </span>
      </div>

      {/* ============================================================== */}
      {/* SECTION 1: HERO — DIGITAL & CORPORATE INSURANCE                */}
      {/* ============================================================== */}
      <section
        id="overview"
        className="relative min-h-[92vh] flex items-center px-6 sm:px-12 xl:px-20 py-16 lg:py-24 border-b border-white/[0.05] overflow-hidden"
      >
        {/* Subtle Ambient Gold Glow */}
        <div
          className="pointer-events-none absolute -top-24 right-10 w-[420px] h-[420px] rounded-full bg-[#e8b83a]/[0.05] blur-[120px]"
          aria-hidden="true"
        />

        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
              <span className="w-2 h-2 rounded-full bg-[#e8b83a] animate-pulse" />
              <span className="atlas-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#c7c2b8] uppercase">
                Kuleshwor-14, Kathmandu · Digital &amp; Corporate Underwriting
              </span>
            </div>

            <h1 className="atlas-display text-5xl sm:text-6xl xl:text-[74px] leading-[1.03] font-normal text-[#f2efe9] tracking-tight">
              Anish <span className="italic text-[#e8b83a]">Manandhar</span>
            </h1>

            <div className="relative pl-5 border-l-2 border-[#e8b83a] max-w-xl">
              <p className="text-base sm:text-[17px] leading-[1.85] text-[#b8b5ae] font-light">
                Insurance operations, digital product execution, and financial
                administration at the intersection of{" "}
                <span className="text-white font-normal">
                  insurance, technology, and service
                </span>
                .
              </p>
            </div>

            <p className="text-[13.5px] leading-[1.85] text-[#85827c] max-w-xl">
              Currently driving Digital &amp; Corporate Underwriting initiatives
              at{" "}
              <strong className="text-[#d6d2c9] font-medium">
                IME Life Insurance Company Limited
              </strong>
              , building on over five years of front-line banking, co-operative
              teller operations, trade finance, and corporate administration.
            </p>

            {/* Download CV CTA */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-cur="CV"
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#e8b83a]/60 text-[#e8b83a] hover:bg-[#e8b83a] hover:text-black text-xs font-semibold uppercase tracking-[0.2em] rounded-lg transition-all duration-300"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                  />
                </svg>
                <span>Download CV</span>
              </button>
            </div>

            {/* Scroll Indicator Hint */}
            <div className="pt-8 hidden sm:flex items-center gap-3 text-[10px] atlas-mono uppercase tracking-[0.25em] text-[#666]">
              <span className="w-8 h-[1px] bg-[#333]" />
              <span>Scroll down to explore vertical dossier</span>
            </div>
          </div>

          {/* Right Viewfinder Editorial Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[400px] bg-[#121212] border border-white/10 p-4 rounded-xl shadow-[0_25px_70px_rgba(0,0,0,0.8)]">
              {/* Viewfinder Corner Brackets */}
              <span className="absolute top-2.5 left-2.5 w-4 h-4 border-t border-l border-[#e8b83a] z-20" />
              <span className="absolute top-2.5 right-2.5 w-4 h-4 border-t border-r border-[#e8b83a] z-20" />
              <span className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b border-l border-[#e8b83a] z-20" />
              <span className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r border-[#e8b83a] z-20" />

              {/* Top HUD Bar */}
              <div className="flex items-center justify-between px-2 py-1.5 text-[10px] atlas-mono tracking-[0.18em] text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <i className="w-2 h-2 rounded-full bg-[#ff4538] animate-rec inline-block" />
                  REC · ACTIVE
                </span>
                <span className="text-[#e8b83a]">ORION // ATLAS</span>
              </div>

              {/* Editorial SVG Portrait & Orion Constellation Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-gradient-to-b from-[#1e1910] via-[#111015] to-[#08080a] border border-white/[0.06]">
                <svg
                  viewBox="0 0 400 500"
                  className="w-full h-full object-cover"
                  role="img"
                  aria-label="Anish Manandhar Editorial Portrait Illustration with Orion Constellation"
                >
                  <defs>
                    <radialGradient id="portraitAura" cx="50%" cy="38%" r="55%">
                      <stop offset="0%" stopColor="#e8b83a" stopOpacity="0.28" />
                      <stop offset="55%" stopColor="#3a2c12" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#09090b" stopOpacity="0.95" />
                    </radialGradient>
                    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#232329" />
                      <stop offset="100%" stopColor="#0f0f12" />
                    </linearGradient>
                  </defs>

                  <rect width="400" height="500" fill="url(#portraitAura)" />

                  {/* Subtle Orbital Rings */}
                  <circle
                    cx="200"
                    cy="215"
                    r="145"
                    fill="none"
                    stroke="#e8b83a"
                    strokeOpacity="0.14"
                    strokeDasharray="3 6"
                  />
                  <circle
                    cx="200"
                    cy="215"
                    r="185"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.06"
                  />

                  {/* Orion Constellation Overlay */}
                  <g stroke="#e8b83a" strokeOpacity="0.48" strokeWidth="1">
                    <line x1="120" y1="95" x2="275" y2="105" />
                    <line x1="120" y1="95" x2="175" y2="210" />
                    <line x1="275" y1="105" x2="225" y2="202" />
                    <line x1="175" y1="210" x2="200" y2="206" />
                    <line x1="200" y1="206" x2="225" y2="202" />
                    <line x1="175" y1="210" x2="115" y2="340" />
                    <line x1="225" y1="202" x2="288" y2="335" />
                  </g>
                  <g fill="#fff3c9">
                    <circle cx="120" cy="95" r="2.5" />
                    <circle cx="275" cy="105" r="2.5" />
                    <circle cx="175" cy="210" r="2" />
                    <circle cx="200" cy="206" r="2" />
                    <circle cx="225" cy="202" r="2" />
                    <circle cx="115" cy="340" r="2.5" />
                    <circle cx="288" cy="335" r="2.5" />
                  </g>

                  {/* Tailored Executive Silhouette */}
                  <path
                    d="M75 500 C82 390, 128 355, 168 345 L200 398 L232 345 C272 355, 318 390, 325 500 Z"
                    fill="url(#suitGrad)"
                    stroke="#e8b83a"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                  />
                  {/* Shirt Collar & Tie Accent */}
                  <polygon
                    points="175,345 200,395 225,345 200,356"
                    fill="#f2efe9"
                    fillOpacity="0.88"
                  />
                  <polygon
                    points="195,358 205,358 208,425 200,436 192,425"
                    fill="#e8b83a"
                    fillOpacity="0.85"
                  />
                  {/* Head & Hair Silhouette */}
                  <ellipse
                    cx="200"
                    cy="252"
                    rx="46"
                    ry="58"
                    fill="#1e1c1a"
                    stroke="#e8b83a"
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />
                  <path
                    d="M154 242 C152 192, 176 176, 204 176 C234 176, 248 196, 246 240 C240 214, 224 204, 200 204 C176 204, 160 216, 154 242 Z"
                    fill="#121110"
                  />

                  {/* Bottom Caption Stamp inside Frame */}
                  <text
                    x="200"
                    y="474"
                    textAnchor="middle"
                    fill="#e8b83a"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    letterSpacing="3"
                  >
                    ANISH MANANDHAR · KTM
                  </text>
                </svg>

                {/* Gradient Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              {/* Bottom EXIF Metadata */}
              <div className="mt-3 px-2 flex items-center justify-between text-[10px] atlas-mono tracking-[0.16em] text-[#888]">
                <span>f/1.8 · IME LIFE · UNDERWRITING</span>
                <span className="text-[#e8b83a]">27.69° N</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 2: CORE FOCUS — WHAT I WORK ON                         */}
      {/* ============================================================== */}
      <section
        id="focus"
        className="px-6 sm:px-12 xl:px-20 py-24 border-b border-white/[0.05] relative"
      >
        <div className="max-w-6xl mx-auto">
          <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="atlas-mono text-[11px] uppercase tracking-[0.28em] text-[#e8b83a]">
                02 · Core Focus
              </p>
              <h2 className="atlas-display text-4xl sm:text-5xl text-white mt-2 font-normal">
                What I Work On
              </h2>
            </div>
            <p className="text-sm text-[#8a8780] max-w-md leading-relaxed">
              Bridging day-to-day underwriting accuracy with modern digital
              insurance delivery, payment gateways, and structured financial
              workflows.
            </p>
          </div>

          {/* 4-Card Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 01 */}
            <article
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-8 group"
            >
              <div className="flex items-center justify-between">
                <span className="atlas-mono text-xs tracking-[0.25em] text-[#e8b83a]">
                  01
                </span>
                <span className="atlas-mono text-[10px] uppercase tracking-[0.2em] text-[#666] group-hover:text-[#e8b83a] transition-colors">
                  IME Life · Digital
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-[28px] text-white mt-4 group-hover:text-[#e8b83a] transition-colors">
                Digital Insurance Operations
              </h3>
              <p className="mt-3 text-sm leading-[1.85] text-[#9b9890]">
                Online policy issuance, renewals, revivals, and digital customer
                service workflows designed for faster turnaround and seamless
                policyholder experience.
              </p>
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Online Issuance
                </span>
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Renewals &amp; Revivals
                </span>
              </div>
            </article>

            {/* Card 02 */}
            <article
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-8 group"
              style={{ transitionDelay: "80ms" }}
            >
              <div className="flex items-center justify-between">
                <span className="atlas-mono text-xs tracking-[0.25em] text-[#e8b83a]">
                  02
                </span>
                <span className="atlas-mono text-[10px] uppercase tracking-[0.2em] text-[#666] group-hover:text-[#e8b83a] transition-colors">
                  Underwriting
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-[28px] text-white mt-4 group-hover:text-[#e8b83a] transition-colors">
                Corporate &amp; Group Underwriting
              </h3>
              <p className="mt-3 text-sm leading-[1.85] text-[#9b9890]">
                Group policy processing, structured premium calculation,
                endorsement management, and end-to-end corporate policy
                administration.
              </p>
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Group Policies
                </span>
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Premium Calculation
                </span>
              </div>
            </article>

            {/* Card 03 */}
            <article
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-8 group"
              style={{ transitionDelay: "160ms" }}
            >
              <div className="flex items-center justify-between">
                <span className="atlas-mono text-xs tracking-[0.25em] text-[#e8b83a]">
                  03
                </span>
                <span className="atlas-mono text-[10px] uppercase tracking-[0.2em] text-[#666] group-hover:text-[#e8b83a] transition-colors">
                  FinTech &amp; Systems
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-[28px] text-white mt-4 group-hover:text-[#e8b83a] transition-colors">
                Payments &amp; System Enhancement
              </h3>
              <p className="mt-3 text-sm leading-[1.85] text-[#9b9890]">
                Payment gateway integration, digital payment reconciliation,
                transaction monitoring, and coordinating system upgrades with IT
                teams and external vendors.
              </p>
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Gateway Integration
                </span>
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Workflow Automation
                </span>
              </div>
            </article>

            {/* Card 04 */}
            <article
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-8 group"
              style={{ transitionDelay: "240ms" }}
            >
              <div className="flex items-center justify-between">
                <span className="atlas-mono text-xs tracking-[0.25em] text-[#e8b83a]">
                  04
                </span>
                <span className="atlas-mono text-[10px] uppercase tracking-[0.2em] text-[#666] group-hover:text-[#e8b83a] transition-colors">
                  Banking &amp; Admin
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-[28px] text-white mt-4 group-hover:text-[#e8b83a] transition-colors">
                Financial &amp; Administrative Precision
              </h3>
              <p className="mt-3 text-sm leading-[1.85] text-[#9b9890]">
                Front-counter cash balancing, centralized trade finance
                documentation, structured office filing systems, procurement,
                and expense reconciliation.
              </p>
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Day-End Balancing
                </span>
                <span className="text-[10px] atlas-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.03] text-[#aaa]">
                  Trade Finance
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 3: CAREER & MILESTONE VERTICAL TIMELINE                */}
      {/* ============================================================== */}
      <section
        id="timeline"
        className="px-6 sm:px-12 xl:px-20 py-24 border-b border-white/[0.05] bg-[#0b0b0b]/70"
      >
        <div className="max-w-6xl mx-auto">
          <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="atlas-mono text-[11px] uppercase tracking-[0.28em] text-[#e8b83a]">
                03 · Career &amp; Academic Track
              </p>
              <h2 className="atlas-display text-4xl sm:text-5xl text-white mt-2 font-normal">
                Career &amp; Milestone Scroll
              </h2>
            </div>
            <p className="text-xs atlas-mono uppercase tracking-[0.18em] text-[#777]">
              Click any role to inspect full responsibilities
            </p>
          </div>

          {/* Key Metrics Strip */}
          <div className="reveal-up grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            <div className="bg-[#121212] border border-white/[0.06] rounded-xl p-5">
              <p className="atlas-display text-3xl sm:text-4xl text-[#e8b83a]">
                2y 3m+
              </p>
              <p className="text-[10px] atlas-mono uppercase tracking-[0.2em] text-[#888] mt-1">
                IME Life Insurance
              </p>
            </div>
            <div className="bg-[#121212] border border-white/[0.06] rounded-xl p-5">
              <p className="atlas-display text-3xl sm:text-4xl text-white">
                2y 7m
              </p>
              <p className="text-[10px] atlas-mono uppercase tracking-[0.2em] text-[#888] mt-1">
                Satkar Co-operative
              </p>
            </div>
            <div className="bg-[#121212] border border-white/[0.06] rounded-xl p-5">
              <p className="atlas-display text-3xl sm:text-4xl text-white">
                BBS · MBS
              </p>
              <p className="text-[10px] atlas-mono uppercase tracking-[0.2em] text-[#888] mt-1">
                Tribhuvan University
              </p>
            </div>
            <div className="bg-[#121212] border border-white/[0.06] rounded-xl p-5">
              <p className="atlas-display text-3xl sm:text-4xl text-white">
                73.13%
              </p>
              <p className="text-[10px] atlas-mono uppercase tracking-[0.2em] text-[#888] mt-1">
                SLC Distinction
              </p>
            </div>
          </div>

          {/* Vertical Spine Timeline */}
          <div className="relative pl-7 sm:pl-10 border-l border-[#e8b83a]/30 space-y-8">
            {/* Role 1 */}
            <div
              role="button"
              tabIndex={0}
              data-cur="Inspect"
              onClick={() => setActiveRoleIdx(0)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveRoleIdx(0);
                }
              }}
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-6 sm:p-8 cursor-pointer group relative"
            >
              <span className="absolute -left-[35px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full bg-[#e8b83a] ring-4 ring-[#0e0e0e] shadow-[0_0_15px_#e8b83a]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="atlas-mono text-[11px] uppercase tracking-[0.22em] text-[#e8b83a]">
                  Sep 2024 — Present · 2 yrs 3 mths
                </span>
                <span className="text-[11px] atlas-mono text-[#777]">
                  Lainchour, Kathmandu
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-3xl text-white mt-2 group-hover:text-[#e8b83a] transition-colors">
                IME Life Insurance Company Limited
              </h3>
              <p className="text-sm font-medium text-[#ccc] mt-1">
                Digital Insurance Operations &amp; Corporate Underwriting
                Management
              </p>
              <p className="text-xs text-[#888] mt-3 leading-relaxed">
                Managing online policy issuance, renewals, revivals, corporate
                group underwriting, payment gateway integrations, and system
                enhancements.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] atlas-mono uppercase tracking-[0.2em] text-[#e8b83a]">
                <span>Inspect Role Details</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </div>

            {/* Role 2 */}
            <div
              role="button"
              tabIndex={0}
              data-cur="Inspect"
              onClick={() => setActiveRoleIdx(1)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveRoleIdx(1);
                }
              }}
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-6 sm:p-8 cursor-pointer group relative"
            >
              <span className="absolute -left-[35px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full bg-[#1f1f1f] border-2 border-[#e8b83a] ring-4 ring-[#0e0e0e]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="atlas-mono text-[11px] uppercase tracking-[0.22em] text-[#e8b83a]">
                  Feb 2022 — Aug 2024 · 2 yrs 7 mths
                </span>
                <span className="text-[11px] atlas-mono text-[#777]">
                  Kathmandu, Nepal
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-3xl text-white mt-2 group-hover:text-[#e8b83a] transition-colors">
                Satkar Saving &amp; Credit Co-operative Ltd.
              </h3>
              <p className="text-sm font-medium text-[#ccc] mt-1">
                Front-Line Teller Operations &amp; Member Account Services
              </p>
              <p className="text-xs text-[#888] mt-3 leading-relaxed">
                Executed daily cash receipts and disbursements, end-of-day vault
                balancing, member account onboarding, and savings ledger
                verification.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] atlas-mono uppercase tracking-[0.2em] text-[#e8b83a]">
                <span>Inspect Role Details</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </div>

            {/* Role 3 */}
            <div
              role="button"
              tabIndex={0}
              data-cur="Inspect"
              onClick={() => setActiveRoleIdx(2)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveRoleIdx(2);
                }
              }}
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-6 sm:p-8 cursor-pointer group relative"
            >
              <span className="absolute -left-[35px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full bg-[#1f1f1f] border-2 border-[#e8b83a]/70 ring-4 ring-[#0e0e0e]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="atlas-mono text-[11px] uppercase tracking-[0.22em] text-[#e8b83a]">
                  2020 — 2022 · Banking &amp; Trade Finance
                </span>
                <span className="text-[11px] atlas-mono text-[#777]">
                  Kathmandu, Nepal
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-3xl text-white mt-2 group-hover:text-[#e8b83a] transition-colors">
                Commercial Banking &amp; Corporate Administration
              </h3>
              <p className="text-sm font-medium text-[#ccc] mt-1">
                Centralized Trade Finance &amp; Financial Administration
              </p>
              <p className="text-xs text-[#888] mt-3 leading-relaxed">
                Supported Letter of Credit (LC) and bank guarantee
                documentation, compliance checklists, procurement logs, and
                office expense reconciliation.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] atlas-mono uppercase tracking-[0.2em] text-[#e8b83a]">
                <span>Inspect Role Details</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </div>

            {/* Academic Foundation */}
            <div
              role="button"
              tabIndex={0}
              data-cur="Inspect"
              onClick={() => setActiveRoleIdx(3)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveRoleIdx(3);
                }
              }}
              onMouseMove={handleCardMouseMove}
              className="reveal-up atlas-spotlight-card rounded-xl p-6 sm:p-8 cursor-pointer group relative"
            >
              <span className="absolute -left-[35px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full bg-[#1f1f1f] border-2 border-white/40 ring-4 ring-[#0e0e0e]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="atlas-mono text-[11px] uppercase tracking-[0.22em] text-[#aaa]">
                  Academic Credentials · Tribhuvan University
                </span>
                <span className="text-[11px] atlas-mono text-[#777]">
                  Kathmandu, Nepal
                </span>
              </div>
              <h3 className="atlas-display text-2xl sm:text-3xl text-white mt-2 group-hover:text-[#e8b83a] transition-colors">
                Master &amp; Bachelor of Business Studies (MBS · BBS)
              </h3>
              <p className="text-sm font-medium text-[#ccc] mt-1">
                Finance, Accounting &amp; Organizational Management · SLC
                Distinction (73.13%)
              </p>
              <p className="text-xs text-[#888] mt-3 leading-relaxed">
                Grounded in corporate finance, risk management principles,
                financial statement analysis, and institutional governance.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] atlas-mono uppercase tracking-[0.2em] text-[#e8b83a]">
                <span>Inspect Academic Record</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 4: CURRENT APEX CARD                                   */}
      {/* ============================================================== */}
      <section
        id="milestones"
        className="px-6 sm:px-12 xl:px-20 py-24 border-b border-white/[0.05] relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div
            onMouseMove={handleCardMouseMove}
            className="reveal-up atlas-spotlight-card bg-[#121212] border border-[#e8b83a]/30 rounded-2xl p-8 sm:p-12 lg:p-14 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="atlas-mono text-xs uppercase tracking-[0.24em] text-[#e8b83a]">
                NODE 05 · CURRENT APEX
              </span>
              <span className="atlas-mono text-xs sm:text-sm text-[#888]">
                2024 — PRESENT
              </span>
            </div>

            <h3 className="atlas-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              IME Life Digital &amp; Corporate Underwriting
            </h3>

            <p className="text-base sm:text-[17px] leading-[1.85] text-[#b0aca3] max-w-4xl">
              Spearheading digital policy issuance, corporate group policy
              onboarding, online renewals/revivals, and end-to-end payment
              gateway reconciliation at IME Life Insurance.
            </p>

            <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="atlas-mono text-[11px] uppercase tracking-[0.22em] text-[#777]">
                Key Deliverables
              </p>
              <p className="text-xs sm:text-sm atlas-mono text-[#e8b83a]">
                Group Underwriting · Online Issuance · Gateway Settlement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 5: OPERATING PHILOSOPHY                                */}
      {/* ============================================================== */}
      <section id="contact" className="px-6 sm:px-12 xl:px-20 py-24 relative">
        <div className="max-w-4xl mx-auto">
          <div className="reveal-up space-y-6">
            <p className="atlas-mono text-[11px] uppercase tracking-[0.28em] text-[#e8b83a]">
              05 · Operating Philosophy
            </p>
            <h2 className="atlas-display text-4xl sm:text-5xl text-white font-normal leading-tight">
              Precision in Every Policy, Clarity in Every Ledger.
            </h2>
            <blockquote className="pl-5 border-l-2 border-[#e8b83a] text-base sm:text-lg text-[#c7c2b8] font-light leading-[1.85]">
              “Modern financial institutions earn trust twice: first through
              human reliability at the counter, and second through frictionless,
              accurate digital systems behind the screen.”
            </blockquote>
          </div>

          {/* Footer Bar */}
          <footer className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] atlas-mono text-[#666]">
            <span>ANISH MANANDHAR · VERTICAL ATLAS PORTFOLIO</span>
            <span>KATHMANDU, NEPAL · © 2026</span>
          </footer>
        </div>
      </section>

      {/* ============================================================== */}
      {/* ROLE DETAILS MODAL                                             */}
      {/* ============================================================== */}
      {activeRole && (
        <div
          id="role-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveRoleIdx(-1);
          }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-[#141416] border border-[#e8b83a]/40 rounded-2xl max-w-xl w-full p-7 sm:p-9 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setActiveRoleIdx(-1)}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-[#888] hover:text-[#e8b83a] atlas-mono text-sm px-2.5 py-1.5 rounded-lg"
            >
              ESC ✕
            </button>
            <p className="atlas-mono text-[11px] uppercase tracking-[0.22em] text-[#e8b83a]">
              {activeRole.period}
            </p>
            <h3 id="modal-title" className="atlas-display text-3xl text-white mt-2">
              {activeRole.title}
            </h3>
            <p className="text-sm text-[#bbb] mt-1">{activeRole.subtitle}</p>

            <ul className="mt-6 space-y-3 text-sm text-[#a6a29a] list-disc pl-5 leading-relaxed">
              {activeRole.bullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="mt-7 pt-4 border-t border-white/[0.08] flex justify-end">
              <button
                type="button"
                onClick={() => setActiveRoleIdx(-1)}
                className="px-5 py-2.5 bg-[#e8b83a] text-black text-xs font-semibold uppercase tracking-[0.18em] rounded-lg hover:bg-white transition-colors"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
