import { Link } from "@tanstack/react-router";
import { phones, school } from "@/lib/school-data";
import { SocialLinks } from "@/components/site/social-links";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <img src="/school/crest.png" alt="" className="mb-4 h-14 w-14 object-contain" />
          <p className="font-display text-xl font-semibold">{school.shortName}</p>
          <p className="mt-1 text-sm text-cream/70">{school.motto}</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream/55">
            {school.pearson}
          </p>
          <p className="mt-4 text-sm text-cream/65">{school.location}</p>
          <p className="mt-1 text-sm text-cream/65">{school.poBox}</p>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream/55">
            Explore
          </h2>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <Link to="/about" className="hover:text-cream">
                Our School
              </Link>
            </li>
            <li>
              <Link to="/leadership" className="hover:text-cream">
                Administration
              </Link>
            </li>
            <li>
              <Link to="/british" className="hover:text-cream">
                British Curriculum
              </Link>
            </li>
            <li>
              <Link to="/cbc" className="hover:text-cream">
                CBE
              </Link>
            </li>
            <li>
              <Link to="/kcse" className="hover:text-cream">
                8-4-4
              </Link>
            </li>
            <li>
              <Link to="/islamic" className="hover:text-cream">
                Dini & Languages
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-cream">
                Gallery
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream/55">
            Admissions
          </h2>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <Link to="/admissions" className="hover:text-cream">
                How to Apply
              </Link>
            </li>
            <li>
              <Link to="/enquire" className="hover:text-cream">
                Enquire Now
              </Link>
            </li>
            <li>
              <Link to="/visit" className="hover:text-cream">
                Book a Visit
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-cream">
                News
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream/55">
            Contact
          </h2>
          <ul className="space-y-2 text-sm text-cream/80">
            {phones.map((p) => (
              <li key={p.href + p.display}>
                <a href={p.href} className="hover:text-cream">
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={school.emailHref} className="hover:text-cream">
                {school.email}
              </a>
            </li>
            <li>
              <SocialLinks className="pt-1" />
            </li>
            <li>
              <a href={school.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-cream">
                Find us on Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {school.name}. All rights reserved.</span>
          <span>{school.motto}</span>
        </div>
      </div>
    </footer>
  );
}
