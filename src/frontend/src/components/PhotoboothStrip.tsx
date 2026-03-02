import { Button } from "@/components/ui/button";
import { Camera, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type { PhotoSlot, PhotoboothStrip as Strip } from "../backend";
import { ExternalBlob } from "../backend";
import { useActor } from "../hooks/useActor";
import {
  useDeletePhotoboothStrip,
  useUpdatePhotoSlot,
} from "../hooks/useQueries";

// Number of decorative perforations per side row
const PERF_COUNT = 4;

function FilmPerforations() {
  return (
    <div className="flex justify-around px-1 py-1">
      {Array.from({ length: PERF_COUNT }).map((_, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: decorative static list
          key={i}
          className="w-2.5 h-2.5 rounded-sm"
          style={{ background: "#2a2a2a", border: "1px solid #3a3a3a" }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

interface PhotoSlotProps {
  slot: PhotoSlot;
  stripIndex: number;
  photoIndex: number;
  slotNumber: number;
}

function PhotoSlotCell({
  slot,
  stripIndex,
  photoIndex,
  slotNumber,
}: PhotoSlotProps) {
  const { actor } = useActor();
  const updateSlot = useUpdatePhotoSlot();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const photoUrl = slot.photo ? slot.photo.getDirectURL() : null;

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !actor) return;

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );

      const newSlot: PhotoSlot = {
        caption: slot.caption,
        photo: blob,
      };

      await updateSlot.mutateAsync({
        stripIndex: BigInt(stripIndex),
        photoIndex: BigInt(photoIndex),
        newSlot,
      });
      toast.success("Photo uploaded! ♥");
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploadProgress(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const isUploading = uploadProgress !== null || updateSlot.isPending;

  return (
    <div className="relative group" style={{ margin: "6px 10px" }}>
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: "1/1", background: "#1a1a1a" }}
      >
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={slot.caption}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-center p-2">
            <Camera
              className="opacity-30"
              style={{ color: "#888", width: 20, height: 20 }}
              aria-hidden="true"
            />
            <span
              className="crimson italic text-xs leading-tight"
              style={{ color: "#aaa" }}
            >
              {slot.caption}
            </span>
          </div>
        )}

        {/* Upload overlay */}
        <button
          type="button"
          aria-label={`Upload photo for slot ${slotNumber}: ${slot.caption}`}
          onClick={() => fileRef.current?.click()}
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
          style={{ background: "rgba(0,0,0,0.55)", cursor: "pointer" }}
          disabled={isUploading}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-1">
              <Loader2
                className="animate-spin"
                style={{ color: "#fff", width: 20, height: 20 }}
                aria-hidden="true"
              />
              {uploadProgress !== null && (
                <span className="text-white text-xs">{uploadProgress}%</span>
              )}
            </div>
          ) : (
            <ImagePlus
              style={{ color: "#fff", width: 20, height: 20 }}
              aria-hidden="true"
            />
          )}
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          tabIndex={-1}
          onChange={handleFileChange}
        />
      </div>

      {/* Caption below slot */}
      {photoUrl && (
        <div
          className="crimson italic text-xs text-center leading-snug py-1"
          style={{ color: "#bbb" }}
        >
          {slot.caption}
        </div>
      )}
    </div>
  );
}

interface StripCardProps {
  strip: Strip;
  index: number;
  animDelay: number;
}

export function StripCard({ strip, index, animDelay }: StripCardProps) {
  const deleteStrip = useDeletePhotoboothStrip();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Remove this memory strip?")) return;
    setIsDeleting(true);
    try {
      await deleteStrip.mutateAsync(BigInt(index));
      toast.success("Strip removed.");
    } catch {
      toast.error("Couldn't remove strip. Try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <motion.div
      className="film-strip-wrapper flex flex-col items-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: animDelay }}
    >
      {/* Strip wrapper */}
      <div
        className="film-strip shadow-film transition-all duration-300"
        style={{ width: 160 }}
        aria-label={`Memory strip: ${strip.title}`}
      >
        {/* Strip top perforations */}
        <FilmPerforations />

        {/* Title on strip */}
        <div
          className="playfair font-semibold text-center text-xs py-1 tracking-wide"
          style={{ color: "#eee" }}
        >
          {strip.title}
        </div>

        {/* Photo slots */}
        {strip.photos.map((slot, pi) => (
          <PhotoSlotCell
            // biome-ignore lint/suspicious/noArrayIndexKey: photo positions are fixed by index
            key={pi}
            slot={slot}
            stripIndex={index}
            photoIndex={pi}
            slotNumber={pi + 1}
          />
        ))}

        {/* Bottom perforations */}
        <FilmPerforations />

        {/* Date label */}
        <div
          className="crimson italic text-xs text-center pb-2 pt-0 tracking-wider"
          style={{ color: "#bbb" }}
        >
          {strip.dateLabel}
        </div>
      </div>

      {/* Delete button outside strip */}
      <Button
        variant="ghost"
        size="sm"
        className="mt-3 text-muted-foreground hover:text-destructive opacity-40 hover:opacity-100 transition-opacity"
        onClick={handleDelete}
        disabled={isDeleting}
        aria-label={`Delete strip: ${strip.title}`}
      >
        {isDeleting ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Trash2 className="w-3.5 h-3.5" />
        )}
      </Button>
    </motion.div>
  );
}
