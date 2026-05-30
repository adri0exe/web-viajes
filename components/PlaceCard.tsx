import Image from "next/image";
import { Clock, Plus, Star } from "lucide-react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import type { Place } from "@/types";

export function PlaceCard({ place, onAdd }: { place: Place; onAdd: (place: Place) => void }) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="relative h-44">
        <Image src={place.image} alt={place.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-950 dark:text-white">{place.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{place.description}</p>
          </div>
          <Badge>{place.category}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5">
            <Star size={16} className="fill-amber-400 text-amber-400" /> {place.rating}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={16} /> {place.duration}
          </span>
        </div>
        <Button onClick={() => onAdd(place)} className="w-full">
          <Plus size={17} /> Añadir al itinerario
        </Button>
      </div>
    </article>
  );
}
