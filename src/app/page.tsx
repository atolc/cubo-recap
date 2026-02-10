import Timeline, { type MasterclassEntry } from "@/components/layout/Timeline";
import HeroSection from "@/components/layout/HeroSection";

const masterclasses: MasterclassEntry[] = [
  {
    slug: "1-why-bitcoin",
    title: "Foundations of Bitcoin: Why Bitcoin?",
    date: "05 Febrero 2025",
    tags: ["Bitcoin", "Money", "Austrian Economics", "Cypherpunks"],
    description:
      "De las conchas al codigo soberano. La evolucion del dinero a traves de sus cuatro funciones: reserva de valor, medio de intercambio, unidad de cuenta y sistema de control.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Timeline
          </p>
          <h2 className="mt-2 text-lg font-semibold tracking-tight">
            Masterclasses
          </h2>
        </div>

        <Timeline entries={masterclasses} />
      </section>
    </div>
  );
}
