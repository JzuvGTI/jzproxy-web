"use client";

import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBarsStaggered,
  faNewspaper,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#screenshots", label: "Screenshots" },
  { href: "#price", label: "Price" },
  { href: "#discord", label: "Discord" },
];

type SiteHeaderProps = {
  onOpenNews: () => void;
};

export function SiteHeader({ onOpenNews }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="pointer-events-none sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="pointer-events-auto rounded-2xl border border-zinc-800 bg-zinc-950/85 px-4 py-3 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="#home"
              className="group flex min-w-0 items-center gap-3 rounded-lg pr-3 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span className="rounded-xl border border-zinc-700 bg-zinc-900 p-2">
                <Image
                  src="/JzScript_Logo.png"
                  alt="JzScript logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 object-contain"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                  {siteConfig.productLabel}
                </span>
                <span className="block truncate text-base font-semibold text-zinc-100 sm:text-lg">
                  {siteConfig.shortName}
                </span>
              </span>
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 lg:flex"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={onOpenNews}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FontAwesomeIcon
                  icon={faNewspaper}
                  className="h-4 w-4 text-blue-300"
                />
                News
              </button>
              <Link
                href={siteConfig.creativePsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Visit CreativePS
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <FontAwesomeIcon
                icon={menuOpen ? faXmark : faBarsStaggered}
                className="h-5 w-5"
              />
            </button>
          </div>

          <div
            id="mobile-nav"
            className={`overflow-hidden transition-[max-height,opacity,padding] duration-300 ease-out lg:hidden ${
              menuOpen
                ? "max-h-[26rem] opacity-100 pt-4"
                : "max-h-0 opacity-0 pt-0"
            }`}
          >
            <nav aria-label="Mobile primary" className="grid gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenNews();
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                News Update
              </button>
              <Link
                href={siteConfig.creativePsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Visit CreativePS
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
