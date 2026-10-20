"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleCheck,
  faShieldHalved,
  faCommentDots,
  faHeart,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

import { siteConfig } from "@/data/site";

const GREETINGS = [
  "Halo! Siap dominasi CreativePS bareng JzProxy?",
  "Tips: Ketik /setrbt di in-game chat untuk teks rainbow!",
  "Mau teleport instan tanpa jalan? Coba aktifkan /tp!",
  "Deposit atau withdraw BGL ke bank cukup ketik /depo & /wd!",
  "Harga resmi cuma Rp 35.000 / 35 CPS dengan fitur terlengkap!",
  "Wushhh! Mode terbang aktif! Siap dominasi CreativePS!",
  "Ciee dicolek terus, naksir ya sama maskotnya? Haha!",
  "Hati-hati, proxy ini bikin farming jadi terlalu gampang :D",
];

export function MascotHero() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const mascotRef = React.useRef<HTMLButtonElement>(null);

  const [happy, setHappy] = React.useState(false);
  const [isTransformed, setIsTransformed] = React.useState(false);
  const [greetingIndex, setGreetingIndex] = React.useState(0);
  const [bubbleOpen, setBubbleOpen] = React.useState(true);
  const [particles, setParticles] = React.useState<Array<{ id: number; x: number; y: number }>>([]);
  const happyTimerRef = React.useRef<number | undefined>(undefined);

  // Parallax offsets
  const [offsets, setOffsets] = React.useState({ x: 0, y: 0, rot: 0 });

  const poke = (e: React.MouseEvent) => {
    setIsTransformed((prev) => !prev);
    setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    setBubbleOpen(true);
    setHappy(true);

    // Spawn heart/gem burst particles
    const rect = e.currentTarget.getBoundingClientRect();
    const newParticles = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 80,
      y: -Math.random() * 60 - 20,
    }));
    setParticles((prev) => [...prev.slice(-8), ...newParticles]);

    window.clearTimeout(happyTimerRef.current);
    happyTimerRef.current = window.setTimeout(() => setHappy(false), 2400);
  };

  React.useEffect(() => {
    return () => window.clearTimeout(happyTimerRef.current);
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    const mascot = mascotRef.current;
    if (!root || !mascot) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = mq.matches;
    const onMq = () => {
      still = mq.matches;
    };
    mq.addEventListener("change", onMq);

    let px = 0;
    let py = 0;
    let lastMove = -1e9;
    let gx = 0;
    let gy = 0;
    let prev = performance.now();
    let raf = 0;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      lastMove = performance.now();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;

      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const r = mascot.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;

      let tx = 0;
      let ty = 0;
      const idle = now - lastMove > 3000;

      if (!idle) {
        const reach = Math.max(window.innerWidth, window.innerHeight);
        const rawX = (px - cx) / (reach * 0.35);
        const rawY = (py - cy) / (reach * 0.35);
        tx = rawX / Math.sqrt(1 + rawX * rawX);
        ty = rawY / Math.sqrt(1 + rawY * rawY);
      } else if (!still) {
        const t = now / 1000;
        tx = Math.sin(t * 0.55) * 0.3;
        ty = Math.cos(t * 0.42) * 0.2;
      }

      const rate = still ? 24 : 6;
      gx = gx + (tx - gx) * (1 - Math.exp(-rate * dt));
      gy = gy + (ty - gy) * (1 - Math.exp(-rate * dt));

      const breathe = still ? 0 : Math.sin(now / 580) * 4;

      setOffsets({
        x: gx * 24,
        y: gy * 16 + breathe,
        rot: gx * 7,
      });
    };

    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      prev = performance.now();
    });
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);

  const headlineLetters = Array.from("JzProxy Lua Script");

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative w-full overflow-hidden pb-12 pt-6 sm:pb-20 sm:pt-10"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-40 dark:opacity-25">
        <div className="h-[28rem] w-[28rem] rounded-full bg-sky-400/20 blur-[120px] dark:bg-sky-500/15" />
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Column: Kinetic Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-col gap-6"
        >
          <div>
            <h1 className="text-pretty text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-100">
              <span className="block">
                {headlineLetters.map((char, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ y: -8, rotate: index % 2 === 0 ? 5 : -5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 450, damping: 12 }}
                    className="inline-block cursor-default select-none transition-colors hover:text-sky-500 dark:hover:text-sky-400"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
              <span className="mt-1 block text-sky-500 dark:text-sky-400">
                Bothax CreativePS
              </span>
            </h1>

            {/* Official JzProxy Banner */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <Image
                src="/banner/JzProxy_Banner.png"
                alt="JzProxy Bothax CreativePS Banner"
                width={1200}
                height={514}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="h-auto w-full object-contain"
                priority
              />
            </div>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
              Script Proxy Growtopia paling lengkap khusus server{" "}
              <Link
                href={siteConfig.creativePsUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-sky-600 underline decoration-sky-400/40 underline-offset-4 transition hover:text-sky-500 dark:text-sky-400"
              >
                CreativePS.eu
              </Link>
              . Nikmati automasi drop lock, roulette casino spins, auto surgery, dan teleport instan
              yang ringan serta aman untuk Bothax Android dan PC.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-3.5">
            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="#price"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                See Pricing & Payment
                <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.96 }}>
              <Link
                href={siteConfig.creativePsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white/90 px-6 text-sm font-semibold text-zinc-800 backdrop-blur-sm transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-zinc-750 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                Visit CreativePS
              </Link>
            </motion.div>
          </div>

          {/* Supported platform badges */}
          <div className="flex flex-wrap gap-2.5 pt-2 text-xs sm:text-sm">
            {siteConfig.supportPlatforms.map((platform) => (
              <motion.div
                key={platform}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-white/80 px-3.5 py-1.5 font-medium text-zinc-700 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400"
                />
                {platform}
              </motion.div>
            ))}
            <motion.div
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 font-medium text-emerald-700 shadow-sm dark:border-emerald-500/30 dark:text-emerald-300"
            >
              <FontAwesomeIcon
                icon={faShieldHalved}
                className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400"
              />
              CreativePS Only
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Dynamic Interactive Mascot Stage */}
        <div className="relative flex flex-col items-center justify-center py-6">
          {/* Orbiting Items: BGL, CBLACK, CWL, GLOBE (GPU-Accelerated & Lightweight) */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute h-72 w-72 sm:h-80 sm:w-80"
          >
            {/* Top (0°): BGL */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/cbgl.png"
                  alt="Orbiting BGL"
                  width={24}
                  height={24}
                  className="pixelated"
                />
              </motion.div>
            </div>

            {/* Right (90°): CBLACK */}
            <div className="absolute top-1/2 -right-3 -translate-y-1/2">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/cblack.png"
                  alt="Orbiting CBLACK"
                  width={24}
                  height={24}
                  className="pixelated"
                />
              </motion.div>
            </div>

            {/* Bottom (180°): CWL */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/cwl.png"
                  alt="Orbiting CWL"
                  width={24}
                  height={24}
                  className="pixelated"
                />
              </motion.div>
            </div>

            {/* Left (270°): GLOBE */}
            <div className="absolute top-1/2 -left-3 -translate-y-1/2">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/globe.png"
                  alt="Orbiting Globe"
                  width={24}
                  height={24}
                  className="pixelated"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Speech Bubble with Growtopia Dialog Theme */}
          <AnimatePresence mode="wait">
            {bubbleOpen && (
              <motion.div
                key={greetingIndex}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="font-dialog-custom relative z-20 mb-4 max-w-sm rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] p-3.5 text-white shadow-[4px_4px_0_#000]"
                data-ui="gt-dialog"
              >
                <div className="flex items-start gap-2.5">
                  <FontAwesomeIcon
                    icon={faCommentDots}
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-300 drop-shadow-[1px_1px_0_#000]"
                  />
                  <div>
                    <p className="text-sm leading-relaxed drop-shadow-[2px_2px_0_#000]">
                      {GREETINGS[greetingIndex]}
                    </p>
                  </div>
                </div>
                {/* Growtopia Speech Pointer Arrow */}
                <div className="absolute -bottom-3 left-1/2 h-0 w-0 -translate-x-1/2 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#6da2ad]" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Click Burst Particles */}
          <AnimatePresence>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 1, x: p.x, y: 0, scale: 0.6 }}
                animate={{ opacity: 0, x: p.x * 1.8, y: p.y * 1.5, scale: 1.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="pointer-events-none absolute z-30"
              >
                <FontAwesomeIcon
                  icon={p.id % 2 === 0 ? faHeart : faStar}
                  className={`h-4 w-4 ${p.id % 2 === 0 ? "text-rose-500" : "text-amber-400"}`}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Character Interactive Button with Physics */}
          <motion.button
            ref={mascotRef}
            type="button"
            onClick={poke}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            className={`group relative cursor-pointer select-none border-none bg-transparent p-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
              happy ? "animate-panel-pulse" : ""
            }`}
            aria-label="Klik maskot untuk interaksi dan tips JzProxy"
            title="Klik saya untuk tips JzProxy!"
          >
            {/* Character Sprite Container with Parallax math & Flying State */}
            <motion.div
              className="relative transition-transform duration-75 ease-out"
              animate={
                isTransformed
                  ? { y: [-12, -26, -12], rotate: [-2, 2, -2] }
                  : happy
                    ? { y: [-6, 0, -4, 0], rotate: [-2, 2, -1, 0] }
                    : {}
              }
              transition={
                isTransformed
                  ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                  : {}
              }
              style={{
                transform: `translate(${offsets.x}px, ${offsets.y}px) rotate(${offsets.rot}deg)`,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isTransformed ? "transformed" : "normal"}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <Image
                    src={isTransformed ? "/mascot/mascot_transform.png" : "/mascot/mascot.png"}
                    alt="JzProxy Official Growtopia Mascot"
                    width={360}
                    height={320}
                    priority
                    className="pixelated h-auto w-72 object-contain transition duration-200 group-hover:scale-105 sm:w-80"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.button>

          <p className="mt-2 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {isTransformed
              ? "Mode terbang aktif! Klik lagi untuk mode normal."
              : "Klik maskot untuk bertransformasi & terbang!"}
          </p>
        </div>
      </div>
    </section>
  );
}
