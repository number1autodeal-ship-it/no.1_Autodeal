"use client";

import { useMemo, useState } from "react";
import { vehicles, type FuelType } from "@/data/vehicles";
import { VehicleCard } from "@/components/VehicleCard";
import { SectionHeader } from "@/components/SectionHeader";

type PriceFilter = "all" | "under50" | "50to80" | "above80";

export default function InventoryPage() {
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [fuelFilter, setFuelFilter] = useState<FuelType | "all">("all");

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      let matchesPrice = true;
      if (priceFilter === "under50") matchesPrice = vehicle.price < 50000;
      if (priceFilter === "50to80")
        matchesPrice = vehicle.price >= 50000 && vehicle.price <= 80000;
      if (priceFilter === "above80") matchesPrice = vehicle.price > 80000;

      const matchesFuel =
        fuelFilter === "all" ? true : vehicle.fuelType === fuelFilter;

      return matchesPrice && matchesFuel;
    });
  }, [priceFilter, fuelFilter]);

  return (
    <section className="section-padding">
      <div className="container-page space-y-10">
        <SectionHeader
          eyebrow="इन्वेंटरी"
          title="अपनी अगली पिकअप यहाँ खोजें।"
          description="बजट और ईंधन प्रकार के आधार पर फ़िल्टर करें और अपने काम और लाइफस्टाइल के लिए सबसे उपयुक्त पिकअप चुनें।"
        />

        <div className="glass-panel p-4 md:p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              फ़िल्टर
            </p>
            <p className="text-sm text-zinc-300">
              कुल{" "}
              <span className="font-semibold text-zinc-50">
                {filteredVehicles.length}
              </span>{" "}
              में से {vehicles.length} पिकअप गाड़ियाँ प्रदर्शित
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPriceFilter("all")}
                className={`rounded-full px-3 py-1.5 border text-[11px] uppercase tracking-[0.18em] ${
                  priceFilter === "all"
                    ? "border-brand-red/70 bg-brand-red/90 text-white"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                }`}
              >
                सभी कीमतें
              </button>
              <button
                type="button"
                onClick={() => setPriceFilter("under50")}
                className={`rounded-full px-3 py-1.5 border text-[11px] uppercase tracking-[0.18em] ${
                  priceFilter === "under50"
                    ? "border-brand-red/70 bg-brand-red/90 text-white"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                }`}
              >
                ₹50,00,000 से कम
              </button>
              <button
                type="button"
                onClick={() => setPriceFilter("50to80")}
                className={`rounded-full px-3 py-1.5 border text-[11px] uppercase tracking-[0.18em] ${
                  priceFilter === "50to80"
                    ? "border-brand-red/70 bg-brand-red/90 text-white"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                }`}
              >
                ₹50,00,000 – ₹80,00,000
              </button>
              <button
                type="button"
                onClick={() => setPriceFilter("above80")}
                className={`rounded-full px-3 py-1.5 border text-[11px] uppercase tracking-[0.18em] ${
                  priceFilter === "above80"
                    ? "border-brand-red/70 bg-brand-red/90 text-white"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                }`}
              >
                ₹80,00,000 से अधिक
              </button>
            </div>

            <div className="h-6 w-px bg-white/10 hidden md:block" />

            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                ईंधन
              </span>
              <select
                value={fuelFilter}
                onChange={(e) =>
                  setFuelFilter(e.target.value as FuelType | "all")
                }
                className="h-9 rounded-full border border-white/10 bg-black/60 px-3 text-xs text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-red/60"
              >
                <option value="all">सभी प्रकार</option>
                <option value="Diesel">Diesel</option>
                <option value="Gasoline">Gasoline</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}

          {filteredVehicles.length === 0 && (
            <div className="col-span-full text-center text-sm text-zinc-400">
              इन फ़िल्टर के अनुसार कोई भी गाड़ी उपलब्ध नहीं है। कृपया कीमत या ईंधन विकल्प बदलकर पुनः कोशिश करें।
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

