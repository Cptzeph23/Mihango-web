import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function CtaBand({
  title = "Ready to join the Fountain of Excellence?",
  text = "Enquire about the British curriculum, CBE or 8-4-4, or book a visit to see the laboratories, classrooms and sports grounds.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-crimson px-5 py-16 text-cream">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/85">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="solidLight">
            <Link to="/enquire">Enquire Now</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/visit">Book a Visit</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
