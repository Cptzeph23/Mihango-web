import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/pathways")({ component: PathwaysPage });

function PathwaysPage() {
  return (
    <>
      <PageHero
        kicker="Education · CBE Grade 10"
        title="Senior High pathways"
        intro="From Grade 10, Mihang'o offers all three CBE pathways: STEM, Social Sciences, and Sports and Arts."
        image="/school/computer.webp"
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="max-w-2xl text-ink-soft">
          Grade 10 is the year of specialisation. Teachers and families choose together, based on
          interest, strength and ambition. All three routes are open on this campus.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              t: "STEM",
              d: "Science, Technology, Engineering and Mathematics. Strong laboratory and ICT work, including coding. Suited to learners who enjoy experiment, numbers and design.",
            },
            {
              t: "Social Sciences",
              d: "Humanities, languages and business studies. For learners who analyse society, write well and think about civic and economic life.",
            },
            {
              t: "Sports and Arts",
              d: "Performing and visual arts, physical education and related studies. For learners who already shine on the court, in the pool, on skates, in taekwondo, or in creative work.",
            },
          ].map((p) => (
            <article key={p.t} className="rounded-lg border border-border bg-surface p-6">
              <h2 className="font-display text-2xl font-semibold">{p.t}</h2>
              <p className="mt-3 text-sm text-ink-soft">{p.d}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-ink-soft">
          Grade 10 also keeps the extras offered across Grade 7–10 and IGCSE: the full subject
          range, coding, French, Arabic and German, and dini classes in Fiqh, Hadith and Qur'an.
        </p>
        <p className="mt-4 text-sm text-ink-soft">
          Looking for the British route? See{" "}
          <Link to="/british" className="font-semibold text-crimson">
            Pearson Edexcel
          </Link>
          . Still on 8-4-4? See{" "}
          <Link to="/kcse" className="font-semibold text-crimson">
            Form 3 and Form 4
          </Link>
          .
        </p>
      </section>
      <CtaBand />
    </>
  );
}
