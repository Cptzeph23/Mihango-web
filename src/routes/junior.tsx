import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { PearsonMark } from "@/components/site/pearson-mark";
import { extras } from "@/lib/school-data";

export const Route = createFileRoute("/junior")({ component: JuniorPage });

function JuniorPage() {
  return (
    <>
      <PageHero
        kicker="Education · Junior High"
        title="Junior High School"
        intro="Two junior routes on one campus: CBE Grades 7–9, and the British curriculum — Pearson Edexcel iLower in Years 8–9."
        image="/school/lab-practical-class.jpg"
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-border bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              Grades 7–9
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">CBE Junior High</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Kenya's Competency Based Education: languages, mathematics, integrated science,
              social studies, pre-technical studies, creative arts and sports, agriculture and
              nutrition, and religious education.
            </p>
            <Link to="/cbc" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
              CBE in full <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-lg border border-border bg-surface p-6">
            <PearsonMark tone="dark" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              Years 8–9
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">British iLower</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Pearson Edexcel iLower in Years 8–9 — English, mathematics, sciences, humanities,
              languages and computing. The start of the British pathway, and the foundation for
              O-Level (IGCSE) in Years 10–11.
            </p>
            <Link to="/british" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
              British curriculum <ArrowRight className="size-4" />
            </Link>
          </article>
        </div>

        <h2 className="mt-12 font-display text-3xl font-semibold">All subjects, plus extras</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Across Grade 7–10 and IGCSE, learners take the full subject range, with extra classes
          beside the core timetable.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          <li>Coding classes in the computer laboratory</li>
          <li>Foreign languages: {extras.languages.join(", ")}</li>
          <li>Dini classes: {extras.dini.join(", ")}</li>
          <li>Games — {extras.sports.join(", ").toLowerCase()}</li>
        </ul>
        <p className="mt-6 text-ink-soft">
          Next:{" "}
          <Link to="/senior" className="font-semibold text-crimson">
            Senior High
          </Link>{" "}
          — CBE Grades 10–12, plus British O-Level and A-Level.
        </p>
        <img
          src="/school/lab-student-titration.jpg"
          alt="Junior learner during a science practical"
          className="mt-8 h-72 w-full rounded-lg object-cover"
        />
      </section>
      <CtaBand
        title="Ask about Junior High"
        text="Tell us whether you are looking at CBE Grades 7–9 or British iLower (Years 8–9). The office will follow up."
      />
    </>
  );
}
