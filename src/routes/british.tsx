import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, Globe, GraduationCap, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { PearsonMark } from "@/components/site/pearson-mark";
import { extras, school } from "@/lib/school-data";

export const Route = createFileRoute("/british")({ component: BritishPage });

function BritishPage() {
  return (
    <>
      <PageHero
        kicker="Education · British curriculum"
        title="The British curriculum"
        intro="Mihang'o is a Pearson Edexcel accredited centre. The British pathway starts at Year 8: iLower in Years 8–9, O-Level in Years 10–11, and A-Level in Years 12–13."
        image="/school/study.webp"
      />

      <section className="bg-ink px-5 py-8 text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <PearsonMark tone="cream" />
          <p className="max-w-xl text-sm text-cream/75">
            iLower (Years 8–9), O-Level (IGCSE) and A-Level, examined to Pearson Edexcel standards
            on this campus.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
            Accredited centre
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            A globally recognised pathway, taught with Kenyan care
          </h2>
          <p className="mt-4 text-ink-soft">
            Families choose Mihang'o for a British education that does not feel distant. Learners
            follow Pearson Edexcel from Year 8 — iLower, then O-Level and A-Level — without
            changing schools.
          </p>
          <p className="mt-3 text-ink-soft">
            On the IGCSE years we offer the full subject range, plus coding, French, Arabic and
            German, and dini classes in Fiqh, Hadith and Qur'an.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/enquire">Enquire about a place</Link>
            </Button>
            <Button asChild variant="dark">
              <Link to="/education">All programmes</Link>
            </Button>
          </div>
        </div>
        <img
          src="/school/classroom.webp"
          alt="Learners in a British curriculum lesson"
          className="h-80 w-full rounded-lg object-cover"
        />
      </section>

      <section className="bg-paper px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold">iLower, O-Level, A-Level</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            One school, three stages. Each year builds on the last.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                stage: "Years 8–9",
                title: "iLower",
                text: "The British pathway starts here. Pearson iLower in Years 8–9 — English, mathematics, sciences, humanities, languages and computing. Habits of writing, practical work and independent study are set in these years.",
              },
              {
                stage: "Years 10–11",
                title: "O-Level (IGCSE)",
                text: "Junior secondary on the British pathway. Pearson Edexcel International GCSE — the full subject range, plus coding, foreign languages and dini.",
              },
              {
                stage: "Years 12–13",
                title: "A-Level",
                text: "Pearson Edexcel International A-Levels. Deeper subject mastery for university in Kenya, the UK and worldwide.",
              },
            ].map((s) => (
              <article key={s.stage} className="flex flex-col rounded-lg border border-border bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                  {s.stage}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm text-ink-soft">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-semibold">What Pearson Edexcel gives a learner</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {[
            {
              icon: Globe,
              t: "Recognised worldwide",
              d: "O-Level and A-Level qualifications are accepted by universities in Kenya, the UK, and across the world.",
            },
            {
              icon: Award,
              t: "Accredited centre",
              d: `${school.name} is a Pearson Edexcel accredited centre. Examinations are sat under official standards, on our campus.`,
            },
            {
              icon: Microscope,
              t: "Practical science",
              d: "Edexcel science is not only theory. Our laboratories are used weekly — titration, observation, measurement and written records.",
            },
            {
              icon: GraduationCap,
              t: "A clear sixth form",
              d: "A-Level is the natural next step after O-Level. Learners stay with teachers who already know their strengths.",
            },
            {
              icon: BookOpen,
              t: "English as the medium",
              d: "Lessons, assessments and laboratory reports are in English, preparing learners for international higher education.",
            },
            {
              icon: Award,
              t: "Coding, languages, dini",
              d: `Alongside IGCSE: coding; ${extras.languages.join(", ")}; and ${extras.dini.join(", ")}.`,
            },
          ].map((item) => (
            <article key={item.t} className="rounded-lg border border-border bg-surface p-6">
              <item.icon className="size-6 text-crimson" />
              <h3 className="mt-4 font-display text-xl font-semibold">{item.t}</h3>
              <p className="mt-2 text-sm text-ink-soft">{item.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <img
            src="/school/titration.jpg"
            alt="Chemistry practical supporting Edexcel science"
            className="h-72 w-full rounded-lg object-cover"
          />
          <div>
            <h2 className="font-display text-3xl font-semibold">Also on this campus</h2>
            <p className="mt-4 text-ink-soft">
              CBE Junior High (Grades 7–9) and Senior High (Grades 10–12) run alongside the British
              pathway. 8-4-4 continues for Form 3 and Form 4.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/cbc" className="text-sm font-semibold text-crimson">
                CBE <ArrowRight className="inline size-4" />
              </Link>
              <Link to="/kcse" className="text-sm font-semibold text-crimson">
                8-4-4 Form 3–4 <ArrowRight className="inline size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ask about Pearson Edexcel"
        text="Tell us whether you are looking at Years 8–9 (iLower), O-Level or A-Level. The office will follow up."
      />
    </>
  );
}
