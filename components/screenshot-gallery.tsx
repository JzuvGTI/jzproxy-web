"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faExpand,
  faXmark,
  faChevronLeft,
  faChevronRight,
  faSliders,
  faKeyboard,
} from "@fortawesome/free-solid-svg-icons";

import { siteConfig } from "@/data/site";

const screenshots = [
  {
    src: "/screenshot/jzproxy-main-dialog.png",
    title: "JzProxy Main Dialog",
    subtitle: "Tampilan Utama Dialog In-Game",
    icon: "/cblack.png",
    shortcut: "/proxy atau /menu",
    description:
      "Halaman utama JzProxy dengan dialog modern dan elegant sebagai pusat kendali seluruh utility, drop, dan casino Bothax.",
    highlights: [
      "Tombol navigasi cepat untuk semua kategori script",
      "Status koneksi dan auto-relog terintegrasi",
      "UI dialog retro Growtopia yang responsif di PC maupun Android",
    ],
  },
  {
    src: "/screenshot/jzproxy-setrbt.png",
    title: "Rainbow Text Settings",
    subtitle: "Pengaturan Efek Teks Pelangi",
    icon: "/Book.png",
    shortcut: "/setrbt",
    description:
      "Command /setrbt untuk mengatur warna-warni text chat setiap kali mengetik pesan di in-game tanpa perlu format manual.",
    highlights: [
      "Pilihan preset warna gradasi pelangi otomatis",
      "Toggle on/off instan via /rbt",
      "Mendukung emoji chat spesial Growtopia",
    ],
  },
  {
    src: "/screenshot/jzproxy-teleport-settings.png",
    title: "Teleport Settings",
    subtitle: "Navigasi Posisi Instan",
    icon: "/wrench.png",
    shortcut: "/tpset atau /tp",
    description:
      "Teleport setting untuk berpindah ke lokasi koordinat X,Y yang di-klik tanpa harus berjalan manual melewati rintangan.",
    highlights: [
      "Click-to-teleport instan ke posisi mouse/sentuhan",
      "Visual display grid koordinat dunia",
      "Pencegah deteksi anti-cheat server CreativePS",
    ],
  },
];

