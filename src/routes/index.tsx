import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Code2, Languages, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { HeroSlideshow } from "@/components/site/hero-slideshow";
import { PearsonMark } from "@/components/site/pearson-mark";
import { ProfilePhoto } from "@/components/site/profile-photo";
import { chiefPrincipalMessage, extras, principalMessage } from "@/lib/school-data";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink md:min-h-[92vh] md:items-center">
        <HeroSlideshow />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <div className="relative z-[2] mx-auto w-full max-w-6xl px-5 pb-12 pt-28 text-cream md:pb-16 md:pt-36">
          <PearsonMark tone="cream" />
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.12] md:mt-5 md:text-6xl md:leading-[1.1]">
            Welcome to Mihang'o Junior & Senior High School
          </h1>
          <p className="mt-4 max-w-xl text-base text-cream/85 md:mt-5 md:text-lg">
            CBE, the British curriculum (Pearson Edexcel), and 8-4-4 Form 3–4 — on one campus in
            Mihango, Nairobi.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
            <Button asChild size="lg">
              <Link to="/enquire">Enquire Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/british">The British pathway</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-crimson px-5 py-10 text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {[
            {
              k: "British · Pearson Edexcel",
              t: "iLower · O-Level · A-Level",
              d: "Accredited centre. The pathway starts at Year 8: iLower in Years 8–9, O-Level in Years 10–11, A-Level in Years 12–13.",
            },
            {
              k: "CBE",
              t: "Junior & Senior High",
              d: "Junior High Grades 7–9. Senior High Grades 10–12, with all three pathways from Grade 10.",
            },
            {
              k: "8-4-4",
              t: "Form 3 & Form 4",
              d: "KCSE Form 3 and Form 4 continue on this campus for families on the 8-4-4 route.",
            },
          ].map((s) => (
            <div key={s.t}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/65">{s.k}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold">{s.t}</h2>
              <p className="mt-2 text-sm text-cream/80">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
          <img
            src="/school/building.webp"
            alt="School building with Fountain of Excellence motto"
            className="h-[380px] w-full rounded-lg object-cover"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Our school</p>
            <h2 className="mt-3 font-display text-4xl font-semibold">A fountain of excellence in Mihango</h2>
            <p className="mt-4 text-ink-soft">
              Mihang'o is a mixed day school. The British curriculum — Pearson Edexcel from Year 8
              (iLower Years 8–9, O-Level and A-Level) — runs as an accredited centre. Junior High
              and Senior High also follow CBE. 8-4-4 continues for Form 3 and Form 4.
            </p>
            <p className="mt-3 text-ink-soft">
              Across Grade 7–10 and IGCSE we offer the full subject range, plus coding, French,
              Arabic and German, and dini classes in Fiqh, Hadith and Qur'an.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-crimson"
            >
              About the school <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
            Four programmes
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold">
            CBE, British, 8-4-4 and dini — on one campus
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Link
              to="/british"
              className="group relative overflow-hidden rounded-lg bg-ink text-cream md:col-span-2"
            >
              <img
                src="/school/lab-focus.jpg"
                alt=""
                className="absolute inset-0 size-full object-cover opacity-40 transition-opacity group-hover:opacity-50"
              />
              <div className="relative flex min-h-[240px] flex-col justify-end p-7 md:min-h-[280px] md:p-9">
                <PearsonMark tone="cream" className="mb-4 w-fit" />
                <h3 className="font-display text-3xl font-semibold md:text-4xl">British curriculum</h3>
                <p className="mt-2 max-w-lg text-sm text-cream/80">
                  Pearson Edexcel accredited centre. Starts at Year 8: iLower in Years 8–9,
                  O-Level (IGCSE) in Years 10–11, A-Level in Years 12–13.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  Explore the British pathway <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
            <Link
              to="/cbc"
              className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-crimson/40"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Grades 7–9 · 10–12
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">CBE Junior & Senior High</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Junior High Grades 7–9. Senior High Grades 10–12, with STEM, Social Sciences, and
                Sports and Arts from Grade 10.
              </p>
            </Link>
            <Link
              to="/kcse"
              className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-crimson/40"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Form 3 · Form 4
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">8-4-4</h3>
              <p className="mt-2 text-sm text-ink-soft">
                KCSE Form 3 and Form 4, with laboratory science, coding and the same campus sports
                programme.
              </p>
            </Link>
            <Link
              to="/islamic"
              className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-crimson/40 md:col-span-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Dini · Languages · Coding
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">Alongside every pathway</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Fiqh, Hadith and Qur'an. French, Arabic and German. Coding in the computer lab —
                offered with Grade 7–10 and IGCSE.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Why Mihang'o</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-semibold">
            Practical learning, strong values, real community
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Award,
                title: "Pearson accredited",
                text: "Official Pearson Edexcel centre for iLower, O-Level and A-Level.",
              },
              {
                icon: Code2,
                title: "Coding & languages",
                text: `Coding classes, plus ${extras.languages.join(", ")}.`,
              },
              {
                icon: Languages,
                title: "Dini classes",
                text: `${extras.dini.join(", ")} — faith and character beside scholarship.`,
              },
              {
                icon: Trophy,
                title: "Sport",
                text: extras.sports.join(", ") + ".",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-lg border border-border bg-surface p-6">
                <item.icon className="size-6 text-crimson" />
                <h3 className="mt-4 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-2">
          <Link to="/junior" className="group relative overflow-hidden rounded-lg">
            <img
              src="/school/lab-focus.jpg"
              alt=""
              className="h-80 w-full object-cover opacity-70 transition-opacity group-hover:opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-cream/70">
                CBE 7–9 · British Years 8–9
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold">Junior High School</h3>
              <p className="mt-2 max-w-sm text-sm text-cream/80">
                CBE Grades 7–9 and Pearson Edexcel iLower (Years 8–9), with coding, languages and
                dini beside the core subjects.
              </p>
            </div>
          </Link>
          <Link to="/senior" className="group relative overflow-hidden rounded-lg">
            <img
              src="/school/teacher-smile.jpg"
              alt=""
              className="h-80 w-full object-cover opacity-70 transition-opacity group-hover:opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-cream/70">
                CBE 10–12 · O-Level · A-Level
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold">Senior High School</h3>
              <p className="mt-2 max-w-sm text-sm text-cream/80">
                CBE pathways from Grade 10, plus British O-Level and A-Level as a Pearson Edexcel
                centre.
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
            Administration
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            Word from the Chief Principal and the Principal
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="flex gap-5 rounded-lg border border-border bg-surface p-5">
              <ProfilePhoto
                src={chiefPrincipalMessage.photo}
                alt="The Chief Principal"
                objectPosition="center 12%"
                className="h-28 w-24 shrink-0 aspect-auto"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                  {chiefPrincipalMessage.title}
                </p>
                <p className="mt-2 text-sm text-ink-soft">{chiefPrincipalMessage.paragraphs[0]}</p>
                <p className="mt-3 text-sm font-semibold text-crimson">{chiefPrincipalMessage.close}</p>
              </div>
            </article>
            <article className="flex gap-5 rounded-lg border border-border bg-surface p-5">
              <ProfilePhoto
                src={principalMessage.photo}
                alt="The Principal"
                objectPosition="center 18%"
                className="h-28 w-24 shrink-0 aspect-auto"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                  {principalMessage.title}
                </p>
                <p className="mt-2 text-sm text-ink-soft">{principalMessage.paragraphs[0]}</p>
                <p className="mt-3 text-sm font-semibold">{principalMessage.close}</p>
              </div>
            </article>
          </div>
          <Link
            to="/leadership"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-crimson"
          >
            Meet the administration <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-paper px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">Campus life</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">See the school</h2>
            </div>
            <Link to="/gallery" className="hidden text-sm font-semibold text-crimson sm:inline-flex">
              Full gallery
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              "/school/lab-practical-class.jpg",
              "/school/football-play.jpg",
              "/school/computer-class.jpg",
              "/school/harvest-gate.jpg",
            ].map((src) => (
              <img key={src} src={src} alt="" className="h-44 w-full rounded-md object-cover md:h-52" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
