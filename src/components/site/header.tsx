import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, school } from "@/lib/school-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [menuLocked, setMenuLocked] = useState(false);
  const skipLock = useRef(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileSection(null);
    if (skipLock.current) {
      skipLock.current = false;
      return;
    }
    setMenuLocked(true);
  }, [pathname]);

  const closeMenus = () => {
    setMenuLocked(true);
    setOpen(false);
    setMobileSection(null);
  };

  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        solid ? "bg-ink text-cream shadow-md" : "bg-ink/55 text-cream backdrop-blur-sm",
      )}
    >
      <div className="hidden border-b border-cream/10 bg-crimson-dark md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-5 text-xs tracking-wide text-cream/85">
          <span className="truncate">{school.pearson} · {school.location}</span>
          <div className="flex items-center gap-5">
            <a href={school.phoneHref} className="inline-flex items-center gap-1.5 hover:text-cream">
              <Phone className="size-3" />
              {school.phone}
            </a>
            <a href={school.emailHref} className="hover:text-cream">
              {school.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={closeMenus}>
          <img src="/school/crest.png" alt="" className="h-12 w-12 shrink-0 object-contain" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-semibold tracking-tight">
              Mihang'o
            </span>
            <span className="block truncate text-[11px] uppercase tracking-[0.16em] text-cream/70">
              Junior & Senior
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Main"
          onMouseLeave={() => setMenuLocked(false)}
        >
          {navigation.map((item) => {
            const hasMenu = Boolean(item.children?.length);
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`)) ||
              Boolean(item.children?.some((c) => pathname === c.href.split("#")[0]));

            if (!hasMenu) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMenus}
                  className={cn(
                    "inline-flex h-11 items-center px-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-cream/90 transition-colors hover:text-cream",
                    active && "text-cream",
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.label} className="group relative">
                <Link
                  to={item.href}
                  onClick={closeMenus}
                  className={cn(
                    "inline-flex h-11 items-center gap-1 px-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-cream/90 transition-colors hover:text-cream",
                    active && "text-cream",
                  )}
                >
                  {item.label}
                  <ChevronDown className="size-3.5 opacity-70" />
                </Link>
                <div
                  className={cn(
                    "invisible absolute left-0 top-full z-50 min-w-64 origin-top pt-2 opacity-0 transition-opacity duration-150",
                    !menuLocked && "group-hover:visible group-hover:opacity-100",
                  )}
                >
                  <div className="rounded-md border border-border bg-cream py-2 text-ink shadow-lg">
                    {item.children?.map((child) => {
                      const [path, hash] = child.href.split("#");
                      return (
                        <Link
                          key={child.href + child.label}
                          to={path}
                          hash={hash}
                          onClick={closeMenus}
                          className="block px-4 py-2.5 hover:bg-paper"
                        >
                          <span className="block text-sm font-medium">{child.label}</span>
                          {child.hint ? (
                            <span className="block text-xs text-muted">{child.hint}</span>
                          ) : null}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/enquire" onClick={closeMenus}>Enquire Now</Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-cream/10 bg-ink lg:hidden">
          <nav className="px-4 py-3" aria-label="Mobile">
            {navigation.map((item) => {
              const hasMenu = Boolean(item.children?.length);
              if (!hasMenu) {
                return (
                  <div key={item.label} className="border-b border-cream/10">
                    <Link
                      to={item.href}
                      onClick={closeMenus}
                      className="flex h-12 w-full items-center text-left text-sm font-semibold uppercase tracking-[0.12em]"
                    >
                      {item.label}
                    </Link>
                  </div>
                );
              }
              const expanded = mobileSection === item.label;
              return (
                <div key={item.label} className="border-b border-cream/10">
                  <button
                    type="button"
                    className="flex h-12 w-full items-center justify-between text-left text-sm font-semibold uppercase tracking-[0.12em]"
                    onClick={() => setMobileSection(expanded ? null : item.label)}
                    aria-expanded={expanded}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
                  </button>
                  {expanded ? (
                    <div className="pb-3">
                      {item.children?.map((child) => {
                        const [path, hash] = child.href.split("#");
                        return (
                          <Link
                            key={child.href + child.label}
                            to={path}
                            hash={hash}
                            onClick={closeMenus}
                            className="block py-2 pl-2 text-sm text-cream/80"
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
            <Link
              to="/enquire"
              onClick={closeMenus}
              className="mt-4 flex h-12 items-center justify-center rounded-md bg-crimson text-sm font-semibold"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
