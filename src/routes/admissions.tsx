import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { SchoolMap } from "@/components/site/school-map";
import { school } from "@/lib/school-data";

export const Route = createFileRoute("/admissions")({ component: AdmissionsPage });

function AdmissionsPage() {
  return (
    <>
      <PageHero
        kicker="Admissions"
        title="How to apply"
        intro="The British curriculum (Pearson Edexcel), CBE Junior and Senior High, and 8-4-4 Form 3-4. Start with an enquiry, then visit."
        image="/school/portrait.webp"
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <ol className="grid gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Enquire",
              d: "Complete the online form with parent and learner details, or call the office. Tell us whether you want the British curriculum, CBE, 8-4-4, or dini alongside.",
            },
            {
              n: "02",
              t: "Visit",
              d: "Tour the laboratories, classrooms and grounds. Meet a member of staff.",
            },
            {
              n: "03",
              t: "Enrol",
              d: "Submit required documents, confirm the programme, and complete fee arrangements with the office.",
            },
          ].map((s) => (
            <li key={s.n} className="rounded-lg border border-border bg-surface p-6">
              <p className="text-xs font-semibold tabular-nums text-crimson">{s.n}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">{s.t}</h2>
              <p className="mt-2 text-sm text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link to="/enquire">Start an enquiry</Link>
          </Button>
        </div>
      </section>
      <section id="fees" className="bg-paper px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold">Fees and uniform</h2>
          <p className="mt-4 text-ink-soft">
            Fee structures are issued by the school office and may vary by programme and term.
            Please request the current schedule when you enquire. Learners wear the maroon school
            uniform shown across campus; laboratory coats are used during science practicals.
          </p>
          <p className="mt-3 text-ink-soft">
            Documents typically requested: birth certificate or ID, previous school report, and
            parent/guardian contacts.
          </p>
        </div>
      </section>
      <section id="map" className="scroll-mt-28 px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Location</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">Find the school</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            We are in {school.location}. Use the map to plan your visit, then send an
            enquiry or call the office.
          </p>
          <SchoolMap className="mt-8" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
