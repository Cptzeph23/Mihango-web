import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { news } from "@/lib/school-data";

export const Route = createFileRoute("/news")({ component: NewsPage });

function NewsPage() {
  return (
    <>
      <PageHero
        kicker="Our School"
        title="News and notices"
        intro="Snapshots from recent weeks on campus."
        image="/school/classroom.webp"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {news.map((n) => (
          <article key={n.title} className="overflow-hidden rounded-lg border border-border bg-surface">
            <img src={n.image} alt="" className="h-44 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">{n.date}</p>
              <h2 className="mt-2 font-display text-xl font-semibold">{n.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{n.excerpt}</p>
            </div>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
