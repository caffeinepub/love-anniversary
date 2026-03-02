import { useMemo } from "react";

const STICKER_IMAGES = [
  {
    src: "/assets/uploads/images-1--1.jpg",
    alt: "Bubu & Dudu sunset",
    round: true,
  },
  {
    src: "/assets/uploads/images-2--2.jpg",
    alt: "Bubu & Dudu hugging",
    round: true,
  },
  {
    src: "/assets/uploads/raf-360x360-075-t-fafafa_ca443f4786.u2-3.jpg",
    alt: "Bubu waving",
    round: true,
  },
  {
    src: "/assets/uploads/images-5.jpg",
    alt: "Bubu & Dudu holding hands",
    round: true,
  },
  {
    src: "/assets/generated/bubu-dudu-hug-transparent.dim_300x300.png",
    alt: "Bubu & Dudu hug sticker",
    round: false,
  },
  {
    src: "/assets/generated/bubu-heart-sticker-transparent.dim_200x200.png",
    alt: "Heart sticker",
    round: false,
  },
  {
    src: "/assets/generated/dudu-sitting-transparent.dim_250x250.png",
    alt: "Dudu sitting",
    round: false,
  },
];

interface StickerConfig {
  id: number;
  src: string;
  alt: string;
  round: boolean;
  top: string;
  left: string;
  size: number;
  opacity: number;
  rotation: number;
  animDuration: number;
  animDelay: number;
  animName: string;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 42) * 10000;
  return x - Math.floor(x);
}

// Well-distributed positions across the full page height (200% to cover scrolled content)
const POSITIONS = [
  { top: "4%", left: "2%" },
  { top: "7%", left: "90%" },
  { top: "16%", left: "5%" },
  { top: "20%", left: "92%" },
  { top: "31%", left: "1%" },
  { top: "38%", left: "94%" },
  { top: "47%", left: "3%" },
  { top: "53%", left: "88%" },
  { top: "64%", left: "2%" },
  { top: "69%", left: "91%" },
  { top: "78%", left: "5%" },
  { top: "82%", left: "87%" },
  { top: "12%", left: "46%" },
  { top: "59%", left: "46%" },
  { top: "88%", left: "38%" },
  { top: "96%", left: "8%" },
];

// Three animation types for genuine variety
const ANIM_NAMES = ["float-bob", "sway", "drift"];

export function FloatingStickers() {
  const stickers = useMemo<StickerConfig[]>(() => {
    return POSITIONS.map((pos, i) => {
      const imgIndex = i % STICKER_IMAGES.length;
      const img = STICKER_IMAGES[imgIndex];

      // Wide size spread: tiny (40px) to large (110px)
      const sizeBase = 40 + Math.floor(seededRandom(i * 7) * 70);

      // Opacity: a few are more visible (accent pieces), most are subtle
      // Spread: 0.12 – 0.45 with deliberate accent spikes
      const opacityBase = 0.12 + seededRandom(i * 11) * 0.33;
      // Every 5th sticker gets a more visible opacity for variety
      const opacity =
        i % 5 === 0 ? Math.min(0.45, opacityBase + 0.15) : opacityBase;

      // Rotation: wider spread than before, -20 to +20
      const rotation = (seededRandom(i * 13) - 0.5) * 40;

      // Duration: wide spread 3.5s – 11s so they're visibly out of sync
      const animDuration = 3.5 + seededRandom(i * 3) * 7.5;

      // Delay: 0 – 8s so startup is staggered
      const animDelay = seededRandom(i * 17) * 8;

      // Cycle through all 3 animation types
      const animName = ANIM_NAMES[i % 3];

      return {
        id: i,
        src: img.src,
        alt: img.alt,
        round: img.round,
        top: pos.top,
        left: pos.left,
        size: sizeBase,
        opacity,
        rotation,
        animDuration,
        animDelay,
        animName,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 5 }}
    >
      {stickers.map((s) => (
        <img
          key={s.id}
          src={s.src}
          alt={s.alt}
          className="absolute select-none"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            objectFit: s.round ? "cover" : "contain",
            opacity: s.opacity,
            transform: `rotate(${s.rotation}deg)`,
            borderRadius: s.round ? "50%" : undefined,
            animationName: s.animName,
            animationDuration: `${s.animDuration}s`,
            animationDelay: `${s.animDelay}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            animationFillMode: "both",
            filter: s.round
              ? "drop-shadow(0 3px 10px oklch(0.35 0.12 15 / 0.4)) drop-shadow(0 0 6px oklch(0.42 0.14 15 / 0.2))"
              : "drop-shadow(0 4px 14px oklch(0.35 0.12 15 / 0.5)) drop-shadow(0 0 8px oklch(0.42 0.14 15 / 0.25))",
          }}
        />
      ))}
    </div>
  );
}
