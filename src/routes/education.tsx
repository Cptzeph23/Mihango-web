import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { PearsonMark } from "@/components/site/pearson-mark";
import { extras } from "@/lib/school-data";

export const Route = createFileRoute("/education")({ component: EducationPage });

function EducationPage() {
  return (
    <>
      <PageHero
        kicker="Education"
        title="How we teach"
        intro="Three academic systems on one campus: the British curriculum (Pearson Edexcel), CBE Junior and Senior High, and 8-4-4 Form 3–4 — with dini, languages and coding alongside."
        image="/school/lab-overview.jpg"
      />

      <section className="bg-ink px-5 py-12 text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <PearsonMark tone="cream" />
            <h2 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
              The British curriculum
            </h2>
            <p className="mt-4 text-cream/80">
              Pearson Edexcel accredited centre. The British pathway starts at Year 8: iLower in
              Years 8–9, O-Level (IGCSE) in Years 10–11, and A-Level in Years 12–13.
            </p>
            <Link
              to="/british"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cream"
            >
              British curriculum in full <ArrowRight className="size-4" />
            </Link>
          </div>
          <img
            src="/school/study.webp"
            alt="Focused British curriculum lesson"
            className="h-64 w-full rounded-lg object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-semibold">Junior High and Senior High</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Junior High and Senior High run two systems side by side: CBE, and the British
          curriculum.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            {
              href: "/junior",
              title: "Junior High",
              text: "CBE Grades 7–9 and British iLower (Years 8–9). A broad foundation with laboratory science, coding and languages.",
              img: "/school/lab-focus.jpg",
            },
            {
              href: "/senior",
              title: "Senior High",
              text: "CBE Grades 10–12 (STEM, Social Sciences, Sports and Arts) and British O-Level and A-Level.",
              img: "/school/flask.jpg",
            },
            {
              href: "/pathways",
              title: "CBE pathways",
              text: "All three Grade 10 pathways are offered: STEM, Social Sciences, and Sports and Arts.",
              img: "/school/computer.webp",
            },
          ].map((c) => (
            <Link key={c.href} to={c.href} className="group overflow-hidden rounded-lg border border-border bg-surface">
              <img src={c.img} alt="" className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-2xl font-semibold group-hover:text-crimson">{c.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-paper px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold">Also on this campus</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Link
              to="/kcse"
              className="rounded-lg border border-border bg-surface p-6 hover:border-crimson/40"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Form 3 · Form 4
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">8-4-4</h3>
              <p className="mt-2 text-sm text-ink-soft">
                KCSE Form 3 and Form 4, with the same laboratories, coding and sports as the rest
                of the school.
              </p>
            </Link>
            <Link
              to="/islamic"
              className="rounded-lg border border-border bg-surface p-6 hover:border-crimson/40"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Faith & languages
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">Dini and foreign languages</h3>
              <p className="mt-2 text-sm text-ink-soft">
                {extras.dini.join(", ")}. {extras.languages.join(", ")}. Taught alongside CBE,
                IGCSE and 8-4-4.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold">All subjects — plus extras</h2>
            <p className="mt-4 text-ink-soft">
              In Grades 7–10 and on the IGCSE pathway, learners take the full subject range. On
              top of that: coding in the computer laboratory; French, Arabic and German; and dini
              classes in Fiqh, Hadith and Qur'an.
            </p>
            <p className="mt-3 text-ink-soft">
              Laboratories are used, not locked. Learners measure, observe, record and discuss.
            </p>
          </div>
          <img src="/school/lab-students-burette.jpg" alt="Chemistry practical" className="h-72 w-full rounded-lg object-cover" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
