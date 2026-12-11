"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/*  1. CINEMATIC EDITORIAL PRELOADER                                  */
/* ------------------------------------------------------------------ */
export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1150;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 220);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[100] bg-[#050506] flex flex-col items-center justify-center px-6 overflow-hidden select-none"
        >
          {/* Subtle Ambient Gold Radial */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(243,183,30,0.12),transparent_58%)]" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-[#f3b71e]/80 mb-3">
              PORTFOLIO · KATHMANDU
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-white">
              Anish<span className="text-[#f3b71e] italic font-serif">.</span>
            </h1>

            {/* Progress Line */}
            <div className="mt-8 w-56 sm:w-72 h-[1px] bg-[#222226] overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#d99f14] via-[#f6d365] to-[#f3b71e]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between w-56 sm:w-72 font-mono text-[10px] tracking-[0.25em] text-[#777]">
              <span>LOADING ARCHIVE</span>
              <span className="text-[#f3b71e] font-bold">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  2. LUXURY MAGNETIC CURSOR (Desktop pointer-fine only)             */
/* ------------------------------------------------------------------ */
export function CustomCursor({ label = "" }) {
  const [visible, setVisible] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsPointerFine(mq.matches);
    if (!mq.matches) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const interactive = target?.closest?.(
        "a, button, input, textarea, [data-cursor]"
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!isPointerFine || !visible) return null;

  const hasLabel = Boolean(label);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      {/* Trailing Ring / Label Pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hasLabel ? 84 : hovering ? 46 : 30,
          height: hasLabel ? 84 : hovering ? 46 : 30,
          backgroundColor: hasLabel
            ? "rgba(243, 183, 30, 0.92)"
            : hovering
            ? "rgba(243, 183, 30, 0.12)"
            : "rgba(243, 183, 30, 0)",
          borderColor: hasLabel
            ? "rgba(243, 183, 30, 1)"
            : hovering
            ? "rgba(243, 183, 30, 0.85)"
            : "rgba(243, 183, 30, 0.45)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {hasLabel && (
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-black">
            {label}
          </span>
        )}
      </motion.div>

      {/* Center Precision Dot */}
      {!hasLabel && (
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          animate={{ scale: hovering ? 0.4 : 1 }}
          className="fixed -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#f3b71e]"
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. SPLIT TEXT MASKED REVEAL                                       */
/* ------------------------------------------------------------------ */
export function SplitText({ text, className = "", delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, rotateZ: 1.5 }}
            whileInView={{ y: "0%", opacity: 1, rotateZ: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.72,
              delay: delay + idx * 0.055,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  4. REVEAL MASK BLOCK                                              */
/* ------------------------------------------------------------------ */
export function RevealMask({
  children,
  delay = 0,
  y = 32,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  5. MAGNETIC BUTTON WRAPPER                                        */
/* ------------------------------------------------------------------ */
export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 18 });
  const springY = useSpring(y, { stiffness: 280, damping: 18 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  6. ANIMATED STAT COUNTER                                          */
/* ------------------------------------------------------------------ */
export function CountUp({ to, suffix = "", decimals = 0, duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const ms = duration * 1000;

    const step = (now) => {
      const t = Math.min((now - start) / ms, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(eased * to);
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  7. MOUSE-TRACKING SPOTLIGHT CARD                                  */
/* ------------------------------------------------------------------ */
export function SpotlightCard({ children, className = "", onMouseEnter, onMouseLeave }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(243, 183, 30, 0.14), transparent 75%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative overflow-hidden group ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
        style={{ background }}
      />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  8. FLOATING AMBIENT GOLD DUST                                     */
/* ------------------------------------------------------------------ */
const PARTICLES = [
  { left: "12%", top: "20%", size: 3, dur: "9s", delay: "0s" },
  { left: "28%", top: "72%", size: 2, dur: "11s", delay: "1.5s" },
  { left: "46%", top: "32%", size: 4, dur: "13s", delay: "0.7s" },
  { left: "64%", top: "80%", size: 2.5, dur: "10s", delay: "2.2s" },
  { left: "78%", top: "18%", size: 3.5, dur: "12s", delay: "1.1s" },
  { left: "88%", top: "58%", size: 2, dur: "8.5s", delay: "2.8s" },
  { left: "34%", top: "48%", size: 2, dur: "14s", delay: "3.1s" },
  { left: "92%", top: "86%", size: 3, dur: "9.5s", delay: "0.4s" },
];

export function FloatingGoldDust() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            "--dur": p.dur,
            "--delay": p.delay,
          }}
          className="absolute rounded-full bg-[#f3b71e] blur-[0.5px] animate-dust shadow-[0_0_12px_rgba(243,183,30,0.8)]"
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  9. KINETIC EDITORIAL MARQUEE STRIP                                */
/* ------------------------------------------------------------------ */
const MARQUEE_WORDS = [
  "TELLER OPERATIONS",
  "DAY-END RECONCILIATION",
  "SATKAR CO-OPERATIVE",
  "TRADE FINANCE",
  "OFFICE ADMINISTRATION",
  "MEMBER RELATIONS",
  "KATHMANDU · NEPAL",
];

export function KineticMarquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-[#1f1f24] bg-[#060607] py-4 select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#060607] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#060607] to-transparent z-10" />
      <div className="animate-marquee-slow flex items-center">
        {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#b8b8be] hover:text-[#f3b71e] transition-colors px-6">
              {item}
            </span>
            <span className="text-[#f3b71e] text-xs">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
