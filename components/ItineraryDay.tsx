import { CheckCircle2, Circle, Clock, Plus } from "lucide-react";
import { Button } from "@/components/Button";
import { formatDate } from "@/lib/utils";
import type { ItineraryDay as ItineraryDayType } from "@/types";

type Props = {
  day: ItineraryDayType;
  onAdd: (day: number) => void;
  onToggle: (itemId: string) => void;
};

export function ItineraryDay({ day, onAdd, onToggle }: Props) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-brand-600">Dia {day.day}</p>
          <h3 className="text-xl font-semibold tracking-tight">{formatDate(day.date)}</h3>
        </div>
        <Button variant="secondary" onClick={() => onAdd(day.day)}>
          <Plus size={17} /> Añadir lugar mock
        </Button>
      </div>

      <div className="mt-5 space-y-3">
        {day.items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 p-6 text-sm text-slate-500 dark:border-slate-700">
            Todavia no hay lugares para este dia.
          </div>
        ) : (
          day.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-4 transition hover:bg-brand-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800"
            >
              <button
                onClick={() => onToggle(item.id)}
                className="text-brand-600"
                aria-label={item.visited ? "Marcar pendiente" : "Marcar visitado"}
              >
                {item.visited ? <CheckCircle2 size={22} /> : <Circle size={22} />}
              </button>
              <div className="min-w-0 flex-1">
                <p className={item.visited ? "font-semibold text-slate-400 line-through" : "font-semibold"}>
                  {item.place.name}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={15} /> {item.time} · {item.place.duration}
                </p>
              </div>
              <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm sm:inline-flex dark:bg-slate-900">
                {item.place.category}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
