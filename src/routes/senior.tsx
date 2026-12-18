import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { PearsonMark } from "@/components/site/pearson-mark";
import { extras } from "@/lib/school-data";

export const Route = createFileRoute("/senior")({ component: SeniorPage });

function SeniorPage() {
  return (
    <>
      <PageHero
        kicker="Education · Senior High"
        title="Senior High School"
        intro="Two senior routes on one campus: CBE Grades 10–12 with all three pathways, and the British curriculum — O-Level (IGCSE) in Years 10–11 and A-Level in Years 12–13."
        image="/school/lab-students-burette.jpg"
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-border bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              Grades 10–12
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">CBE Senior High</h2>
            <p className="mt-3 text-sm text-ink-soft">
              From Grade 10, every learner takes one of three pathways. All three are offered here.
            </p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink-soft">
              {extras.pathways.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link to="/pathways" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
              CBE pathways <ArrowRight className="size-4" />
            </Link>
          </article>
          <article className="rounded-lg border border-border bg-surface p-6">
            <PearsonMark tone="dark" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              Years 10–13
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">British O-Level and A-Level</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Pearson Edexcel O-Level (IGCSE) in Years 10–11, then A-Level in Years 12–13.
              Examinations are sat on campus as an accredited centre.
            </p>
            <Link to="/british" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
              British curriculum <ArrowRight className="size-4" />
            </Link>
          </article>
        </div>

        <p className="mt-10 max-w-2xl text-ink-soft">
          Grade 10 and the IGCSE years keep the extras: the full subject range, coding, French,
          Arabic and German, and dini classes in Fiqh, Hadith and Qur'an. Laboratory work becomes
          more precise — titration, careful measurement, and independent recording of results.
        </p>
        <p className="mt-3 max-w-2xl text-ink-soft">
          We expect Senior students to lead by example: punctuality, mentoring younger learners,
          and taking responsibility in games and clubs.
        </p>
        <img
          src="/school/lab-practical-class.jpg"
          alt="Senior science practical"
          className="mt-8 h-72 w-full rounded-lg object-cover"
        />
      </section>
      <CtaBand
        title="Ask about Senior High"
        text="Tell us whether you are looking at CBE pathways, O-Level or A-Level. The office will follow up."
      />
    </>
  );
}
