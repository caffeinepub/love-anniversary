import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface PolaroidPhoto {
  src: string;
  caption: string;
  rotation: number;
}

const COUPLE_PHOTOS: PolaroidPhoto[] = [
  {
    src: "/assets/uploads/WhatsApp-Image-2026-03-01-at-1.33.10-PM-4.jpeg",
    caption: "Us ❤️",
    rotation: -3,
  },
  {
    src: "/assets/uploads/WhatsApp-Image-2026-03-01-at-1.33.13-PM-6.jpeg",
    caption: "Beautiful day",
    rotation: 2,
  },
  {
    src: "/assets/uploads/WhatsApp-Image-2026-03-01-at-1.33.11-PM-7.jpeg",
    caption: "My everything",
    rotation: -2,
  },
  {
    src: "/assets/uploads/WhatsApp-Image-2026-03-01-at-1.33.12-PM-8.jpeg",
    caption: "Forever with you",
    rotation: 3,
  },
];

interface LightboxProps {
  photo: PolaroidPhoto | null;
  onClose: () => void;
}

function Lightbox({ photo, onClose }: LightboxProps) {
  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{ background: "rgba(0,0,0,0.92)" }}
          aria-label={`Full size photo: ${photo.caption}`}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full"
          >
            <div
              className="polaroid-frame"
              style={{
                transform: "rotate(0deg)",
                boxShadow:
                  "0 4px 8px rgba(0,0,0,0.9), 0 16px 48px rgba(0,0,0,0.8), 0 0 40px oklch(0.48 0.16 12 / 0.6), 0 0 80px oklch(0.40 0.14 12 / 0.35)",
              }}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full"
                style={{
                  objectFit: "cover",
                  maxHeight: "70vh",
                  display: "block",
                  borderRadius: 2,
                }}
              />
              <p
                className="font-playfair italic text-center"
                style={{
                  color: "oklch(0.80 0.09 28)",
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                }}
              >
                {photo.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="absolute -top-4 -right-4 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg"
              style={{
                background: "oklch(0.42 0.14 15)",
                color: "#fff",
                border: "none",
                cursor: "pointer",
              }}
              aria-label="Close photo"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface PolaroidCardProps {
  photo: PolaroidPhoto;
  index: number;
  onOpen: (photo: PolaroidPhoto) => void;
}

function PolaroidCard({ photo, index, onOpen }: PolaroidCardProps) {
  const [isBeating, setIsBeating] = useState(false);

  function handleClick() {
    setIsBeating(true);
    onOpen(photo);
    setTimeout(() => setIsBeating(false), 700);
  }

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 50, rotate: photo.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      className={`polaroid-frame ${isBeating ? "polaroid-heartbeat" : ""}`}
      style={{
        transform: `rotate(${photo.rotation}deg)`,
        width: 200,
      }}
      onClick={handleClick}
      aria-label={`View photo: ${photo.caption}`}
    >
      <div
        style={{
          width: "100%",
          height: 200,
          overflow: "hidden",
          borderRadius: 2,
        }}
      >
        <img
          src={photo.src}
          alt={photo.caption}
          className="w-full h-full"
          style={{ objectFit: "cover", display: "block" }}
        />
      </div>
      {/* Caption — sits above the ::after strip */}
      <p
        className="font-playfair italic text-center"
        style={{
          color: "oklch(0.78 0.09 28)",
          fontSize: "0.88rem",
          lineHeight: "1.3",
          letterSpacing: "0.01em",
          paddingBottom: 2,
        }}
      >
        {photo.caption}
      </p>
    </motion.button>
  );
}

export function PhotoboothSection() {
  const [lightboxPhoto, setLightboxPhoto] = useState<PolaroidPhoto | null>(
    null,
  );

  return (
    <section
      id="memories"
      className="relative py-24 px-4"
      aria-labelledby="memories-title"
      style={{ background: "#0B0B0B" }}
    >
      {/* Section header */}
      <motion.div
        className="text-center mb-16 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p
          className="font-poppins text-xs tracking-widest uppercase mb-3"
          style={{ color: "oklch(0.42 0.14 15)" }}
        >
          ✦ captured moments ✦
        </p>
        <h2
          id="memories-title"
          className="font-cinzel font-bold mb-4"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
            color: "oklch(0.78 0.10 28)",
            textShadow: "0 0 20px oklch(0.42 0.14 15 / 0.4)",
          }}
        >
          Our Memories 📷
        </h2>
        <div className="section-divider max-w-xs mx-auto" aria-hidden="true">
          <span style={{ color: "oklch(0.42 0.14 15)" }}>♥</span>
        </div>
        <p
          className="font-playfair italic text-base mt-4"
          style={{ color: "oklch(0.50 0.04 20)" }}
        >
          Every photo holds a piece of us.
        </p>
      </motion.div>

      {/* Film strip horizontal scroll */}
      <div className="relative max-w-5xl mx-auto">
        {/* Film strip border decoration */}
        <div
          className="absolute -top-3 left-0 right-0 h-6 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "oklch(0.12 0.02 15)",
            borderRadius: 4,
            border: "1px solid oklch(0.20 0.06 15 / 0.5)",
          }}
        >
          {/* Perforations */}
          <div className="flex justify-around h-full items-center px-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: decorative static list
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: "#0B0B0B",
                  border: "1px solid oklch(0.25 0.06 15 / 0.4)",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* Scrollable polaroid container */}
        <div
          className="flex gap-8 overflow-x-auto scrollbar-hide py-10 px-6"
          style={{
            background: "oklch(0.10 0.005 15 / 0.6)",
            border: "1px solid oklch(0.22 0.06 15 / 0.4)",
            borderRadius: 8,
          }}
        >
          {COUPLE_PHOTOS.map((photo, i) => (
            <PolaroidCard
              key={photo.src}
              photo={photo}
              index={i}
              onOpen={setLightboxPhoto}
            />
          ))}
          {/* Spacer for scroll padding */}
          <div className="w-4 flex-shrink-0" aria-hidden="true" />
        </div>

        {/* Film strip border decoration bottom */}
        <div
          className="absolute -bottom-3 left-0 right-0 h-6 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "oklch(0.12 0.02 15)",
            borderRadius: 4,
            border: "1px solid oklch(0.20 0.06 15 / 0.5)",
          }}
        >
          <div className="flex justify-around h-full items-center px-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: decorative static list
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: "#0B0B0B",
                  border: "1px solid oklch(0.25 0.06 15 / 0.4)",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center mt-8 font-poppins italic text-sm"
        style={{ color: "oklch(0.40 0.04 20)" }}
        aria-label="Swipe left or right to see memories"
      >
        Swipe ← → to see memories
      </motion.p>

      {/* Lightbox */}
      <Lightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </section>
  );
}
