import Image from "next/image";
import Link from "next/link";
import type { Vehicle } from "@/data/vehicles";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <article className="glass-panel flex flex-col overflow-hidden animate-fade-up">
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={vehicle.imageUrl}
          alt={vehicle.name}
          fill
          className="object-cover transition-transform duration-700 hover:scale-110"
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-black/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white/80">
            {vehicle.drivetrain}
          </span>
          <span className="rounded-full bg-brand-red/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white shadow shadow-red-500/60">
            {vehicle.fuelType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <header className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              {vehicle.year}
            </p>
            <h3 className="mt-1 text-base font-semibold text-zinc-50">
              {vehicle.name}
            </h3>
          </div>
          <p className="text-right text-sm font-semibold text-zinc-100">
            Demand - 9.5 lakh
            <span className="block text-[11px] font-normal text-zinc-500">
              Negotiable
            </span>
          </p>
        </header>

        <dl className="grid grid-cols-3 gap-3 text-xs text-zinc-400">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              माइलेज
            </dt>
            <dd className="mt-1 text-sm text-zinc-100">
              {vehicle.mileage.toLocaleString("en-IN")} किमी
            </dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              ट्रांसमिशन
            </dt>
            <dd className="mt-1 text-sm text-zinc-100">
              {vehicle.transmission}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              इंजन
            </dt>
            <dd className="mt-1 text-sm text-zinc-100">
              {vehicle.engine}
            </dd>
          </div>
        </dl>

        <p className="text-xs text-zinc-400 line-clamp-2">{vehicle.highlight}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex -space-x-1 text-[9px] text-zinc-400">
            <span className="rounded-full border border-white/5 bg-white/5 px-2 py-1">
              0–100 किमी/घंटा लगभग 4.5 सेकंड में
            </span>
          </div>
          <Link
            href={`/inventory/${vehicle.slug}`}
            className="inline-flex items-center rounded-full border border-brand-red/60 bg-brand-red/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-red-500/40 hover:bg-red-500 transition"
          >
            विवरण देखें
          </Link>
        </div>
      </div>
    </article>
  );
}

