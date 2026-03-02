import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef, useState } from "react";
import type { PhotoboothStrip } from "./backend";
import { FloatingStickers } from "./components/FloatingStickers";
import { HeroSection } from "./components/HeroSection";
import { HeroSkeleton } from "./components/HeroSkeleton";
import { IntroScreen } from "./components/IntroScreen";
import { LockedLoveLetter } from "./components/LockedLoveLetter";
import { MusicToggle } from "./components/MusicToggle";
import { PhotoboothSection } from "./components/PhotoboothSection";
import { useActor } from "./hooks/useActor";
import { useGetSiteMetadata, useUpdateSiteMetadata } from "./hooks/useQueries";
import { useGetLoveLetter, useUpdateLoveLetter } from "./hooks/useQueries";
import {
  useAddPhotoboothStrip,
  useGetAllPhotoboothStrips,
} from "./hooks/useQueries";

// ========================
// Seed data constants
// ========================

const SEED_METADATA = {
  coupleNames: "Keerthi Priya ❤️ Madhan Sanjiv",
  anniversaryDate: "2024-10-16",
  heroSubtitle: "One year of magic, laughter, and forever-love 🐼",
};

const SEED_LETTER = {
  title: "My Dear Dudu 💌",
  body: "My dear dudu! Bubu loves you so much and would do anything to keep you happy. Just hold my hand and I will show you what real love looks like forever. 🫠🫵",
  signature: "Forever yours, Bubu 🐼",
};

const SEED_STRIPS: Array<PhotoboothStrip> = [
  {
    title: "Our Memories",
    dateLabel: "October 2024",
    timestamp: BigInt(Date.now()) * BigInt(1_000_000),
    photos: [
      { caption: "Us ❤️" },
      { caption: "Beautiful day" },
      { caption: "My everything" },
      { caption: "Forever with you" },
    ],
  },
];

// ========================
// Seeder hook
// ========================
function useSeeder() {
  const { actor, isFetching } = useActor();
  const { data: metadata, isSuccess: metaLoaded } = useGetSiteMetadata();
  const { data: letter, isSuccess: letterLoaded } = useGetLoveLetter();
  const { data: strips, isSuccess: stripsLoaded } = useGetAllPhotoboothStrips();

  const updateMetadata = useUpdateSiteMetadata();
  const updateLetter = useUpdateLoveLetter();
  const addStrip = useAddPhotoboothStrip();

  const updateMetadataRef = useRef(updateMetadata.mutateAsync);
  const updateLetterRef = useRef(updateLetter.mutateAsync);
  const addStripRef = useRef(addStrip.mutateAsync);
  updateMetadataRef.current = updateMetadata.mutateAsync;
  updateLetterRef.current = updateLetter.mutateAsync;
  addStripRef.current = addStrip.mutateAsync;

  const seededRef = useRef(false);

  useEffect(() => {
    if (!actor || isFetching) return;
    if (!metaLoaded || !letterLoaded || !stripsLoaded) return;
    if (seededRef.current) return;
    seededRef.current = true;

    async function seed() {
      const isDefaultMeta =
        !metadata?.coupleNames || metadata.coupleNames === "";
      if (isDefaultMeta) {
        try {
          await updateMetadataRef.current(SEED_METADATA);
        } catch {
          // silently ignore
        }
      }

      const isDefaultLetter = !letter?.body || letter.body === "";
      if (isDefaultLetter) {
        try {
          await updateLetterRef.current(SEED_LETTER);
        } catch {
          // silently ignore
        }
      }

      if (strips && strips.length === 0) {
        try {
          for (const strip of SEED_STRIPS) {
            await addStripRef.current(strip);
          }
        } catch {
          // silently ignore
        }
      }
    }

    seed();
  }, [
    actor,
    isFetching,
    metaLoaded,
    letterLoaded,
    stripsLoaded,
    metadata,
    letter,
    strips,
  ]);
}

