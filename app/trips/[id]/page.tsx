"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ItineraryDay } from "@/components/ItineraryDay";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { PlaceCard } from "@/components/PlaceCard";
import { Tabs, type TripTab } from "@/components/Tabs";
import { Textarea } from "@/components/Input";
import { useApp } from "@/components/AppProvider";
import { dateRange } from "@/lib/utils";

export default function TripDetailPage() {
  const params = useParams<{ id: string }>();
  const { trips, addPlaceToItinerary, addMockPlaceToItinerary, toggleVisited, updateNotes } = useApp();
  const [activeTab, setActiveTab] = useState<TripTab>("itinerario");

  const trip = useMemo(() => trips.find((item) => item.id === params.id), [params.id, trips]);

  if (!trip) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600">
        <ArrowLeft size={16} /> Volver al dashboard
      </Link>

      <div className="mt-6 overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="relative h-72 md:h-96">
          <Image src={trip.image} alt={trip.name} fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-8">
            <Badge className="bg-white/90 text-brand-700">{trip.type}</Badge>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">{trip.name}</h1>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-white/90">
              <span className="flex items-center gap-2">
                <MapPin size={17} /> {trip.destination}, {trip.country}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays size={17} /> {dateRange(trip.startDate, trip.endDate)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Tabs active={activeTab} onChange={setActiveTab} />
      </div>

      <div className="mt-8">
        {activeTab === "itinerario" && (
          <div className="space-y-5">
            {trip.itinerary.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-8 text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                No hay dias creados todavia.
              </div>
            ) : (
              trip.itinerary.map((day) => (
                <ItineraryDay
                  key={day.day}
                  day={day}
                  onAdd={(dayNumber) => addMockPlaceToItinerary(trip.id, dayNumber)}
                  onToggle={(itemId) => toggleVisited(trip.id, itemId)}
                />
              ))
            )}
          </div>
        )}

        {activeTab === "lugares" && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trip.savedPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} onAdd={(selectedPlace) => addPlaceToItinerary(trip.id, selectedPlace)} />
            ))}
          </div>
        )}

        {activeTab === "mapa" && <MapPlaceholder places={trip.savedPlaces} />}

        {activeTab === "notas" && (
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Notas del viaje</h2>
                <p className="mt-2 text-sm text-slate-500">Se guardan automaticamente en estado local.</p>
              </div>
              <Button variant="secondary">Guardado local</Button>
            </div>
            <Textarea
              className="mt-6"
              value={trip.notes}
              onChange={(event) => updateNotes(trip.id, event.target.value)}
              placeholder="Ideas, reservas, horarios, enlaces utiles..."
            />
          </div>
        )}
      </div>
    </section>
  );
}
