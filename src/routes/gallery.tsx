import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { gallery } from "@/lib/school-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({ component: GalleryPage });

const TAGS = ["All", "Science", "People", "Sports", "Classroom", "ICT", "Garden", "Campus"] as const;

function GalleryPage() {
  const [tag, setTag] = useState<(typeof TAGS)[number]>("All");
  const items = useMemo(
    () => (tag === "All" ? gallery : gallery.filter((g) => g.tag === tag)),
    [tag],
  );

  return (
    <>
      <PageHero
        kicker="School Life"
        title="Photo gallery"
        intro="Laboratories, classrooms, football, the garden and campus. A look at ordinary days at Mihang'o."
        image="/school/volleyball.webp"
      />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={cn(
                "h-10 rounded-full px-4 text-sm font-medium",
                tag === t ? "bg-crimson text-cream" : "bg-paper text-ink-soft hover:bg-paper-2",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {items.map((g) => (
            <figure key={g.src} className="overflow-hidden rounded-md">
              <img src={g.src} alt={g.alt} className="h-44 w-full object-cover md:h-56" />
            </figure>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
