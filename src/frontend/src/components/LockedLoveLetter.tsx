import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type LetterState = "locked" | "quiz" | "unlocking" | "revealed";

const LOVE_LETTER_TEXT =
  "My dear dudu! Bubu loves you so much and would do anything to keep you happy. Just hold my hand and I will show you what real love looks like forever. 🫠🫵";

const QUIZ_OPTIONS = [
  { emoji: "🙂", label: "Smile", correct: true },
  { emoji: "😂", label: "Laugh", correct: false },
  { emoji: "🙏", label: "Namaste", correct: false },
];

// Typewriter hook
function useTypewriter(text: string, speed = 40, active = false) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    indexRef.current = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        // Handle multi-byte emojis gracefully
        const char = [...text][indexRef.current];
        setDisplayed((prev) => prev + char);
        indexRef.current++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, active]);

  return displayed;
}

function FloatingLetterHearts() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: decorative list
          key={i}
          className="absolute select-none"
          style={{
            left: `${10 + i * 11}%`,
            bottom: 0,
            fontSize: `${10 + (i % 4) * 4}px`,
            color: "oklch(0.42 0.14 15)",
            opacity: 0.6,
            animationName: "float-heart, sway",
            animationDuration: `${6 + i * 0.8}s, ${3 + i * 0.4}s`,
            animationDelay: `${i * 0.6}s, ${i * 0.3}s`,
            animationTimingFunction: "linear, ease-in-out",
            animationIterationCount: "infinite, infinite",
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

export function LockedLoveLetter() {
  const [state, setState] = useState<LetterState>("locked");
  const [wrongAnswer, setWrongAnswer] = useState(false);
  const [lockAnimating, setLockAnimating] = useState(false);

  const displayedText = useTypewriter(
    LOVE_LETTER_TEXT,
    38,
    state === "revealed",
  );

  const isTyping =
    state === "revealed" && displayedText.length < LOVE_LETTER_TEXT.length;

  function handleLockClick() {
    setState("quiz");
  }

  function handleAnswer(correct: boolean) {
    if (correct) {
      setWrongAnswer(false);
      setLockAnimating(true);
      setState("unlocking");
      setTimeout(() => {
        setState("revealed");
        setLockAnimating(false);
      }, 900);
    } else {
      setWrongAnswer(true);
      setTimeout(() => setWrongAnswer(false), 1500);
    }
  }

  return (
    <section
      id="letter"
      className="relative py-24 px-4 overflow-hidden"
      aria-labelledby="letter-title"
      style={{ background: "#0B0B0B" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.18 0.06 15 / 0.2) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p
            className="font-poppins text-xs tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            ✦ words from the heart ✦
          </p>
          <h2
            id="letter-title"
            className="font-cinzel font-bold mb-4"
            style={{
              fontSize: "clamp(1.6rem, 5vw, 2.5rem)",
              color: "oklch(0.78 0.10 28)",
              textShadow: "0 0 20px oklch(0.42 0.14 15 / 0.4)",
            }}
          >
            A Message For You 💌
          </h2>
          <div className="section-divider max-w-xs mx-auto" aria-hidden="true">
            <span style={{ color: "oklch(0.42 0.14 15)" }}>♥</span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* LOCKED STATE */}
          {state === "locked" && (
            <motion.div
              key="locked"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-card-bright flex flex-col items-center gap-6 py-14 px-8 text-center"
            >
              <button
                type="button"
                onClick={handleLockClick}
                className="flex flex-col items-center gap-4 group cursor-pointer"
                aria-label="Tap to unlock the love letter"
                style={{ background: "none", border: "none" }}
              >
                <div
                  className="text-7xl lock-pulse select-none transition-transform duration-200 group-hover:scale-110"
                  style={{
                    filter: "drop-shadow(0 0 20px oklch(0.42 0.14 15 / 0.7))",
                  }}
                  aria-hidden="true"
                >
                  🔒
                </div>
              </button>

              <p
                className="font-playfair italic text-lg"
                style={{ color: "oklch(0.60 0.05 20)" }}
              >
                Tap the lock to unlock my heart...
              </p>

              <p
                className="font-poppins text-xs"
                style={{ color: "oklch(0.40 0.04 20)" }}
              >
                A secret waits inside ♥
              </p>
            </motion.div>
          )}

          {/* QUIZ STATE */}
          {state === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card-bright flex flex-col items-center gap-6 py-12 px-8 text-center"
            >
              {/* Bubu peeking */}
              <img
                src="/assets/uploads/raf-360x360-075-t-fafafa_ca443f4786.u2-3.jpg"
                alt="Bubu asking a question"
                className="rounded-full object-cover"
                style={{
                  width: 72,
                  height: 72,
                  border: "2px solid oklch(0.42 0.14 15 / 0.5)",
                  boxShadow: "0 0 18px oklch(0.42 0.14 15 / 0.3)",
                }}
              />

              <div>
                <p
                  className="font-poppins text-xs uppercase tracking-widest mb-2"
                  style={{ color: "oklch(0.42 0.14 15)" }}
                >
                  Bubu asks...
                </p>
                <p
                  className="font-playfair italic text-xl leading-relaxed"
                  style={{ color: "oklch(0.82 0.05 30)" }}
                >
                  "What is my most-used emoji?"
                </p>
              </div>

              {/* Options */}
              <motion.div
                className="flex flex-col gap-3 w-full max-w-xs"
                animate={wrongAnswer ? { x: [0, -8, 8, -6, 6, -4, 4, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                {QUIZ_OPTIONS.map((opt) => (
                  <button
                    key={opt.emoji}
                    type="button"
                    onClick={() => handleAnswer(opt.correct)}
                    className="flex items-center gap-3 px-5 py-3 rounded-xl font-poppins text-base transition-all duration-200 hover:scale-105 active:scale-95"
                    style={{
                      background: "oklch(0.14 0.02 15 / 0.8)",
                      border: "1px solid oklch(0.28 0.08 15 / 0.5)",
                      color: "oklch(0.82 0.04 30)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "oklch(0.42 0.14 15 / 0.8)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow =
                        "0 0 16px oklch(0.42 0.14 15 / 0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "oklch(0.28 0.08 15 / 0.5)";
                      (e.currentTarget as HTMLButtonElement).style.boxShadow =
                        "none";
                    }}
                  >
                    <span className="text-2xl" aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </motion.div>

              {wrongAnswer && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-poppins text-sm font-medium"
                  style={{ color: "oklch(0.65 0.18 25)" }}
                >
                  Try again! 😠
                </motion.p>
              )}
            </motion.div>
          )}

          {/* UNLOCKING STATE */}
          {state === "unlocking" && (
            <motion.div
              key="unlocking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card-bright flex flex-col items-center gap-6 py-14 px-8 text-center"
            >
              <motion.div
                className="text-7xl select-none"
                animate={
                  lockAnimating
                    ? {
                        scale: [1, 1.3, 0.8, 1.1, 0],
                        rotate: [0, -15, 20, -10, 45],
                        opacity: [1, 1, 1, 0.5, 0],
                      }
                    : {}
                }
                transition={{ duration: 0.8, ease: "easeInOut" }}
                aria-hidden="true"
              >
                🔓
              </motion.div>
              <p
                className="font-cinzel text-base tracking-wider"
                style={{ color: "oklch(0.55 0.16 15)" }}
              >
                Unlocking...
              </p>
            </motion.div>
          )}

          {/* REVEALED STATE */}
          {state === "revealed" && (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scaleY: 0.3 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
            >
              <div className="letter-paper-dark relative overflow-hidden">
                <FloatingLetterHearts />

                {/* Crimson corner decorations */}
                <div
                  className="absolute top-3 left-3 text-lg select-none pointer-events-none"
                  aria-hidden="true"
                  style={{ color: "oklch(0.42 0.14 15 / 0.4)" }}
                >
                  ✦
                </div>
                <div
                  className="absolute top-3 right-3 text-lg select-none pointer-events-none"
                  aria-hidden="true"
                  style={{ color: "oklch(0.42 0.14 15 / 0.4)" }}
                >
                  ✦
                </div>

                {/* Letter content */}
                <div className="relative z-10 flex flex-col items-center gap-6">
                  <h3
                    className="font-playfair italic font-bold text-center"
                    style={{
                      fontSize: "clamp(1.4rem, 4vw, 2rem)",
                      color: "oklch(0.65 0.16 12)",
                      textShadow: "0 0 16px oklch(0.42 0.14 15 / 0.5)",
                    }}
                  >
                    My Dear Dudu 💌
                  </h3>

                  <div
                    className="font-playfair italic text-base md:text-lg leading-relaxed text-left w-full"
                    style={{ color: "oklch(0.80 0.04 35)", minHeight: "8rem" }}
                  >
                    <span>{displayedText}</span>
                    {isTyping && (
                      <span
                        className="inline-block w-0.5 h-4 ml-0.5 align-middle"
                        style={{
                          background: "oklch(0.55 0.16 15)",
                          animation:
                            "typewriter-cursor 0.8s ease-in-out infinite",
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p
                    className="font-playfair italic text-right w-full mt-2"
                    style={{
                      color: "oklch(0.55 0.16 15)",
                      fontSize: "1.1rem",
                    }}
                  >
                    Forever yours, Bubu 🐼
                  </p>

                  {/* Bubu & Dudu hug sticker */}
                  <div className="flex flex-col items-center gap-3 mt-4">
                    <img
                      src="/assets/uploads/images-2--2.jpg"
                      alt="Bubu and Dudu hugging"
                      className="rounded-full object-cover"
                      style={{
                        width: 80,
                        height: 80,
                        border: "2px solid oklch(0.42 0.14 15 / 0.5)",
                        boxShadow: "0 0 20px oklch(0.42 0.14 15 / 0.3)",
                        animation: "pulse-soft 3s ease-in-out infinite",
                      }}
                    />
                    <p
                      className="font-poppins text-xs"
                      style={{ color: "oklch(0.42 0.14 15)" }}
                    >
                      bubu & dudu ♥
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
