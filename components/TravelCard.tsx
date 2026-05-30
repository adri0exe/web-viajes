import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Bookmark } from "lucide-react";
import { Badge } from "@/components/Badge";
import { dateRange } from "@/lib/utils";
import type { Trip } from "@/types";

export function TravelCard({ trip }: { trip: Trip }) {
  return (
    <Link
      href={`/trips/${trip.id}`}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={trip.image}
          alt={trip.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute left-4 top-4">
          <Badge>{trip.type}</Badge>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">{trip.name}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={16} /> {trip.destination}, {trip.country}
          </p>
        </div>
        <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-2">
            <CalendarDays size={16} /> {dateRange(trip.startDate, trip.endDate)}
          </span>
          <span className="flex items-center gap-2">
            <Bookmark size={16} /> {trip.savedPlaces.length} lugares guardados
          </span>
        </div>
      </div>
    </Link>
  );
}
