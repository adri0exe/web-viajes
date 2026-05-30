import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 text-sm text-slate-500 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">TripPlan</p>
          <p className="mt-2 max-w-xl">
            Planificacion de viajes con itinerarios, lugares guardados y una base preparada para mapas y datos externos.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/dashboard" className="hover:text-brand-600">
            Dashboard
          </Link>
          <Link href="/trips/new" className="hover:text-brand-600">
            Nuevo viaje
          </Link>
          <a href="#destinos" className="hover:text-brand-600">
            Destinos
          </a>
        </div>
      </div>
    </footer>
  );
}
