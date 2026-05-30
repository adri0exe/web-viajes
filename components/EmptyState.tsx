import { Plane } from "lucide-react";
import { Button } from "@/components/Button";

export function EmptyState() {
  return (
    <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15">
        <Plane size={24} />
      </div>
      <h3 className="mt-5 text-lg font-semibold">Aun no hay viajes</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        Crea tu primer viaje y empieza a guardar lugares, notas e itinerarios.
      </p>
      <Button href="/trips/new" className="mt-6">
        Nuevo viaje
      </Button>
    </div>
  );
}
