"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { Input } from "@/components/Input";
import { TravelCard } from "@/components/TravelCard";
import { useApp } from "@/components/AppProvider";

export default function DashboardPage() {
  const { trips } = useApp();
  const [query, setQuery] = useState("");

  const filteredTrips = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return trips;
    return trips.filter((trip) =>
      [trip.name, trip.destination, trip.country, trip.type].some((value) => value.toLowerCase().includes(normalized))
    );
  }, [query, trips]);

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold text-brand-600">Dashboard</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Tus viajes</h1>
          <p className="mt-3 max-w-2xl text-slate-500">
            Gestiona escapadas, rutas largas y listas de lugares desde una sola vista.
          </p>
        </div>
        <Button href="/trips/new">Nuevo viaje</Button>
      </div>

      <div className="mt-8 flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <Search size={20} className="ml-2 text-slate-400" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por nombre, destino o tipo..."
          className="border-0 bg-transparent focus:ring-0 dark:bg-transparent"
        />
      </div>

      <div className="mt-8">
        {filteredTrips.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTrips.map((trip) => (
              <TravelCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
