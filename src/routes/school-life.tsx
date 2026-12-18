import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/school-life")({ component: SchoolLifePage });

function SchoolLifePage() {
  return (
    <>
      <PageHero
        kicker="School Life"
        title="Life at Mihang'o"
        intro="A day school rhythm: lessons, practicals, football, the garden and friendship, with high expectations and a warm community."
        image="/school/harvest-gate.jpg"
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              href: "/sports",
              t: "Sports",
              d: "Football on the astro turf, plus basketball, volleyball, skating, swimming and taekwondo.",
              img: "/school/football-play.jpg",
            },
            {
              href: "/gallery",
              t: "Gallery",
              d: "Campus photographs from class, the garden and games.",
              img: "/school/garden-harvest.jpg",
            },
            {
              href: "/education",
              t: "Learning",
              d: "CBE, the British curriculum, 8-4-4, coding and languages.",
              img: "/school/computer-class.jpg",
            },
          ].map((c) => (
            <Link key={c.href} to={c.href} className="overflow-hidden rounded-lg border border-border bg-surface">
              <img src={c.img} alt="" className="h-44 w-full object-cover" />
              <div className="p-5">
                <h2 className="font-display text-2xl font-semibold">{c.t}</h2>
                <p className="mt-2 text-sm text-ink-soft">{c.d}</p>
              </div>
            </Link>
          ))}
        </div>
        <div id="garden" className="mt-16 grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Garden</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">Growing what we eat</h2>
            <p className="mt-4 text-ink-soft">
              Learners tend kale and sukuma wiki in the school garden, then share the harvest.
              It is practical science, patience, and care for the land, done together after class.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/school/garden-kale.jpg"
              alt="Learners tending kale in the school garden"
              className="h-44 w-full rounded-md object-cover md:h-56"
            />
            <img
              src="/school/garden-harvest.jpg"
              alt="A harvest of greens from the school garden"
              className="h-44 w-full rounded-md object-cover md:h-56"
            />
          </div>
        </div>
        <div id="clubs" className="mt-14 max-w-3xl">
          <h2 className="font-display text-3xl font-semibold">Clubs and activities</h2>
          <p className="mt-4 text-ink-soft">
            Science club, football, the garden and classroom societies give learners extra time
            with teachers after the timetable. Ask at the office for the current term's list.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
