import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleCheck,
  faShieldHalved,
  faWandSparkles,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site";

const heroMeta = [
  {
    label: "Server Scope",
    value: "CreativePS.eu only",
  },
  {
    label: "Runtime",
    value: "Bothax Android / Bothax PC",
  },
  {
    label: "Theme",
    value: "JzProxy official banner",
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      className="section-shell overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-10"
    >
      <div className="flex flex-col gap-8">
        <div className="max-w-4xl">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-zinc-300 sm:rounded-full sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <FontAwesomeIcon
              icon={faWandSparkles}
              className="h-3.5 w-3.5 text-blue-300"
            />
            <span className="sm:hidden">Official Banner</span>
            <span className="hidden sm:inline">Official JzProxy Banner</span>
            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-1 text-[0.62rem] tracking-[0.14em] text-zinc-200 sm:text-[0.68rem]">
              CreativePS
            </span>
            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-1 text-[0.62rem] tracking-[0.14em] text-zinc-200 sm:text-[0.68rem]">
              Bothax
            </span>
          </div>

          <h1 className="mt-6 max-w-5xl text-pretty text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
            JzProxy Lua Script Bothax
          </h1>

          <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-zinc-800 bg-zinc-950/88">
            <div className="p-3 sm:p-4">
              <div className="overflow-hidden rounded-[1.2rem] border border-zinc-800 bg-zinc-900">
                <Image
                  src="/JzBanner.png"
                  alt="Official JzProxy banner"
                  width={1024}
                  height={256}
                  priority
                  sizes="(min-width: 1280px) 1120px, (min-width: 1024px) calc(100vw - 112px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          <p className="mt-6 max-w-4xl text-base leading-8 text-zinc-400 sm:text-lg">
            JzProxy dibuat khusus untuk game Growtopia pada server{" "}
            <Link
              href={siteConfig.creativePsUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-300 transition hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              CreativePS.eu
            </Link>
            . Section utama sekarang difokuskan ke banner resmi JzProxy agar
            tampilannya lebih kuat, lebih khas, dan tidak lagi ketutup oleh
            snapshot card lama. JzProxy adalah Script Proxy Growtopia
            CreativePS yang dimana script tersebut mempermudah saat bermain
            Growtopia pada saat dropping item atau spin roullete dan memiliki
            shortcut shortcut yang mempermudah anda bermain CreativePS.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#price"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 text-sm font-semibold text-white transition hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              See Price and Payment
              <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
            </Link>
            <Link
              href={siteConfig.creativePsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Visit CreativePS
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            {siteConfig.supportPlatforms.map((platform) => (
              <div
                key={platform}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-zinc-300"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="h-4 w-4 text-blue-300"
                />
                {platform}
              </div>
            ))}
            <div className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-zinc-300">
              <FontAwesomeIcon
                icon={faShieldHalved}
                className="h-4 w-4 text-emerald-400"
              />
              CreativePS-only Scope
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {heroMeta.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4"
            >
              <p className="font-mono-custom text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                {item.label}
              </p>
              <p className="mt-2 text-sm font-semibold text-zinc-100 sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
