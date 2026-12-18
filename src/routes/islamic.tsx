import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { extras } from "@/lib/school-data";

export const Route = createFileRoute("/islamic")({ component: IslamicPage });

function IslamicPage() {
  return (
    <>
      <PageHero
        kicker="Education · Dini & languages"
        title="Faith, language and coding"
        intro="Dini classes in Fiqh, Hadith and Qur'an. Foreign languages: French, Arabic and German. Coding in the computer laboratory — offered with Grade 7–10 and IGCSE."
        image="/school/briefing.jpg"
      />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-ink-soft">
          These extras sit with every academic system on campus — CBE Junior and Senior High,
          Pearson Edexcel IGCSE, and 8-4-4 Form 3–4 — so a learner does not have to choose between
          scholarship, faith and language.
        </p>
        <h2 className="mt-10 font-display text-3xl font-semibold">Dini classes</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          {extras.dini.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="mt-3 text-ink-soft">
          Recitation, understanding and character: honesty, courtesy, punctuality and care for
          others.
        </p>
        <h2 className="mt-10 font-display text-3xl font-semibold">Foreign languages</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          {extras.languages.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <h2 className="mt-10 font-display text-3xl font-semibold">Coding</h2>
        <p className="mt-3 text-ink-soft">
          Additional coding classes run in the computer laboratory, alongside ICT in CBE, IGCSE
          and 8-4-4.
        </p>
        <p className="mt-6 text-ink-soft">
          Learners of every background are welcome. Dini is offered with respect, not as a barrier
          to joining the school.
        </p>
        <Link
          to="/education"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-crimson"
        >
          All programmes <ArrowRight className="size-4" />
        </Link>
        <img
          src="/school/computer-class.jpg"
          alt="Learners in the computer laboratory"
          className="mt-8 h-72 w-full rounded-lg object-cover object-[center_40%]"
        />
      </section>
      <CtaBand
        title="Ask about dini, languages or coding"
        text="When you enquire, mention the extras you would like alongside CBE, Pearson Edexcel or 8-4-4."
      />
    </>
  );
}
