import { createFileRoute } from "@tanstack/react-router";
import { EnquireForm } from "@/components/site/enquire-form";
import { PageHero } from "@/components/site/page-hero";
import { phones, school } from "@/lib/school-data";

export const Route = createFileRoute("/enquire")({ component: EnquirePage });

function EnquirePage() {
  return (
    <>
      <PageHero
        kicker="Admissions"
        title="Enquire now"
        intro="Tell us about the learner. The office will follow up by phone or email."
        image="/school/study.webp"
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl font-semibold">Admissions office</h2>
          <p className="mt-4 text-ink-soft">
            Prefer to speak to someone? Call or email during school hours. Mention whether you are
            asking about the British curriculum, CBE, 8-4-4, or dini classes.
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {phones.map((p) => (
              <li key={p.href + p.display}>
                <a className="font-medium text-crimson" href={p.href}>
                  {p.display}
                </a>
                <span className="text-muted"> · {p.label}</span>
              </li>
            ))}
            <li>
              <a className="font-medium text-crimson" href={school.emailHref}>
                {school.email}
              </a>
            </li>
            <li className="text-ink-soft">{school.poBox}</li>
            <li className="text-ink-soft">{school.location}</li>
          </ul>
        </div>
        <EnquireForm />
      </section>
    </>
  );
}
