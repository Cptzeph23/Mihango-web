import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { extras } from "@/lib/school-data";

export const Route = createFileRoute("/sports")({ component: SportsPage });

function SportsPage() {
  return (
    <>
      <PageHero
        kicker="School Life"
        title="Sports"
        intro="Football on the astro turf, then basketball, volleyball, skating, swimming and taekwondo. Games that build fitness, discipline and school spirit."
        image="/school/football-play.jpg"
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold">Football first, then the rest of the field</h2>
          <p className="mt-4 text-ink-soft">
            Learners train and play football on the school astro-turf pitch. Sport is part of Junior
            High physical education, remains open through Senior High pathways, including Sports and
            Arts from Grade 10, and sits beside Pearson Edexcel and 8-4-4 as well.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {extras.sports.map((s) => (
              <li
                key={s}
                className="rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium"
              >
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-ink-soft">
            Sessions are mixed, competitive and coached with an emphasis on fair play. Ask the
            office for the current games timetable.
          </p>
        </div>
        <img
          src="/school/football-midfield.jpg"
          alt="Football on the Mihang'o astro-turf pitch"
          className="h-72 w-full rounded-lg object-cover md:h-full"
        />
      </section>
      <section className="bg-paper px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold">On the pitch</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {[
              { src: "/school/football-run.jpg", alt: "Learners running on the football pitch" },
              { src: "/school/astro-pitch.jpg", alt: "The school astro-turf football pitch" },
              { src: "/school/football-goal.jpg", alt: "Play near the football goal" },
              { src: "/school/football-sideline.jpg", alt: "Sideline view of the football pitch" },
              { src: "/school/basketball.jpg", alt: "Basketball on the school court" },
              { src: "/school/volleyball.webp", alt: "Volleyball practice" },
            ].map((p) => (
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                className="h-44 w-full rounded-md object-cover md:h-56"
              />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
