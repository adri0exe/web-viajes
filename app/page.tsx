import Image from "next/image";
import { ArrowRight, Bookmark, CalendarCheck, MapPinned, Share2, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { popularDestinations } from "@/data/mock";

const benefits = [
  { icon: Bookmark, title: "Guarda lugares", text: "Centraliza restaurantes, museos, playas y miradores en una lista clara." },
  { icon: CalendarCheck, title: "Organiza por dias", text: "Construye un itinerario visual con horarios sugeridos y estados de visita." },
  { icon: MapPinned, title: "Descubre sitios cercanos", text: "Estructura preparada para Google Places, OpenStreetMap y Overpass." },
  { icon: Share2, title: "Comparte tus planes", text: "Diseñado para colaborar y enviar rutas cuando conectes usuarios reales." }
];

const steps = [
  "Crea un viaje con fechas, destino y estilo.",
  "Guarda lugares relevantes desde recomendaciones mock o APIs futuras.",
  "Ordena cada dia y actualiza notas durante la ruta."
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-[1fr_0.95fr] md:py-20 lg:px-8">
        <div>
          <Badge>
            <Sparkles size={14} className="mr-1" /> Planificacion sin friccion
          </Badge>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-7xl">
            Planifica viajes perfectos en minutos
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            TripPlan te ayuda a crear viajes, guardar lugares, organizar itinerarios por dias y mantener notas utiles
            en una experiencia limpia, rapida y lista para crecer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/trips/new">
              Crear mi primer viaje <ArrowRight size={18} />
            </Button>
            <Button href="#destinos" variant="secondary">
              Explorar destinos
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="relative h-64 overflow-hidden rounded-[28px] md:h-80">
              <Image
                src="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80"
                alt="Itinerario de viaje en Lisboa"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="grid gap-3 p-4">
              {["10:00 Mirador de Santa Lucia", "13:30 Time Out Market", "17:00 Castillo de San Jorge"].map(
                (item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-3xl bg-slate-50 p-3 dark:bg-slate-950">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-brand-100">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-[24px] border border-slate-200 p-6 dark:border-slate-800">
                <benefit.icon className="text-brand-600" size={24} />
                <h3 className="mt-5 font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="max-w-2xl">
          <Badge>Como funciona</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">De idea a itinerario en tres pasos</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step} className="rounded-[26px] bg-white p-6 shadow-card dark:bg-slate-900">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
                {index + 1}
              </span>
              <p className="mt-5 text-lg font-semibold leading-7">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="destinos" className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>Destinos populares</Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Inspiracion para tu proxima ruta</h2>
          </div>
          <Button href="/dashboard" variant="secondary">
            Ver viajes
          </Button>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {popularDestinations.map((destination) => (
            <article key={destination.city} className="overflow-hidden rounded-[28px] bg-white shadow-card dark:bg-slate-900">
              <div className="relative h-56">
                <Image src={destination.image} alt={destination.city} fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold">{destination.city}</h3>
                <p className="mt-1 text-sm font-medium text-slate-500">{destination.country}</p>
                <p className="mt-3 text-sm text-slate-500">{destination.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
