"use client";

import { useRef, useEffect, useState, MouseEvent } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faSignal,
  faUsers,
  faCreditCard,
  faWaveSquare,
} from "@fortawesome/free-solid-svg-icons";

import { paymentMethods } from "@/data/payments";
import { formatCount } from "@/lib/format";
import type { DiscordStatsResponse } from "@/data/types";

type StatsStripProps = {
  allowedCount: number | null;
  discordStats: DiscordStatsResponse;
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

type Ripple = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
};

// Interactive Playable Network Mesh Canvas Component
function NetworkCanvas({ accentColor }: { accentColor: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // Initialize network nodes
    const nodeCount = 18;
    const nodes: Node[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: Math.random() * 2 + 1.5,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Check current theme mode for high-contrast node line colors
      const isDark = document.documentElement.classList.contains("dark");
      const baseNodeColor = isDark ? accentColor : "#0284c7"; // Sky 600 in light mode
      const baseLineColor = isDark ? "rgba(56, 189, 248, " : "rgba(2, 132, 199, ";

      // Update and draw ripples from clicks
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius += 3.5;
        r.opacity *= 0.94;

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${r.opacity})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        if (r.opacity < 0.05 || r.radius > r.maxRadius) {
          ripplesRef.current.splice(i, 1);
        }
      }

      // Update nodes position & mouse attraction
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        // Bounce on boundaries
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Attract toward mouse if mouse inside card
        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const dx = mouseRef.current.x - n.x;
          const dy = mouseRef.current.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 0) {
            const force = (120 - dist) / 120;
            n.x += (dx / dist) * force * 1.5;
            n.y += (dy / dist) * force * 1.5;
          }
        }

        // Draw node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = baseNodeColor;
        ctx.fill();
      }

      // Draw connecting mesh lines between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < 85) {
            const alpha = (1 - dist / 85) * (isDark ? 0.35 : 0.22);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `${baseLineColor}${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [accentColor]);

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: null, y: null };
  };

  const handleClick = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ripplesRef.current.push({
      x,
      y,
      radius: 5,
      maxRadius: 180,
      opacity: 0.9,
    });
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="pointer-events-auto absolute inset-0 h-full w-full opacity-65 transition-opacity group-hover:opacity-100"
    />
  );
}

export function StatsStrip({ allowedCount, discordStats }: StatsStripProps) {
  const readyPaymentCount = paymentMethods.filter(
    (payment) => payment.status === "ready",
  ).length;

  // Kinetic count bounce controls
  const controls1 = useAnimationControls();
  const controls2 = useAnimationControls();
  const controls3 = useAnimationControls();

  const handleCardClick = (controls: typeof controls1) => {
    controls.start({
      scale: [1, 1.15, 0.95, 1],
      transition: { duration: 0.45, ease: "easeOut" },
    });
  };

  return (
    <section className="w-full">
      {/* Statistic & Information Header */}
      <div className="mb-4 flex items-center gap-2 px-1">
        <FontAwesomeIcon icon={faWaveSquare} className="h-4 w-4 text-sky-500" />
        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
          Statistic & Infomation JzProxy
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {/* ==============================================================
            CARD 1: Total User Proxy (Mesh Node Telemetry)
            ============================================================== */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          whileHover={{ y: -4 }}
          onClick={() => handleCardClick(controls1)}
          className="group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:border-sky-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-sky-500/50"
        >
          {/* Interactive Background Canvas */}
          <NetworkCanvas accentColor="#38bdf8" />

          {/* Foreground Content */}
          <div className="pointer-events-none relative z-10">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600 shadow-sm transition-transform group-hover:scale-105 dark:border-sky-900/40 dark:bg-sky-950/40 dark:text-sky-400">
                <FontAwesomeIcon icon={faUsers} className="h-5 w-5" />
              </div>
              <span className="rounded-lg border border-sky-200/80 bg-sky-50/80 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:border-sky-800/80 dark:bg-sky-950/60 dark:text-sky-300">
                Live Allowlist
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Total User Proxy
            </p>

            <motion.p
              animate={controls1}
              className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
            >
              {formatCount(allowedCount)}
            </motion.p>

            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Jumlah pemain terdaftar yang diverifikasi langsung dari berkas <span className="font-semibold text-zinc-900 dark:text-zinc-100">allow.lua</span> di GitHub.
            </p>
          </div>
        </motion.article>

        {/* ==============================================================
            CARD 2: Total Discord Member (Radio Signal Uplink)
            ============================================================== */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          whileHover={{ y: -4 }}
          onClick={() => handleCardClick(controls2)}
          className="group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:border-blue-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-blue-500/50"
        >
          {/* Interactive Background Canvas */}
          <NetworkCanvas accentColor="#60a5fa" />

          {/* Foreground Content */}
          <div className="pointer-events-none relative z-10">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm transition-transform group-hover:scale-105 dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-400">
                <FontAwesomeIcon icon={faSignal} className="h-5 w-5" />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                <FontAwesomeIcon
                  icon={faCircle}
                  className={`h-2 w-2 ${
                    discordStats.status === "ok"
                      ? "text-emerald-500"
                      : "text-amber-500"
                  }`}
                />
                <span>{discordStats.status}</span>
              </div>
            </div>

            <p className="mt-5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Total Discord Member
            </p>

            <motion.p
              animate={controls2}
              className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
            >
              {formatCount(discordStats.memberCount)}
            </motion.p>

            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Anggota aktif komunitas Discord resmi JzProxy untuk pembaruan script dan diskusi.
            </p>
          </div>
        </motion.article>

        {/* ==============================================================
            CARD 3: Ready Payment (Gateway Vault Circuit)
            ============================================================== */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          whileHover={{ y: -4 }}
          onClick={() => handleCardClick(controls3)}
          className="group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:border-emerald-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-emerald-500/50"
        >
          {/* Interactive Background Canvas */}
          <NetworkCanvas accentColor="#34d399" />

          {/* Foreground Content */}
          <div className="pointer-events-none relative z-10">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 shadow-sm transition-transform group-hover:scale-105 dark:border-emerald-900/40 dark:bg-emerald-950/40 dark:text-emerald-400">
                <FontAwesomeIcon icon={faCreditCard} className="h-5 w-5" />
              </div>
              <span className="inline-flex items-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                Ready to Process
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Metode Pembayaran
            </p>

            <motion.p
              animate={controls3}
              className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
            >
              {readyPaymentCount}/{paymentMethods.length}
            </motion.p>

            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Jalur pembayaran siap pakai (CPS, QRIS, Bank, E-Wallet) dengan konfirmasi cepat.
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
