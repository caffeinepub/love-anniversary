import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Save, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { LoveLetter } from "../backend";
import { useGetLoveLetter, useUpdateLoveLetter } from "../hooks/useQueries";

function LetterSkeleton() {
  return (
    <div className="letter-paper space-y-4">
      <Skeleton className="h-8 w-56 mx-auto mb-6" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-32 mt-6 ml-auto" />
    </div>
  );
}

interface LetterDisplayProps {
  letter: LoveLetter;
  onEdit: () => void;
}

function LetterDisplay({ letter, onEdit }: LetterDisplayProps) {
  return (
    <motion.div
      key="display"
      className="letter-paper relative"
      initial={{ opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Edit button */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-4 right-4 opacity-40 hover:opacity-100 transition-opacity text-burgundy"
        onClick={onEdit}
        aria-label="Edit love letter"
      >
        <Pencil className="w-4 h-4" />
      </Button>

      {/* Letter title */}
      <h3 className="playfair font-bold text-2xl md:text-3xl text-center text-burgundy mb-8 leading-snug">
        {letter.title}
      </h3>

      {/* Letter body */}
      <div className="crimson text-lg leading-[32px] text-foreground space-y-4 pl-12">
        {letter.body.split("\n").map((paragraph, i) =>
          paragraph.trim() ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: paragraph position is meaningful
            <p key={i} className="italic">
              {paragraph}
            </p>
          ) : (
            // biome-ignore lint/suspicious/noArrayIndexKey: blank line spacer
            <br key={i} />
          ),
        )}
      </div>

      {/* Signature */}
      <p className="playfair font-semibold italic text-right mt-10 text-rose-deep text-xl pr-4">
        {letter.signature}
      </p>
    </motion.div>
  );
}

interface LetterEditProps {
  letter: LoveLetter;
  onCancel: () => void;
  onSave: (updated: LoveLetter) => void;
  isSaving: boolean;
}

function LetterEdit({ letter, onCancel, onSave, isSaving }: LetterEditProps) {
  const [title, setTitle] = useState(letter.title);
  const [body, setBody] = useState(letter.body);
  const [signature, setSignature] = useState(letter.signature);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ title, body, signature });
  }

  return (
    <motion.div
      key="edit"
      className="letter-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label
            className="crimson text-sm text-muted-foreground"
            htmlFor="letter-title"
          >
            Letter Title
          </Label>
          <Input
            id="letter-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 playfair text-lg font-semibold border-rose-blush"
            placeholder="To My Dearest Love"
          />
        </div>

        <div>
          <Label
            className="crimson text-sm text-muted-foreground"
            htmlFor="letter-body"
          >
            Your Message
          </Label>
          <Textarea
            id="letter-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-1 crimson text-base min-h-[280px] leading-relaxed border-rose-blush"
            placeholder="Write your heartfelt message here..."
          />
        </div>

        <div>
          <Label
            className="crimson text-sm text-muted-foreground"
            htmlFor="letter-signature"
          >
            Signature
          </Label>
          <Input
            id="letter-signature"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            className="mt-1 playfair italic border-rose-blush"
            placeholder="Forever Yours ♥"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            disabled={isSaving}
          >
            <X className="w-4 h-4 mr-1" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSaving}
            className="bg-burgundy text-primary-foreground hover:bg-burgundy-light"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Letter
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

export function LoveLetterSection() {
  const { data: letter, isLoading, isError } = useGetLoveLetter();
  const updateLetter = useUpdateLoveLetter();
  const [isEditing, setIsEditing] = useState(false);
  const [envelopeVisible, setEnvelopeVisible] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);

  useEffect(() => {
    if (envelopeVisible && !letterRevealed) {
      const timer = setTimeout(() => setLetterRevealed(true), 600);
      return () => clearTimeout(timer);
    }
  }, [envelopeVisible, letterRevealed]);

  async function handleSave(updated: LoveLetter) {
    try {
      await updateLetter.mutateAsync(updated);
      toast.success("Letter saved ♥");
      setIsEditing(false);
    } catch {
      toast.error("Couldn't save. Try again.");
    }
  }

  return (
    <section
      id="letter"
      className="py-24 px-4 relative overflow-hidden"
      aria-labelledby="letter-title"
      style={{
        background: `
          radial-gradient(ellipse 100% 60% at 50% 0%, oklch(var(--petal-pink) / 0.15), transparent 70%),
          oklch(var(--cream-dark))
        `,
      }}
    >
      {/* Decorative floral borders */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 20%, oklch(var(--rose-deep)) 0px, transparent 60px),
            radial-gradient(circle at 90% 80%, oklch(var(--rose-deep)) 0px, transparent 60px)`,
        }}
      />

      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="crimson italic text-muted-foreground text-base tracking-widest uppercase mb-3">
            ✦ words from the heart ✦
          </p>
          <h2
            id="letter-title"
            className="playfair font-bold text-4xl md:text-5xl text-gradient-rose mb-4"
          >
            A Letter For You
          </h2>
          <div className="section-divider max-w-xs mx-auto">
            <span className="playfair text-rose-deep text-sm">♥</span>
          </div>
        </motion.div>

        {/* Envelope image */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          onViewportEnter={() => setEnvelopeVisible(true)}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="/assets/generated/love-envelope.dim_600x400.jpg"
            alt="Vintage love envelope"
            className="w-full max-w-sm rounded-2xl shadow-envelope object-cover"
            style={{ maxHeight: 200, objectPosition: "center" }}
          />
        </motion.div>

        {/* Letter content */}
        <AnimatePresence mode="wait">
          {!letterRevealed && !isEditing && (
            <motion.div
              key="pre-reveal"
              className="text-center py-12"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="crimson italic text-muted-foreground text-base">
                Opening the envelope...
              </div>
            </motion.div>
          )}

          {letterRevealed && isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LetterSkeleton />
            </motion.div>
          )}

          {letterRevealed && isError && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center crimson italic text-muted-foreground py-8"
            >
              Couldn't load the letter. Please refresh.
            </motion.div>
          )}

          {letterRevealed && letter && !isEditing && (
            <LetterDisplay
              key="letter-display"
              letter={letter}
              onEdit={() => setIsEditing(true)}
            />
          )}

          {letterRevealed && letter && isEditing && (
            <LetterEdit
              key="letter-edit"
              letter={letter}
              onCancel={() => setIsEditing(false)}
              onSave={handleSave}
              isSaving={updateLetter.isPending}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
