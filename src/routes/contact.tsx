import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { SchoolMap } from "@/components/site/school-map";
import { SocialLinks } from "@/components/site/social-links";
import { phones, school } from "@/lib/school-data";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Visit Us"
        title="Contact"
        intro="The school office is in Mihango, Nairobi, Kenya. Call, email, or send an enquiry."
        image="/school/building.webp"
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div className="space-y-4 text-ink-soft">
          <p>
            <strong className="text-ink">Address.</strong> {school.location}
          </p>
          <p>
            <strong className="text-ink">Postal.</strong> {school.poBox}
          </p>
          <div>
            <strong className="text-ink">Phone.</strong>
            <ul className="mt-2 space-y-1">
              {phones.map((p) => (
                <li key={p.href + p.display}>
                  <span className="text-muted">{p.label}.</span>{" "}
                  <a className="text-crimson" href={p.href}>
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p>
            <strong className="text-ink">Email.</strong>{" "}
            <a className="text-crimson" href={school.emailHref}>
              {school.email}
            </a>
          </p>
          <div>
            <strong className="text-ink">Social.</strong>
            <SocialLinks tone="crimson" className="mt-3" />
          </div>
          <p>
            <strong className="text-ink">Curriculum.</strong> {school.pearson}. The British
            pathway starts at Year 8 (iLower Years 8–9, O-Level Years 10–11, A-Level Years 12–13),
            CBE Junior High (Grades 7–9) and Senior High (Grades 10–12), and 8-4-4 Form 3–4.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <Button asChild>
              <Link to="/enquire">Enquire Now</Link>
            </Button>
            <Button asChild variant="dark">
              <Link to="/visit">Book a Visit</Link>
            </Button>
          </div>
        </div>
        <SchoolMap />
      </section>
    </>
  );
}
