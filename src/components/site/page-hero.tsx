export function PageHero({
  kicker,
  title,
  intro,
  image,
}: {
  kicker?: string;
  title: string;
  intro?: string;
  image: string;
}) {
  return (
    <section className="relative isolate flex min-h-[46vh] items-end overflow-hidden bg-ink pt-28">
      <img
        src={image}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="page-hero-copy relative mx-auto w-full max-w-6xl px-5 pb-12 pt-16 text-cream">
        {kicker ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">
            {kicker}
          </p>
        ) : null}
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl">
          {title}
        </h1>
        {intro ? <p className="mt-4 max-w-2xl text-base text-cream/80 md:text-lg">{intro}</p> : null}
      </div>
    </section>
  );
}
