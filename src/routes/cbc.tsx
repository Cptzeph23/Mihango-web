import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/cbc")({ component: CbcPage });

function CbcPage() {
  return (
    <>
      <PageHero
        kicker="Education · CBE"
        title="Competency Based Education"
        intro="CBE Junior High is Grades 7–9. CBE Senior High is Grades 10–12. The British curriculum (Pearson Edexcel) and 8-4-4 run on the same campus."
        image="/school/classroom-wide.jpg"
      />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-ink-soft">
          At Mihang'o, Competency Based Education (CBE) is one of three academic systems. Junior
          High CBE is Grades 7–9. Senior High CBE is Grades 10–12. Families who want the British
          route take Pearson Edexcel iLower (Years 8–9), O-Level and A-Level instead, or alongside,
          as the office advises.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <Link
            to="/junior"
            className="rounded-lg border border-border bg-surface p-6 hover:border-crimson/40"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              Grades 7–9
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Junior High</h2>
            <p className="mt-2 text-sm text-ink-soft">
              A broad CBE foundation, with laboratory science, coding, languages and dini.
            </p>
          </Link>
          <Link
            to="/senior"
            className="rounded-lg border border-border bg-surface p-6 hover:border-crimson/40"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              Grades 10–12
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Senior High</h2>
            <p className="mt-2 text-sm text-ink-soft">
              All three pathways from Grade 10: STEM, Social Sciences, Sports and Arts.
            </p>
          </Link>
        </div>
        <h2 className="mt-12 font-display text-3xl font-semibold">Across Grade 7–10</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          <li>All subjects in the CBE learning areas</li>
          <li>Coding classes</li>
          <li>Foreign languages: French, Arabic and German</li>
          <li>Dini classes: Fiqh, Hadith and Qur'an</li>
        </ul>
        <Link
          to="/pathways"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-crimson"
        >
          Grade 10 pathways <ArrowRight className="size-4" />
        </Link>
        <img
          src="/school/lab-group.jpg"
          alt="CBE learners in a practical lesson"
          className="mt-8 h-72 w-full rounded-lg object-cover"
        />
      </section>
      <CtaBand
        title="Ask about CBE"
        text="Tell us about the learner. We will explain Junior High, Senior High and the Grade 10 pathways."
      />
    </>
  );
}
