import { school } from "@/lib/school-data";
import { cn } from "@/lib/utils";

const links = [
  { label: "Facebook", href: school.facebook, icon: FacebookIcon },
  { label: "Instagram", href: school.instagram, icon: InstagramIcon },
  { label: "TikTok", href: school.tiktok, icon: TikTokIcon },
  { label: "LinkedIn", href: school.linkedin, icon: LinkedInIcon },
] as const;

export function SocialLinks({
  className,
  tone = "cream",
}: {
  className?: string;
  tone?: "cream" | "crimson";
}) {
  const color = tone === "crimson" ? "text-crimson hover:text-crimson-dark" : "text-cream/80 hover:text-cream";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={cn("inline-flex size-9 items-center justify-center rounded-full border border-current/20 transition-colors", color)}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.6-1.3H17V3h-2.1C12.3 3 11 4.5 11 6.6v1.9H9v2.6h2V21h3.5v-9.9h2.3l.4-2.6h-2.7z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 1.8H8A3.2 3.2 0 0 0 4.8 8v8A3.2 3.2 0 0 0 8 19.2h8A3.2 3.2 0 0 0 19.2 16V8A3.2 3.2 0 0 0 16 4.8zM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.7A2.1 2.1 0 1 0 14.1 12 2.1 2.1 0 0 0 12 9.9zM17.15 7.1a.95.95 0 1 1-.95.95.95.95 0 0 1 .95-.95z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M14.2 3h2.3c.2 1.6 1.1 3 2.4 3.8 1 .6 2.1.9 3.1 1v2.4c-1.4 0-2.8-.4-4.1-1.1v6.6A6.7 6.7 0 1 1 11 8.9v2.5a4.2 4.2 0 1 0 3.2 4.1V3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M6.5 9.5H4V20h2.5zM5.25 4A1.55 1.55 0 1 0 5.26 7.1 1.55 1.55 0 0 0 5.25 4zM20 20h-2.5v-5.6c0-1.54-.55-2.6-1.92-2.6A2.07 2.07 0 0 0 13.6 13a.5.5 0 0 0 0 .14V20H11.1s.05-9.3 0-10.26h2.5v1.45A3.13 3.13 0 0 1 16.4 9.4C18.5 9.4 20 10.8 20 14.08z" />
    </svg>
  );
}
