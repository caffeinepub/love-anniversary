import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface IntroScreenProps {
  onComplete: () => void;
}

const INTRO_HEARTS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${10 + i * 12}%`,
  delay: `${i * 0.3}s`,
  duration: `${2 + (i % 3) * 0.5}s`,
  size: `${14 + (i % 4) * 4}px`,
}));

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [visible, setVisible] = useState(true);
  const [textPhase, setTextPhase] = useState(0);

  useEffect(() => {
    // Stagger text reveal
    const t1 = setTimeout(() => setTextPhase(1), 400);
    const t2 = setTimeout(() => setTextPhase(2), 900);
    const t3 = setTimeout(() => setTextPhase(3), 1400);

    // Start fade-out at 2.8s
    const dismissTimer = setTimeout(() => {
      setVisible(false);
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(dismissTimer);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          aria-label="Loading our love story"
        >
          {/* Background radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.22 0.08 15 / 0.3) 0%, transparent 70%)",
            }}
          />

          {/* Floating mini hearts */}
          {INTRO_HEARTS.map((h) => (
            <span
              key={h.id}
              aria-hidden="true"
              className="absolute pointer-events-none select-none"
              style={{
                left: h.left,
                bottom: "20%",
                fontSize: h.size,
                color: "oklch(0.55 0.16 15)",
                opacity: 0.7,
                animationName: "intro-hearts",
                animationDuration: h.duration,
                animationDelay: h.delay,
                animationTimingFunction: "ease-out",
                animationIterationCount: "infinite",
              }}
            >
              ♥
            </span>
          ))}

          {/* Bubu waving image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <div className="relative">
              <img
                src="/assets/uploads/raf-360x360-075-t-fafafa_ca443f4786.u2-3.jpg"
                alt="Bubu the white panda waving hello"
                className="rounded-full object-cover"
                style={{
                  width: 180,
                  height: 180,
                  animation: "bubu-wave 1.2s ease-in-out infinite",
                  transformOrigin: "bottom center",
                  border: "3px solid oklch(0.42 0.14 15 / 0.5)",
                  boxShadow:
                    "0 0 30px oklch(0.42 0.14 15 / 0.4), 0 0 60px oklch(0.35 0.12 15 / 0.2)",
                }}
              />
              {/* Small glow ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  animation: "shimmer-glow 2s ease-in-out infinite",
                  borderRadius: "50%",
                  border: "2px solid oklch(0.42 0.14 15 / 0.3)",
                }}
              />
            </div>

            {/* Text content */}
            <div className="text-center space-y-2 px-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: textPhase >= 1 ? 1 : 0,
                  y: textPhase >= 1 ? 0 : 10,
                }}
                transition={{ duration: 0.5 }}
                className="font-cinzel text-2xl font-semibold"
                style={{ color: "oklch(0.55 0.16 15)" }}
              >
                Hi! I'm Bubu 🐼
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: textPhase >= 2 ? 1 : 0,
                  y: textPhase >= 2 ? 0 : 8,
                }}
                transition={{ duration: 0.5 }}
                className="font-poppins text-base"
                style={{ color: "oklch(0.58 0.03 20)" }}
              >
                Loading our love story...
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: textPhase >= 3 ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="font-playfair italic text-sm"
                style={{ color: "oklch(0.42 0.14 15)" }}
              >
                Keerthi Priya ❤️ Madhan Sanjiv
              </motion.p>
            </div>
          </motion.div>

          {/* Bottom shimmer line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.6, ease: "linear" }}
            className="absolute bottom-0 left-0 h-0.5"
            style={{
              width: "100%",
              background:
                "linear-gradient(to right, transparent, oklch(0.42 0.14 15), transparent)",
              transformOrigin: "left",
            }}
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
