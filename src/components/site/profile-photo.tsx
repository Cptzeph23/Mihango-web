import { User } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProfilePhoto({
  src,
  alt,
  className,
  objectPosition = "center",
}: {
  src?: string | null;
  alt: string;
  className?: string;
  objectPosition?: string;
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex aspect-[3/4] w-full items-center justify-center rounded-lg bg-paper-2 text-crimson",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <User className="size-[42%] max-h-24 max-w-24 stroke-[1.25]" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn("aspect-[3/4] w-full rounded-lg object-cover", className)}
      style={{ objectPosition }}
    />
  );
}
