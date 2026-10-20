"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faBolt,
  faImages,
  faTag,
  faNewspaper,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";

import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";

const desktopNavItems = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#screenshots", label: "Showcase" },
  { href: "#price", label: "Pricing" },
  { href: "#discord", label: "Discord" },
];

const mobileNavItems = [
  { href: "#home", label: "Home", icon: faHouse },
  { href: "#features", label: "Features", icon: faBolt },
  { href: "#screenshots", label: "Showcase", icon: faImages },
  { href: "#price", label: "Pricing", icon: faTag },
  { href: "#discord", label: "Discord", icon: faDiscord },
];

type SiteHeaderProps = {
  onOpenNews: () => void;
};

export function SiteHeader({ onOpenNews }: SiteHeaderProps) {
  const [activeTab, setActiveTab] = useState("#home");

  // Sync active section based on hash or scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["discord", "price", "screenshots", "features", "home"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveTab(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ==============================================================
          TOP HEADER (Edge-to-Edge Sleek Modern Navbar)
          ============================================================== */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Left: Brand Identity & Logo */}
          <Link
            href="#home"
            onClick={() => setActiveTab("#home")}
            className="group flex items-center gap-3 rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <motion.div
              whileHover={{ rotate: [0, -6, 6, 0], scale: 1.06 }}
              transition={{ duration: 0.35 }}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-1.5 shadow-sm transition-colors dark:border-zinc-700/80 dark:bg-zinc-900"
            >
              <Image
                src="/JzScript_Logo.png"
                alt="JzProxy Logo"
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
            </motion.div>
            <span className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white">
              JzProxy
            </span>
          </Link>

          {/* Center (Desktop Only): Kinetic Nav Links */}
          <nav
            aria-label="Desktop primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {desktopNavItems.map((item) => {
              const isActive = activeTab === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveTab(item.href)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  <RandomLetterSwap label={item.label} />
                  {isActive && (
                    <motion.div
                      layoutId="active-desktop-nav-dot"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-sky-500 dark:bg-sky-400"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions (Theme Toggle, News Trigger, CreativePS) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* CreativePS Badge Button (Active on Desktop & Mobile) */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Link
                href={siteConfig.creativePsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 text-xs font-semibold text-sky-600 transition hover:bg-sky-500/20 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-400 dark:hover:bg-sky-400/20"
                title="Kunjungi CreativePS.eu"
              >
                <span>CreativePS</span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-2.5 w-2.5 opacity-70" />
              </Link>
            </motion.div>

            {/* News Update Trigger Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onOpenNews}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-zinc-100/90 px-3 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-zinc-750 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-800"
              aria-label="Buka dialog berita update"
            >
              <FontAwesomeIcon
                icon={faNewspaper}
                className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400"
              />
              <span className="hidden sm:inline">News</span>
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-500" />
              </span>
            </motion.button>

            {/* Circular Paper Sheet Reveal Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* ==============================================================
          MOBILE BOTTOM APP BAR (Modern App Tab Bar / Dock)
          Buttons: Home, Features, Showcase, Pricing, Discord
          ============================================================== */}
      <nav
        aria-label="Mobile Bottom App Navigation"
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200/90 bg-white/95 px-3 py-1.5 backdrop-blur-2xl transition-colors dark:border-zinc-800/90 dark:bg-zinc-950/95 lg:hidden shadow-[0_-4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_30px_rgba(0,0,0,0.6)]"
      >
        <div className="mx-auto flex max-w-md items-center justify-around">
          {mobileNavItems.map((item) => {
            const isActive = activeTab === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveTab(item.href)}
                className="group relative flex flex-1 flex-col items-center justify-center py-1 transition focus-visible:outline-none"
              >
                <motion.div
                  whileTap={{ scale: 0.85 }}
                  className={`relative flex flex-col items-center justify-center transition-colors ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  {/* Active Indicator Backdrop Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="active-mobile-pill"
                      className="absolute -inset-x-3 -inset-y-1 rounded-xl bg-sky-500/15 dark:bg-sky-400/15"
                      transition={{ type: "spring", stiffness: 450, damping: 30 }}
                    />
                  )}

                  <FontAwesomeIcon
                    icon={item.icon}
                    className={`relative z-10 h-4 w-4 transition-transform ${
                      isActive ? "scale-110" : "scale-100 opacity-80"
                    }`}
                  />
                  <span
                    className={`relative z-10 mt-1 text-[10px] tracking-tight ${
                      isActive ? "font-bold" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
