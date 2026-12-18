import { Award } from "lucide-react";
import { cn } from "@/lib/utils";

export function PearsonMark({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark" | "cream";
  className?: string;
}) {
  const tones = {
    light: "border-cream/35 text-cream",
    dark: "border-crimson/30 text-crimson",
    cream: "border-cream/40 bg-cream/10 text-cream",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1.5",
        tones[tone],
        className,
      )}
    >
      <Award className="size-3.5 shrink-0" />
      <span className="leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.16em]">
          Pearson Edexcel
        </span>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] opacity-80 sm:text-[10px]">
          Accredited Centre
        </span>
      </span>
    </span>
  );
}
