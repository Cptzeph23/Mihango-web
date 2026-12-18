import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    src: "/school/hero-lab.jpg",
    alt: "Learners in the Mihang'o science laboratory",
    position: "center 40%",
  },
  {
    src: "/school/classroom.webp",
    alt: "Learners raising their hands in class",
    position: "center 28%",
  },
  {
    src: "/school/friends.webp",
    alt: "Friends together on campus",
    position: "center 30%",
  },
  {
    src: "/school/football-play.jpg",
    alt: "Learners playing football on the school pitch",
    position: "center 40%",
  },
  {
    src: "/school/harvest-gate.jpg",
    alt: "Learners with a harvest from the school garden",
    position: "center 40%",
  },
  {
    src: "/school/students-huddle.jpg",
    alt: "Learners gathered on campus",
    position: "center 25%",
  },
  {
    src: "/school/computer-class.jpg",
    alt: "Learners in the computer laboratory",
    position: "center 35%",
  },
  {
    src: "/school/basketball.jpg",
    alt: "Learners on the basketball court",
    position: "center 40%",
  },
] as const;

const INTERVAL_MS = 5000;

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => {
        setOutgoing(current);
        return (current + 1) % SLIDES.length;
      });
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (outgoing === null) return;
    const t = window.setTimeout(() => setOutgoing(null), 1400);
    return () => window.clearTimeout(t);
  }, [outgoing]);

  return (
    <div className="absolute inset-0 z-0 isolate overflow-hidden bg-ink" aria-hidden="true">
      {SLIDES.map((slide, i) => {
        const on = i === index;
        const leaving = i === outgoing;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            className={cn("hero-slide", (on || leaving) && "is-panning")}
            style={{
              objectPosition: slide.position,
              opacity: on ? 1 : 0,
            }}
          />
        );
      })}
    </div>
  );
}