// ========================
// NavBar — dark glassmorphism
// ========================
function NavBar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex justify-center py-4 pointer-events-none"
      aria-label="Site navigation"
    >
      <div className="pointer-events-auto nav-pill flex items-center gap-6 px-8 py-3">
        <a
          href="#hero"
          className="font-poppins text-sm font-medium transition-all duration-200 hover:scale-105"
          style={{ color: "oklch(0.55 0.16 15)" }}
        >
          ♥ Home
        </a>
        <a
          href="#memories"
          className="font-poppins text-sm font-medium transition-all duration-200 hover:scale-105 hover:text-accent"
          style={{ color: "oklch(0.65 0.05 25)" }}
        >
          Memories
        </a>
        <a
          href="#letter"
          className="font-poppins text-sm font-medium transition-all duration-200 hover:scale-105 hover:text-accent"
          style={{ color: "oklch(0.65 0.05 25)" }}
        >
          Love Letter
        </a>
      </div>
    </nav>
  );
}

// ========================
// Footer
// ========================
function Footer({ coupleNames }: { coupleNames?: string }) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="py-12 px-4 text-center relative overflow-hidden"
      style={{
        background: "#0B0B0B",
        borderTop: "1px solid oklch(0.22 0.06 15 / 0.4)",
      }}
    >
      {/* Glow line at top */}
      <div
        className="absolute top-0 left-1/4 right-1/4 h-px"
        aria-hidden="true"
        style={{ background: "oklch(0.42 0.14 15 / 0.5)" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-4 max-w-lg mx-auto">
        {/* Bubu sticker */}
        <img
          src="/assets/uploads/raf-360x360-075-t-fafafa_ca443f4786.u2-3.jpg"
          alt="Bubu waving"
          className="rounded-full object-cover"
          style={{
            width: 48,
            height: 48,
            border: "2px solid oklch(0.28 0.08 15 / 0.5)",
            opacity: 0.8,
            animation: "bubu-wave 2s ease-in-out infinite",
          }}
        />

        {coupleNames && (
          <p
            className="font-cinzel font-semibold text-xl"
            style={{
              color: "oklch(0.65 0.16 12)",
              textShadow: "0 0 12px oklch(0.42 0.14 15 / 0.4)",
            }}
          >
            {coupleNames}
          </p>
        )}

        <p
          className="font-playfair italic"
          style={{ color: "oklch(0.42 0.14 15)", fontSize: "1.1rem" }}
        >
          One year down, forever to go ♥
        </p>

        {/* Replay Our Story */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 glass-card px-6 py-3 mt-2 transition-all duration-200 hover:scale-105"
          style={{
            border: "1px solid oklch(0.42 0.14 15 / 0.4)",
            color: "oklch(0.65 0.16 12)",
            cursor: "pointer",
            borderRadius: 9999,
            fontFamily: '"Poppins", system-ui, sans-serif',
            fontSize: "0.875rem",
          }}
        >
          <img
            src="/assets/uploads/raf-360x360-075-t-fafafa_ca443f4786.u2-3.jpg"
            alt=""
            aria-hidden="true"
            className="rounded-full object-cover"
            style={{ width: 22, height: 22 }}
          />
          Replay Our Story
        </button>

        <p
          className="font-poppins text-xs mt-2"
          style={{ color: "oklch(0.35 0.03 20)" }}
        >
          © {year}. Built with ♥ using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ========================
// App root
// ========================
export default function App() {
  useSeeder();

  const { data: metadata } = useGetSiteMetadata();
  const [introComplete, setIntroComplete] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    if (introComplete) {
      const t = setTimeout(() => setHeroVisible(true), 80);
      return () => clearTimeout(t);
    }
  }, [introComplete]);

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0B0B0B", color: "oklch(0.88 0.02 40)" }}
    >
      {/* Intro Screen */}
      {!introComplete && (
        <IntroScreen onComplete={() => setIntroComplete(true)} />
      )}

      {/* Floating Bubu & Dudu stickers — fixed overlay */}
      {introComplete && <FloatingStickers />}

      {/* Nav */}
      {introComplete && <NavBar />}

      <Toaster position="bottom-left" richColors />

      <main id="main-content">
        {/* Hero */}
        <section id="hero">
          {!introComplete || !heroVisible ? (
            <HeroSkeleton />
          ) : (
            <HeroSection metadata={metadata ?? null} />
          )}
        </section>

        {/* Photobooth memories */}
        {introComplete && <PhotoboothSection />}

        {/* Locked Love Letter */}
        {introComplete && <LockedLoveLetter />}
      </main>

      {introComplete && <Footer coupleNames={metadata?.coupleNames} />}

      {/* Music toggle */}
      {introComplete && <MusicToggle />}
    </div>
  );
}
