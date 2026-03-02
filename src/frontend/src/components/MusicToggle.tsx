import { useEffect, useRef, useState } from "react";

const MUSIC_URL =
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "none";

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  async function handleToggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        // Autoplay blocked — still mark as attempted
        setPlaying(false);
      }
    }
  }

  // Show after a brief delay even if not ready
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={handleToggle}
        className="music-toggle-btn group"
        aria-label={
          playing ? "Pause background music" : "Play background music"
        }
        title={playing ? "Pause music" : "Play music"}
      >
        <span className="text-xl select-none" aria-hidden="true">
          {playing ? "🔇" : "🎵"}
        </span>
      </button>
      <span
        className="font-poppins text-xs opacity-50"
        style={{ color: "oklch(0.55 0.16 15)" }}
      >
        {playing ? "pause" : "music"}
      </span>
    </div>
  );
}
