import { school } from "@/lib/school-data";
import { cn } from "@/lib/utils";

export function SchoolMap({
  className,
  heightClass = "h-80 md:h-[28rem]",
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-border bg-paper", className)}>
      <iframe
        title="Mihang'o Junior & Senior High School on Google Maps"
        src={school.mapsEmbed}
        className={cn("w-full border-0", heightClass)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 text-sm">
        <p className="text-ink-soft">
          {school.location} · {school.poBox}
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="font-semibold text-crimson" href={school.mapsUrl} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
          <a
            className="font-semibold text-crimson"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(school.plusCode + ", Nairobi")}`}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
          </a>
        </div>
      </div>
    </div>
  );
}
