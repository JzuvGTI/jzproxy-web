"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function InteractiveBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
      className="w-full"
    >
      <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <Image
          src="/banner/JzProxy_Banner.png"
          alt="JzProxy Banner"
          width={1920}
          height={820}
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="h-auto w-full object-contain"
          priority
        />
      </div>
    </motion.section>
  );
}
