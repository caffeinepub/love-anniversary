import { Skeleton } from "@/components/ui/skeleton";
import { FloatingHearts } from "./FloatingHearts";

export function HeroSkeleton() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20"
      style={{ background: "#0B0B0B" }}
    >
      <FloatingHearts count={12} />
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8">
        <Skeleton
          className="w-48 h-4 rounded-full"
          style={{ background: "oklch(0.16 0.04 15 / 0.6)" }}
        />
        <Skeleton
          className="w-24 h-24 rounded-full"
          style={{ background: "oklch(0.16 0.04 15 / 0.6)" }}
        />
        <div className="space-y-3 flex flex-col items-center">
          <Skeleton
            className="w-72 h-10 rounded-xl"
            style={{ background: "oklch(0.16 0.04 15 / 0.6)" }}
          />
          <Skeleton
            className="w-44 h-8 rounded-xl"
            style={{ background: "oklch(0.14 0.03 15 / 0.5)" }}
          />
        </div>
        <Skeleton
          className="w-64 h-5 rounded-full"
          style={{ background: "oklch(0.14 0.03 15 / 0.5)" }}
        />
        <Skeleton
          className="w-64 h-32 rounded-2xl"
          style={{ background: "oklch(0.14 0.03 15 / 0.5)" }}
        />
      </div>
    </section>
  );
}
