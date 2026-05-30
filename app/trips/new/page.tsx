"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { Input, Select } from "@/components/Input";
import { useApp } from "@/components/AppProvider";
import type { TripType } from "@/types";

const tripTypes: TripType[] = ["relax", "aventura", "cultura", "comida", "naturaleza"];

export default function NewTripPage() {
  const router = useRouter();
  const { addTrip } = useApp();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    destination: "",
    startDate: "",
    endDate: "",
    type: "cultura" as TripType
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.destination || !form.startDate || !form.endDate) {
      setError("Completa todos los campos para guardar el viaje.");
      return;
    }
    if (new Date(form.endDate) < new Date(form.startDate)) {
      setError("La fecha fin debe ser posterior a la fecha de inicio.");
      return;
    }
    const trip = addTrip(form);
    router.push(`/trips/${trip.id}`);
  };

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold text-brand-600">Crear viaje</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Empieza una nueva ruta</h1>
        <p className="mt-4 text-slate-500">
          El viaje se guarda localmente y queda listo para conectar Supabase cuando haya backend real.
        </p>
      </div>

      <form onSubmit={submit} className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="md:col-span-2">
            <span className="mb-2 block text-sm font-semibold">Nombre del viaje</span>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Verano en Lisboa" />
          </label>
          <label className="md:col-span-2">
            <span className="mb-2 block text-sm font-semibold">Destino</span>
            <Input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} placeholder="Lisboa, Portugal" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Fecha inicio</span>
            <Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Fecha fin</span>
            <Input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </label>
          <label className="md:col-span-2">
            <span className="mb-2 block text-sm font-semibold">Tipo de viaje</span>
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as TripType })}>
              {tripTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </label>
        </div>
        {error && <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button href="/dashboard" variant="secondary">
            Cancelar
          </Button>
          <Button type="submit">Guardar viaje</Button>
        </div>
      </form>
    </section>
  );
}
