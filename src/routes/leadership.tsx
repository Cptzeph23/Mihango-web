import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { ProfilePhoto } from "@/components/site/profile-photo";
import {
  chiefPrincipalMessage,
  directorMessage,
  principalMessage,
} from "@/lib/school-data";

export const Route = createFileRoute("/leadership")({ component: LeadershipPage });

function LeadershipPage() {
  return (
    <>
      <PageHero
        kicker="Administration"
        title="Administration"
        intro="The Director, Chief Principal and Principal lead Mihang'o. Teachers work under that office, not beside it."
        image="/school/building.webp"
      />

      <section className="mx-auto max-w-6xl space-y-16 px-5 py-16">
        <article className="grid items-start gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
          <div>
            <ProfilePhoto src={directorMessage.photo} alt="Director, portrait to follow" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              {directorMessage.role}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
              {directorMessage.title}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold">The Director</h2>
            {directorMessage.paragraphs.map((p) => (
              <p key={p.slice(0, 48)} className="mt-4 text-ink-soft">
                {p}
              </p>
            ))}
            <p className="mt-6 font-display text-2xl font-semibold text-crimson">
              {directorMessage.close}
            </p>
          </div>
        </article>
      </section>

      <section className="bg-paper px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
            School leadership
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold md:text-4xl">
            The Chief Principal and the Principal
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <article className="rounded-lg border border-border bg-surface p-6 md:p-8">
              <ProfilePhoto
                src={chiefPrincipalMessage.photo}
                alt="The Chief Principal of Mihang'o Junior and Senior High School"
                objectPosition="center 12%"
                className="mx-auto max-w-[220px]"
              />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                {chiefPrincipalMessage.title}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">Chief Principal</h3>
              {chiefPrincipalMessage.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-sm text-ink-soft">
                  {p}
                </p>
              ))}
              <p className="mt-5 font-display text-xl font-semibold text-crimson">
                {chiefPrincipalMessage.close}
              </p>
            </article>

            <article className="rounded-lg border border-border bg-surface p-6 md:p-8">
              <ProfilePhoto
                src={principalMessage.photo}
                alt="The Principal of Mihang'o Junior and Senior High School"
                objectPosition="center 18%"
                className="mx-auto max-w-[220px]"
              />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                {principalMessage.title}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">Principal</h3>
              {principalMessage.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-sm text-ink-soft">
                  {p}
                </p>
              ))}
              <p className="mt-5 font-display text-xl font-semibold">{principalMessage.close}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Faculty</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">Our teachers</h2>
          <div className="mt-8 overflow-hidden rounded-lg border border-border bg-surface">
            <img
              src="/school/teachers.jpg"
              alt="Members of the teaching staff outside the school building"
              className="h-80 w-full object-cover object-[center_35%] md:h-[28rem]"
            />
            <div className="p-6 md:p-8">
              <p className="max-w-2xl text-ink-soft">
                A dedicated team teaches the British curriculum, CBE, 8-4-4, the Islamic programme
                and the American pathway, in the classroom, the laboratory and on the field.
                Parents book appointments through the school office.
              </p>
              <p className="mt-4 max-w-2xl text-ink-soft">
                For admissions questions, start with an enquiry form or a phone call. Read about
                our{" "}
                <Link to="/british" className="font-semibold text-crimson">
                  British curriculum
                </Link>
                ,{" "}
                <Link to="/cbc" className="font-semibold text-crimson">
                  CBE
                </Link>
                ,{" "}
                <Link to="/kcse" className="font-semibold text-crimson">
                  8-4-4
                </Link>{" "}
                and{" "}
                <Link to="/islamic" className="font-semibold text-crimson">
                  Islamic curriculum
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
