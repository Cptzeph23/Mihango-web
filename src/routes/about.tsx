import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { PearsonMark } from "@/components/site/pearson-mark";
import { school } from "@/lib/school-data";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <>
      <PageHero
        kicker="Our School"
        title="About Mihang'o"
        intro="A mixed day Junior and Senior High School in Mihango, Nairobi — CBE, the British curriculum (Pearson Edexcel) and 8-4-4 on one campus."
        image="/school/building.webp"
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
        <div>
          <PearsonMark tone="dark" />
          <h2 className="mt-6 font-display text-3xl font-semibold">Who we are</h2>
          <p className="mt-4 text-ink-soft">
            {school.name} serves the Mihango community as a mixed day school. The British curriculum
            — Pearson Edexcel from Year 8 (iLower Years 8–9, then O-Level and A-Level) — is taught
            as an accredited centre. Junior High (Grades 7–9) and Senior High (Grades 10–12) also
            follow CBE. 8-4-4 continues for Form 3 and Form 4.
          </p>
          <p className="mt-3 text-ink-soft">
            Across Grade 7–10 and IGCSE we offer all subjects, plus coding, French, Arabic and
            German, and dini classes in Fiqh, Hadith and Qur'an.
          </p>
          <p className="mt-3 text-ink-soft">
            The school motto — <em>{school.motto}</em> — is painted on our building and lived in
            daily routines: punctuality, respect, honest work and care for one another.
          </p>
        </div>
        <img
          src="/school/classroom.webp"
          alt="Classroom at Mihang'o"
          className="h-80 w-full rounded-lg object-cover"
        />
      </section>
      <section className="bg-paper px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold">Mission and values</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                t: "Excellence",
                d: "We expect careful work in class, in the laboratory and on the field.",
              },
              {
                t: "Integrity",
                d: "Honesty in assessments, courtesy in speech and responsibility for school property.",
              },
              {
                t: "Community",
                d: "A mixed school that welcomes every learner and works closely with families.",
              },
            ].map((v) => (
              <article key={v.t} className="rounded-lg border border-border bg-surface p-6">
                <h3 className="font-display text-xl font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm text-ink-soft">{v.d}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm text-ink-soft">
            Read the{" "}
            <Link to="/leadership" className="font-semibold text-crimson">
              Administration
            </Link>
            , or explore{" "}
            <Link to="/education" className="font-semibold text-crimson">
              our programmes
            </Link>
            .
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
