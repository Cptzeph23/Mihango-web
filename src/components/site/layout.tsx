import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Footer } from "./footer";
import { Header } from "./header";

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathKey = useRouterState({
    select: (s) => s.location.pathname + s.location.hash,
  });
  const pending = useRouterState({
    select: (s) => s.isLoading || s.status === "pending",
  });

  return (
    <div className="flex min-h-svh flex-col bg-cream text-ink">
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-crimson transition-transform duration-300 ${
          pending ? "scale-x-100" : "scale-x-0"
        }`}
        aria-hidden
      />
      <Header />
      <main className="flex-1">
        <div key={pathKey} className="page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
