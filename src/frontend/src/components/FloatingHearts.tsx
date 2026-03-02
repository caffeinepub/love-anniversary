import { useMemo } from "react";

interface HeartConfig {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  swayDuration: string;
  color: string;
  opacity: number;
}

// Dark romantic heart colors — deep reds and crimsons
const HEART_COLORS = [
  "oklch(0.42 0.14 15)",
  "oklch(0.55 0.16 12)",
  "oklch(0.35 0.12 10)",
  "oklch(0.60 0.14 8)",
  "oklch(0.48 0.13 20)",
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export function FloatingHearts({ count = 18 }: { count?: number }) {
  const hearts = useMemo<HeartConfig[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${seededRandom(i * 3) * 100}%`,
      size: `${10 + seededRandom(i * 7) * 16}px`,
      duration: `${8 + seededRandom(i * 5) * 10}s`,
      delay: `${seededRandom(i * 11) * 12}s`,
      swayDuration: `${3 + seededRandom(i * 13) * 4}s`,
      color:
        HEART_COLORS[Math.floor(seededRandom(i * 17) * HEART_COLORS.length)],
      opacity: 0.2 + seededRandom(i * 19) * 0.4,
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute bottom-0 floating-heart select-none"
          style={{
            left: heart.left,
            fontSize: heart.size,
            color: heart.color,
            opacity: heart.opacity,
            animationDuration: `${heart.duration}, ${heart.swayDuration}`,
            animationDelay: `${heart.delay}, ${heart.delay}`,
            animationTimingFunction: "linear, ease-in-out",
            animationIterationCount: "infinite, infinite",
            animationName: "float-heart, sway",
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
