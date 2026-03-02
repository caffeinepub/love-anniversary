import { motion } from "motion/react";
import { useMemo } from "react";
import type { SiteMetadata } from "../backend.d";
import { FloatingHearts } from "./FloatingHearts";

const ANNIVERSARY_DATE = "2024-10-16";

function getDaysTogether(): number {
  const start = new Date(ANNIVERSARY_DATE);
  const today = new Date();
  const difference = today.getTime() - start.getTime();
  return Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24)));
}

interface HeroSectionProps {
  metadata: SiteMetadata | null;
}

export function HeroSection({ metadata }: HeroSectionProps) {
  const days = useMemo(() => getDaysTogether(), []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-dark px-4 py-20"
      style={{
        background: `
          radial-gradient(ellipse 70% 60% at 50% 0%, oklch(0.22 0.08 15 / 0.45) 0%, transparent 65%),
          radial-gradient(ellipse 50% 50% at 20% 80%, oklch(0.18 0.06 15 / 0.2) 0%, transparent 55%),
          radial-gradient(ellipse 40% 40% at 80% 90%, oklch(0.20 0.07 15 / 0.2) 0%, transparent 50%),
          #0B0B0B
        `,
      }}
    >
      <FloatingHearts count={18} />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8">
        {/* Small ornament */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex items-center gap-3"
          aria-hidden="true"
        >
          <span className="text-xl" style={{ color: "oklch(0.42 0.14 15)" }}>
            ✦
          </span>
          <span
            className="font-poppins text-xs tracking-[0.3em] uppercase font-medium"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            Our Love Story
          </span>
          <span className="text-xl" style={{ color: "oklch(0.42 0.14 15)" }}>
            ✦
          </span>
        </motion.div>

        {/* Bubu & Dudu sticker above heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative"
        >
          <img
            src="/assets/uploads/images-2--2.jpg"
            alt="Bubu and Dudu hugging"
            className="rounded-full object-cover"
            style={{
              width: 90,
              height: 90,
              border: "2px solid oklch(0.42 0.14 15 / 0.6)",
              boxShadow: "0 0 24px oklch(0.42 0.14 15 / 0.4)",
              animation: "pulse-soft 3s ease-in-out infinite",
            }}
          />
        </motion.div>

        {/* Couple names */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="space-y-2"
        >
          <h1
            className="font-cinzel font-bold leading-tight"
            style={{
              fontSize: "clamp(1.8rem, 6vw, 3.5rem)",
              color: "oklch(0.84 0.13 18)",
              textShadow:
                "0 0 10px oklch(0.55 0.18 12 / 0.9), 0 0 25px oklch(0.45 0.16 12 / 0.7), 0 0 50px oklch(0.38 0.14 12 / 0.45), 0 0 80px oklch(0.32 0.12 12 / 0.2)",
              letterSpacing: "0.04em",
            }}
          >
            {metadata?.coupleNames || "Keerthi Priya ❤️ Madhan Sanjiv"}
          </h1>

          <div className="flex items-center justify-center gap-3 mt-1">
            <div
              className="h-px flex-1 max-w-16"
              style={{ background: "oklch(0.42 0.14 15 / 0.5)" }}
            />
            <span
              className="text-2xl"
              style={{
                filter: "drop-shadow(0 0 8px oklch(0.42 0.14 15 / 0.8))",
              }}
              aria-hidden="true"
            >
              ❤️
            </span>
            <div
              className="h-px flex-1 max-w-16"
              style={{ background: "oklch(0.42 0.14 15 / 0.5)" }}
            />
          </div>
        </motion.div>

        {/* Days counter card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          className="glass-card-bright px-8 py-7 flex flex-col items-center gap-2"
          style={{ minWidth: 280 }}
        >
          <p
            className="font-poppins text-xs tracking-widest uppercase font-medium"
            style={{ color: "oklch(0.58 0.03 20)" }}
          >
            We have been together for
          </p>

          <div className="flex items-baseline gap-3 my-1">
            <span
              className="font-cinzel font-bold"
              style={{
                fontSize: "clamp(3rem, 10vw, 5rem)",
                color: "oklch(0.72 0.19 10)",
                textShadow:
                  "0 0 8px oklch(0.60 0.20 10 / 1), 0 0 20px oklch(0.50 0.18 10 / 0.85), 0 0 40px oklch(0.42 0.16 10 / 0.6), 0 0 80px oklch(0.35 0.14 10 / 0.35)",
                lineHeight: 1,
              }}
            >
              {days.toLocaleString()}
            </span>
            <span
              className="font-cinzel font-semibold text-2xl"
              style={{ color: "oklch(0.55 0.16 15)" }}
            >
              days
            </span>
          </div>

          <p
            className="font-playfair italic text-sm"
            style={{ color: "oklch(0.50 0.06 20)" }}
          >
            ...and counting ♥
          </p>

          <div
            className="h-px w-full mt-2"
            style={{ background: "oklch(0.42 0.14 15 / 0.3)" }}
            aria-hidden="true"
          />

          <p
            className="font-playfair italic text-sm mt-1"
            style={{ color: "oklch(0.48 0.05 20)" }}
          >
            Since October 16, 2024
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="font-playfair italic text-lg md:text-xl max-w-md leading-relaxed"
          style={{ color: "oklch(0.58 0.03 20)" }}
        >
          {metadata?.heroSubtitle ||
            "One year of magic, laughter, and forever-love 🐼"}
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="flex flex-col items-center gap-2 mt-4"
          aria-hidden="true"
        >
          <span
            className="font-poppins text-xs italic"
            style={{ color: "oklch(0.40 0.05 20)" }}
          >
            scroll to explore our memories
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.8,
              ease: "easeInOut",
            }}
            style={{ color: "oklch(0.42 0.14 15)", fontSize: "1.2rem" }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to top, #0B0B0B, transparent)" }}
        aria-hidden="true"
      />
    </section>
  );
}
