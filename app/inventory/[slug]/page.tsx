import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { vehicles } from "@/data/vehicles";
import { SectionHeader } from "@/components/SectionHeader";

interface VehicleDetailsPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ slug: vehicle.slug }));
}

export default function VehicleDetailsPage({
  params
}: VehicleDetailsPageProps) {
  const vehicle = vehicles.find((v) => v.slug === params.slug);

  if (!vehicle) {
    return notFound();
  }

  return (
    <section className="section-padding">
      <div className="container-page space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SectionHeader
            eyebrow="वाहन विवरण"
            title={`${vehicle.year} ${vehicle.name}`}
            description={vehicle.highlight}
          />
          <div className="flex flex-col items-start md:items-end gap-3 text-sm">
            <p className="text-zinc-300">
              कीमत{" "}
              <span className="text-lg font-semibold text-zinc-50">
                ₹{vehicle.price.toLocaleString("en-IN")}
              </span>
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em]">
              <span className="rounded-full bg-white/5 px-3 py-1 text-zinc-300">
                {vehicle.drivetrain}
              </span>
              <span className="rounded-full bg-brand-red/90 px-3 py-1 text-white">
                {vehicle.fuelType}
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-zinc-300">
                {vehicle.transmission}
              </span>
            </div>
            <a
              href="tel:+10000000000"
              className="inline-flex items-center rounded-full bg-brand-red px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-red-500/40 hover:bg-red-500 transition"
            >
              अभी कॉल करें
            </a>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            <div className="glass-panel overflow-hidden">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={vehicle.gallery[0] ?? vehicle.imageUrl}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 800px, 100vw"
                />
              </div>
            </div>
            {vehicle.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {vehicle.gallery.slice(1).map((image, index) => (
                  <div
                    key={image}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/5 bg-white/5"
                  >
                    <Image
                      src={image}
                      alt={`${vehicle.name} view ${index + 2}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(min-width: 1024px) 260px, 33vw"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="glass-panel p-5 space-y-4">
              <h3 className="text-sm font-semibold text-zinc-50">
                प्रमुख विनिर्देश
              </h3>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs text-zinc-300">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    वर्ष
                  </dt>
                  <dd className="mt-1">{vehicle.year}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    माइलेज
                  </dt>
                  <dd className="mt-1">
                    {vehicle.mileage.toLocaleString("en-IN")} किमी
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    इंजन
                  </dt>
                  <dd className="mt-1">{vehicle.engine}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    ड्राइवट्रेन
                  </dt>
                  <dd className="mt-1">{vehicle.drivetrain}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    हॉर्सपावर
                  </dt>
                  <dd className="mt-1">{vehicle.horsepower} hp</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    टॉर्क
                  </dt>
                  <dd className="mt-1">{vehicle.torque} Nm</dd>
                </div>
              </dl>
            </div>

            <div className="glass-panel p-5 space-y-3">
              <h3 className="text-sm font-semibold text-zinc-50">
                मुख्य विशेषताएँ
              </h3>
              <ul className="space-y-2 text-xs text-zinc-300">
                {vehicle.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-red" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel p-5 space-y-4">
              <h3 className="text-sm font-semibold text-zinc-50">
                अधिक जानकारी के लिए अनुरोध
              </h3>
              <p className="text-xs text-zinc-400">
                नीचे विवरण भरें, हमारी टीम आपको कस्टम कोट, फाइनेंस विकल्प और उपलब्धता की जानकारी साझा करेगी।
              </p>
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("धन्यवाद। आपका अनुरोध केवल डेमो के रूप में दर्ज कर लिया गया है।");
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="पूरा नाम"
                    className="h-10 rounded-full border border-white/10 bg-black/60 px-3 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-red/60"
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="ईमेल पता"
                    className="h-10 rounded-full border border-white/10 bg-black/60 px-3 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-red/60"
                  />
                </div>
                <input
                  required
                  type="tel"
                  name="phone"
                  placeholder="मोबाइल नंबर"
                  className="h-10 w-full rounded-full border border-white/10 bg-black/60 px-3 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-red/60"
                />
                <textarea
                  name="message"
                  rows={3}
                  placeholder="हमें बताइए आप इस पिकअप का उपयोग किस प्रकार करना चाहते हैं।"
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-red/60"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-brand-red px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-red-500/40 hover:bg-red-500 transition"
                >
                  अनुरोध भेजें
                </button>
                <p className="text-[10px] text-zinc-500">
                  यह एक डेमो फॉर्म है, कोई वास्तविक डेटा सर्वर पर नहीं भेजा जाता।
                </p>
              </form>
            </div>

            <Link
              href="/inventory"
              className="inline-flex text-xs text-zinc-400 hover:text-zinc-200"
            >
              ← इन्वेंटरी पर वापस जाएँ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