export function ScreenshotGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // 3D Tilt spring physics on stage hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 300,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 300,
    damping: 25,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const active = screenshots[activeIndex];

  return (
    <motion.section
      id="screenshots"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      className="w-full"
    >
      <div className="flex flex-col gap-6">
        <div className="max-w-4xl">
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Showcase In-Game JzProxy
          </h2>
          <p className="mt-3 text-base font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
            Panggung interaktif showcase antarmuka JzProxy di CreativePS. Arahkan mouse untuk merasakan efek
            tilt 3D, pilih tab di bawah untuk melihat menu lain, atau klik untuk memperbesar ke layar penuh.
          </p>
        </div>

        {/* Dock Tab Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {screenshots.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`font-dialog-custom inline-flex items-center gap-2 rounded-xl border-[3px] px-3.5 py-2 text-xs font-semibold shadow-[2px_2px_0_#000] transition-colors duration-150 sm:text-sm ${
                activeIndex === index
                  ? "border-[#adf4ff] bg-[#305b75] text-[#adf4ff] ring-2 ring-[#adf4ff]/50"
                  : "border-[#6da2ad] bg-[#274b61] text-[#d7edf4] hover:bg-[#305b75]"
              }`}
              data-ui="gt-dialog"
            >
              <Image
                src={item.icon}
                alt=""
                width={16}
                height={16}
                className="pixelated h-4 w-4 object-contain drop-shadow-[1px_1px_0_#000]"
              />
              <span className="drop-shadow-[1px_1px_0_#000]">{item.title}</span>
            </button>
          ))}
        </div>

        {/* Interactive Main Showcase Station */}
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          {/* Main Stage Viewport with 3D Tilt */}
          <div
            className="perspective-[1000px] relative"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="font-dialog-custom relative overflow-hidden rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[4px_4px_0_#000]"
              data-ui="gt-dialog"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-[#6da2ad]/40 px-4 py-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Image
                    src={active.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="pixelated h-4 w-4 object-contain drop-shadow-[1px_1px_0_#000]"
                  />
                  <span className="truncate text-sm font-semibold text-[#19b9ff] drop-shadow-[2px_2px_0_#000] sm:text-base">
                    {active.title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#6da2ad] bg-[#274b61] text-xs text-white hover:bg-[#223f51]"
                    aria-label="Previous slide"
                  >
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-3" />
                  </button>
                  <span className="text-xs text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                    {activeIndex + 1}/{screenshots.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#6da2ad] bg-[#274b61] text-xs text-white hover:bg-[#223f51]"
                    aria-label="Next slide"
                  >
                    <FontAwesomeIcon icon={faChevronRight} className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded border border-[#6da2ad] bg-[#274b61] text-xs text-[#adf4ff] hover:bg-[#223f51]"
                    title="Fullscreen zoom"
                    aria-label="Fullscreen zoom"
                  >
                    <FontAwesomeIcon icon={faExpand} className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Viewport Image Display */}
              <div
                className="group relative cursor-zoom-in bg-[#223f51] p-3 sm:p-4"
                onClick={() => setLightboxOpen(true)}
              >
                <div className="overflow-hidden rounded-lg border-[3px] border-[#7db9c5] bg-[#1a3241]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.src}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="relative aspect-[16/10.5] w-full"
                    >
                      <Image
                        src={active.src}
                        alt={active.title}
                        fill
                        priority
                        className="object-cover transition duration-300 group-hover:scale-[1.02]"
                        sizes="(min-width: 1024px) 700px, 100vw"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="mt-2 text-center text-xs text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                  Klik gambar untuk melihat preview penuh (Fullscreen)
                </p>
              </div>
            </motion.div>
          </div>

          {/* Dynamic Feature Inspector Panel */}
          <div
            className="font-dialog-custom rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#274b61] p-4 text-white shadow-[4px_4px_0_#000] sm:p-5"
            data-ui="gt-dialog"
          >
            <div className="flex items-center gap-2 border-b border-[#6da2ad]/40 pb-3">
              <FontAwesomeIcon icon={faSliders} className="h-4 w-4 text-[#19b9ff] drop-shadow-[1px_1px_0_#000]" />
              <h3 className="text-base font-semibold text-[#19b9ff] drop-shadow-[2px_2px_0_#000] sm:text-lg">
                Fitur & Spesifikasi
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                  Nama Fitur
                </p>
                <p className="mt-1 text-base font-semibold text-[#49fc00] drop-shadow-[2px_2px_0_#000]">
                  {active.title}
                </p>
                <p className="mt-0.5 text-xs text-[#e6e6e6] drop-shadow-[1px_1px_0_#000]">
                  {active.subtitle}
                </p>
              </div>

              <div className="rounded-lg border-[2px] border-[#6da2ad] bg-[#223f51] p-2.5 shadow-[2px_2px_0_#000]">
                <div className="flex items-center gap-2 text-xs">
                  <FontAwesomeIcon icon={faKeyboard} className="h-3 w-3 text-[#ffee7d]" />
                  <span className="text-[#ffee7d] drop-shadow-[1px_1px_0_#000]">Shortcut In-Game:</span>
                  <span className="font-semibold text-white drop-shadow-[1px_1px_0_#000]">
                    {active.shortcut}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                  Keterangan
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#f5fbff] drop-shadow-[1px_1px_0_#000]">
                  {active.description}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                  Highlight Kemampuan:
                </p>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm">
                  {active.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#49fc00] drop-shadow-[1px_1px_0_#000]">•</span>
                      <span className="text-[#e6e6e6] drop-shadow-[1px_1px_0_#000]">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 sm:p-6"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="font-dialog-custom relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[1rem] border-[4px] border-[#6da2ad] bg-[#305b75] text-white shadow-[6px_6px_0_#000]"
              data-ui="gt-dialog"
            >
              <div className="flex items-center justify-between border-b border-[#6da2ad]/40 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <Image
                    src={active.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="pixelated h-5 w-5 object-contain"
                  />
                  <h3 className="text-base font-semibold text-[#19b9ff] drop-shadow-[2px_2px_0_#000] sm:text-xl">
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#6da2ad] bg-[#274b61] text-white transition hover:bg-[#223f51]"
                  aria-label="Close fullscreen modal"
                >
                  <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 bg-[#223f51] sm:p-6">
                <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-lg border-[3px] border-[#7db9c5]">
                  <Image
                    src={active.src}
                    alt={active.title}
                    fill
                    className="object-contain"
                    sizes="100vw"
                  />
                </div>
                <p className="mt-3 text-center text-sm text-[#d7edf4] drop-shadow-[1px_1px_0_#000]">
                  {active.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
