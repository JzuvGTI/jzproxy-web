"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faTags,
  faArrowRight,
  faShieldHalved,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";

import { SectionHeading } from "@/components/section-heading";
import { paymentMethods } from "@/data/payments";
import { siteConfig } from "@/data/site";

const paymentDetails: Record<string, { desc: string; perk: string }> = {
  bgl: {
    desc: "Pembayaran langsung di dalam game CreativePS menggunakan Blue Gem Lock (BGL).",
    perk: "In-game Trade Langsung",
  },
  qris: {
    desc: "Scan QRIS otomatis mendukung semua m-banking (BCA, Mandiri, BRI, BNI) dan seluruh e-wallet nasional.",
    perk: "Konfirmasi Instan 24/7",
  },
  dana: {
    desc: "Transfer cepat via aplikasi DANA ke akun merchant terverifikasi dengan verifikasi instan.",
    perk: "Bebas Biaya Admin",
  },
  gopay: {
    desc: "Pembayaran satu klik via GoPay langsung dari smartphone kamu.",
    perk: "Proses Cepat 1 Detik",
  },
  shopeepay: {
    desc: "Gunakan saldo ShopeePay atau SPayLater untuk aktivasi script JzProxy.",
    perk: "Support SPayLater",
  },
  bca: {
    desc: "Transfer antar bank via Bank Central Asia (BCA) dengan mutasi otomatis.",
    perk: "Verifikasi Otomatis",
  },
  jago: {
    desc: "Transfer via Bank Jago / Jago Syariah bebas biaya transfer ke semua bank.",
    perk: "Bebas Biaya Transfer",
  },
};

export function PaymentGrid() {
  const [currency, setCurrency] = useState<"idr" | "cps">("idr");
  const [selectedMethodId, setSelectedMethodId] = useState<string>("qris");

  const discordUrl =
    siteConfig.discordInviteUrl ?? siteConfig.socialLinks.discord ?? "https://discord.gg";

  const activeMethod =
    paymentMethods.find((p) => p.id === selectedMethodId) ?? paymentMethods[0];
  const activeDetail = paymentDetails[activeMethod.id] ?? paymentDetails.qris;

  return (
    <motion.section
      id="price"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      className="w-full"
    >
      <SectionHeading
        title="Harga Resmi & Metode Pembayaran"
        description="Satu harga tetap, akses seumur hidup. Seluruh saluran pembayaran siap diproses dengan konfirmasi cepat."
      />

      {/* ==============================================================
          UNIFIED INTERACTIVE PAYMENT & DISCOUNT TERMINAL
          ============================================================== */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-900">
        
        {/* Top Bar: Interactive Currency Toggle & Price Highlight */}
        <div className="flex flex-col gap-6 border-b border-zinc-200 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <FontAwesomeIcon icon={faCircle} className="h-2 w-2 animate-pulse text-emerald-500" />
                Seluruh Metode Siap Diproses (Ready)
              </span>
            </div>

            {/* Currency Price Switcher */}
            <div className="mt-4 flex items-baseline gap-3">
              <AnimatePresence mode="wait">
                {currency === "idr" ? (
                  <motion.div
                    key="idr-price"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-baseline gap-2"
                  >
                    <span className="text-4xl font-black tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
                      Rp 35.000
                    </span>
                    <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                      / Akun Permanen
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="cps-price"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-3"
                  >
                    <Image
                      src="/cbgl.png"
                      alt="CBGL"
                      width={38}
                      height={38}
                      className="pixelated h-9 w-9 object-contain"
                    />
                    <span className="text-4xl font-black tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
                      35 CPS <span className="text-2xl font-normal text-sky-500">/ BGL</span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Akses script lengkap, pembaruan otomatis tanpa biaya langganan bulanan.
            </p>
          </div>

          {/* Interactive Currency Switch Buttons */}
          <div className="inline-flex rounded-2xl border border-zinc-200 bg-zinc-100 p-1.5 dark:border-zinc-700 dark:bg-zinc-800">
            <button
              type="button"
              onClick={() => setCurrency("idr")}
              className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                currency === "idr"
                  ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              Rupiah (IDR)
            </button>
            <button
              type="button"
              onClick={() => setCurrency("cps")}
              className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                currency === "cps"
                  ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              In-Game BGL
            </button>
          </div>
        </div>

        {/* Middle: Interactive Payment Dock */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
              Pilih Saluran Pembayaran (Klik untuk detail):
            </span>
            <span className="hidden text-xs font-medium text-zinc-500 sm:inline dark:text-zinc-400">
              {paymentMethods.length} Jalur Aktif
            </span>
          </div>

          {/* Interactive Payment Method Badges */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {paymentMethods.map((payment) => {
              const isSelected = selectedMethodId === payment.id;
              return (
                <motion.button
                  key={payment.id}
                  type="button"
                  onClick={() => setSelectedMethodId(payment.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex flex-col items-center justify-center rounded-2xl border p-3.5 transition-all ${
                    isSelected
                      ? "border-sky-500 bg-sky-50/80 ring-2 ring-sky-400/40 dark:border-sky-400 dark:bg-sky-950/40"
                      : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-800/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
                  }`}
                >
                  <div className="flex h-9 w-full items-center justify-center">
                    <Image
                      src={payment.logoSrc}
                      alt={payment.name}
                      width={64}
                      height={28}
                      className="max-h-7 w-auto object-contain"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span
                      className={`text-[11px] font-bold ${
                        isSelected
                          ? "text-sky-700 dark:text-sky-300"
                          : "text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      {payment.name}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Dynamic Payment Inspector Box */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/40">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                <FontAwesomeIcon icon={faShieldHalved} className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900 dark:text-white">
                  {activeMethod.name}
                </p>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {activeDetail.desc}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <FontAwesomeIcon icon={faBolt} className="h-3 w-3" />
              {activeDetail.perk}
            </span>
          </div>
        </div>

        {/* ==============================================================
            BOTTOM SECTION: EXCLUSIVE VIP DISCOUNT TICKET (DISCORD)
            ============================================================== */}
        <div className="border-t border-zinc-200 bg-zinc-50/80 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950/60">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#5865F2]/10 text-[#5865F2] dark:bg-[#5865F2]/20">
                <FontAwesomeIcon icon={faTags} className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    Special Offer
                  </span>
                  <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Promo Komunitas
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">
                  Mau Dapatkan Potongan Harga / Diskon?
                </h3>
                <p className="mt-1 max-w-xl text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Join server Discord resmi JzProxy sekarang untuk klaim kupon diskon eksklusif member, voucher promo, dan giveaway rutin!
                </p>
              </div>
            </div>

            {/* Get Discount Button (Directs to Discord) */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="shrink-0">
              <Link
                href={discordUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-2xl bg-[#5865F2] px-7 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#4752c4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5865F2]/40"
              >
                <FontAwesomeIcon icon={faDiscord} className="h-5 w-5" />
                <span>Get Discount (Join Discord)</span>
                <FontAwesomeIcon icon={faArrowRight} className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
