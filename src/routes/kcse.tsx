import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/kcse")({ component: KcsePage });

function KcsePage() {
  return (
    <>
      <PageHero
        kicker="Education · 8-4-4"
        title="Form 3 and Form 4"
        intro="The 8-4-4 pathway continues at Mihang'o for Form 3 and Form 4, with the same laboratories, computer rooms and games as the rest of the campus."
        image="/school/classroom.webp"
      />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-ink-soft">
          Families still on Kenya's 8-4-4 system can complete Form 3 and Form 4 here. Learners
          follow the KCSE subject range — languages, mathematics, sciences, humanities and
          applied subjects — with regular practical work.
        </p>
        <h2 className="mt-10 font-display text-3xl font-semibold">On this pathway</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
          <li>Form 3 and Form 4 only</li>
          <li>Full subject range, including science practicals in equipped laboratories</li>
          <li>Coding classes in the computer laboratory</li>
          <li>Foreign languages: French, Arabic and German</li>
          <li>Dini classes in Fiqh, Hadith and Qur'an</li>
        </ul>
        <p className="mt-6 text-ink-soft">
          8-4-4 sits beside CBE Junior and Senior High and the Pearson Edexcel British pathway. Ask
          the office how a learner's current year maps onto Form 3 or Form 4.
        </p>
        <Link
          to="/education"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-crimson"
        >
          All programmes <ArrowRight className="size-4" />
        </Link>
        <img
          src="/school/study.webp"
          alt="Learners in class on the 8-4-4 pathway"
          className="mt-8 h-72 w-full rounded-lg object-cover"
        />
      </section>
      <CtaBand
        title="Ask about Form 3 or Form 4"
        text="Tell us about the learner. The office will explain how 8-4-4 sits with CBE and Pearson Edexcel on this campus."
      />
    </>
  );
}
