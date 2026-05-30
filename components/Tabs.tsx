import { cn } from "@/lib/utils";

export type TripTab = "itinerario" | "lugares" | "mapa" | "notas";

export function Tabs({
  active,
  onChange
}: {
  active: TripTab;
  onChange: (tab: TripTab) => void;
}) {
  const tabs: { id: TripTab; label: string }[] = [
    { id: "itinerario", label: "Itinerario" },
    { id: "lugares", label: "Lugares guardados" },
    { id: "mapa", label: "Mapa" },
    { id: "notas", label: "Notas" }
  ];

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex min-w-full gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:min-w-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition",
              active === tab.id
                ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
