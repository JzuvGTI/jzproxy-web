import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";
import { paymentMethods } from "@/data/payments";
import { siteConfig } from "@/data/site";

export function PaymentGrid() {
  return (
    <section id="price" className="section-shell px-5 py-7 sm:px-8 sm:py-8">
      <SectionHeading
        eyebrow="Price Proxy"
        title="Satu paket, satu harga, dengan panel pembayaran yang jelas."
        description="Fokus harga dibuat langsung terbaca. Setiap metode payment memiliki status readiness sendiri agar user tahu mana yang siap dipakai."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-2xl border border-zinc-800 bg-zinc-950/78 p-6 sm:p-7">
          <p className="section-kicker">Main Package</p>
          <div className="mt-5 flex items-center gap-4">
            <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-3">
              <Image
                src="/cbgl.png"
                alt="CBGL icon"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
            </div>
            <div>
              <p className="text-5xl font-semibold tracking-tight text-zinc-100 sm:text-6xl">
                {siteConfig.priceLabel}
              </p>
              <p className="mt-2 text-lg text-blue-300">{siteConfig.priceText}</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-8 text-zinc-400">
            Harga sewaktu waktu mungkin akan berubah dan sering ada discount.
            JzProxy juga menyediakan program affiliasi, jadi jika berhasil
            menjual 1 script ke orang lain maka Anda akan mendapatkan komisi
            langsung dari JzuvDev.
          </p>
        </article>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {paymentMethods.map((payment) => (
            <article
              key={payment.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 transition-colors duration-200 hover:bg-zinc-900"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                  <Image
                    src={payment.logoSrc}
                    alt={`${payment.name} logo`}
                    width={84}
                    height={32}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div
                  className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] ${
                    payment.status === "ready"
                      ? "border-emerald-400/22 bg-emerald-400/10 text-emerald-100"
                      : "border-rose-400/20 bg-rose-400/10 text-rose-100"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      payment.status === "ready"
                        ? "bg-emerald-300"
                        : "bg-rose-300"
                    }`}
                  />
                  {payment.status === "ready" ? "Ready" : "Tidak"}
                </div>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-zinc-100">
                {payment.name}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
