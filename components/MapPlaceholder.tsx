import { MapPin } from "lucide-react";
import type { Place } from "@/types";

export function MapPlaceholder({ places }: { places: Place[] }) {
  const pins = [
    "left-[18%] top-[30%]",
    "left-[42%] top-[48%]",
    "left-[68%] top-[32%]",
    "left-[56%] top-[70%]",
    "left-[80%] top-[58%]"
  ];

  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-[30px] border border-slate-200 bg-brand-50 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="absolute inset-0 map-grid opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(29,140,248,0.20),transparent_30%),radial-gradient(circle_at_70%_65%,rgba(16,185,129,0.18),transparent_32%)]" />
      <div className="absolute left-8 top-8 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-card backdrop-blur dark:border-slate-700 dark:bg-slate-950/80">
        <p className="text-sm font-semibold text-brand-600">Mapa preparado</p>
        <h3 className="mt-1 text-xl font-semibold">Leaflet, Google Maps u OSM</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-500">
          Este componente ya recibe lugares y queda listo para sustituir el placeholder por una capa real.
        </p>
      </div>
      {places.slice(0, 5).map((place, index) => (
        <div key={place.id} className={`absolute ${pins[index]} group`}>
          <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white shadow-soft ring-4 ring-white dark:ring-slate-950">
            <MapPin size={20} />
          </div>
          <span className="absolute left-1/2 top-12 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white group-hover:block">
            {place.name}
          </span>
        </div>
      ))}
    </div>
  );
}
