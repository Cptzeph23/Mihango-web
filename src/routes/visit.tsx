import { createFileRoute } from "@tanstack/react-router";
import { EnquireForm } from "@/components/site/enquire-form";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/visit")({ component: VisitPage });

function VisitPage() {
  return (
    <>
      <PageHero
        kicker="Visit Us"
        title="Book a visit"
        intro="Walk the laboratories, classrooms and sports grounds. Use the form and mention a preferred day."
        image="/school/lab-overview.jpg"
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold">What you will see</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
            <li>Science laboratories in use</li>
            <li>Computer laboratory</li>
            <li>Classrooms and the main building</li>
            <li>Basketball court and games areas</li>
          </ul>
          <img
            src="/school/hero-lab.jpg"
            alt="Laboratory"
            className="mt-8 h-64 w-full rounded-lg object-cover"
          />
        </div>
        <EnquireForm />
      </section>
    </>
  );
}
