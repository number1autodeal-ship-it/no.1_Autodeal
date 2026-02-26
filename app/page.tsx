import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/bg.png"
            alt="No. 1 Auto Deal Hero Background"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.18),_transparent_55%)]" />
        </div>

        <div className="relative container-page flex min-h-[80vh] items-center">
          <div className="max-w-2xl space-y-6 animate-fade-up">
            <span className="badge-pill">No. One Auto Deal</span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold leading-tight text-zinc-50">
              Power. Performance. Reliability.
              <span className="block text-2xl md:text-3xl lg:text-4xl text-zinc-200 mt-2">ताकत। भरोसा। दमदार प्रदर्शन।</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-200 font-medium">
              2024 Mahindra Pickup Maxx 1.7 HD
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="#vehicle"
                className="inline-flex items-center justify-center rounded-full bg-brand-red px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-xl shadow-red-500/40 hover:bg-red-500 transition"
              >
                View Details
              </Link>
              <Link
                href="tel:+916264219707"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-sm hover:bg-white/20 transition"
              >
                Call Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-zinc-900/50">
        <div className="container-page">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-red/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-50 mb-2">ज्यादा लोड क्षमता</h3>
              <p className="text-sm text-zinc-400">Heavy load capacity for all your business needs</p>
            </div>

            <div className="glass-panel p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-red/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-50 mb-2">बेहतरीन माइलेज</h3>
              <p className="text-sm text-zinc-400">Excellent fuel efficiency for long journeys</p>
            </div>

            <div className="glass-panel p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-red/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-50 mb-2">मजबूत चेसिस</h3>
              <p className="text-sm text-zinc-400">Strong chassis built for durability and strength</p>
            </div>

            <div className="glass-panel p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-red/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-zinc-50 mb-2">आसान फाइनेंस सुविधा</h3>
              <p className="text-sm text-zinc-400">Easy finance options with low interest rates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Single Vehicle Section */}
      <section id="vehicle" className="section-padding">
        <div className="container-page space-y-10">
          <div className="text-center space-y-4">
            <span className="badge-pill">Featured Vehicle</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-zinc-50">
              2024 Mahindra Pickup Maxx 1.7 HD
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              The perfect workhorse for your business - strong, reliable, and built to handle any challenge
            </p>
          </div>

          <div className="flex justify-center">
            <article className="glass-panel max-w-xl w-full overflow-hidden rounded-2xl shadow-soft-card transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src="/inventory1.png"
                  alt="2024 Mahindra Pickup Maxx 1.7 HD"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 640px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              <div className="p-6 space-y-4">
                <header className="space-y-2">
                  <h3 className="text-xl font-bold text-zinc-50">
                    2024 Mahindra Pickup Maxx 1.7 HD
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                    Strong. Simple. Professional.
                  </p>
                </header>

                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      Engine
                    </dt>
                    <dd className="mt-1 font-semibold text-zinc-100">1.7 HD</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      Transmission
                    </dt>
                    <dd className="mt-1 font-semibold text-zinc-100">Manual</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      Price
                    </dt>
                    <dd className="mt-1 font-semibold text-zinc-100">On Request</dd>
                  </div>
                </dl>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-full bg-brand-red px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-red-500/40 hover:bg-red-500 transition"
                  >
                    अभी संपर्क करें
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Finance Highlight Section */}
      <section className="section-padding bg-gradient-to-r from-brand-red/20 to-zinc-900/50">
        <div className="container-page">
          <div className="glass-panel p-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-50">
                Easy Finance Available
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-lg">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 text-xl">✔</span>
                  <span className="text-zinc-100 font-medium">आसान किश्तों में उपलब्ध</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400 text-xl">✔</span>
                  <span className="text-zinc-100 font-medium">Finance Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400 text-xl">✔</span>
                  <span className="text-zinc-100 font-medium">Easy EMI Options</span>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-brand-red px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-red-500/40 hover:bg-red-500 transition"
              >
                Apply for Finance
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Sales Section */}
      <section className="section-padding bg-zinc-900/30">
        <div className="container-page space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-50">
              Trusted by Hundreds of Happy Customers
            </h2>
            <p className="text-xl text-zinc-300">
              सैकड़ों संतुष्ट ग्राहकों का भरोसा
            </p>
          </div>

          {/* Sales Counter Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass-panel p-8 text-center">
              <div className="space-y-4">
                <div className="text-5xl md:text-6xl font-bold text-brand-red counter-animate">
                  100+
                </div>
                <h3 className="text-xl font-semibold text-zinc-50">
                  Vehicles Sold
                </h3>
                <p className="text-sm text-zinc-400">
                  पिकअप वाहन बेचे गए
                </p>
              </div>
            </div>

            <div className="glass-panel p-8 text-center">
              <div className="space-y-4">
                <div className="text-5xl md:text-6xl font-bold text-brand-red counter-animate">
                  100%
                </div>
                <h3 className="text-xl font-semibold text-zinc-50">
                  Customer Satisfaction
                </h3>
                <p className="text-sm text-zinc-400">
                  ग्राहक संतुष्टि की गारंटी
                </p>
              </div>
            </div>
          </div>

          {/* Customer Delivery Gallery */}
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-50">
                Recent Deliveries
              </h3>
              <p className="text-lg text-zinc-300">
                हाल ही में डिलीवरी किए गए वाहन
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div key={num} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="aspect-square bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-12 h-12 mx-auto rounded-full bg-brand-red/20 flex items-center justify-center">
                        <svg className="w-6 h-6 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p className="text-xs text-zinc-400">Customer {num}</p>
                      <p className="text-[10px] text-zinc-500">Delivered</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-xs font-medium">Happy Customer</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-6 bg-gradient-to-r from-brand-red/10 to-zinc-900/50 rounded-2xl p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-zinc-50">
              आप भी आज ही अपना पिकअप बुक करें!
            </h3>
            <p className="text-zinc-300 max-w-2xl mx-auto">
              Join hundreds of happy customers who chose No. One Auto Deal for their business needs
            </p>
                      </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-page text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-50">
              Ready to Get Your Pickup?
            </h2>
            <p className="text-xl md:text-2xl text-brand-red font-semibold">
              आज ही कॉल करें: <Link href="tel:+916264219707" className="hover:text-red-400 transition">+91 62642 19707</Link>
            </p>
            <p className="text-zinc-400">
              Our team is ready to help you find the perfect vehicle for your business needs
            </p>
          </div>
        </div>
      </section>

      {/* Address Section */}
      <section className="section-padding bg-zinc-900/50">
        <div className="container-page text-center space-y-6">
          <div className="glass-panel p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-zinc-50 mb-4">Visit Our Showroom</h3>
            <address className="text-zinc-300 not-italic space-y-2">
              <p className="text-lg font-medium">No.1 Autodeal Indore</p>
              <p>Choitram compound, Indore</p>
              <p>Madhya Pradesh - 452014</p>
            </address>
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm text-zinc-400">
                Business Hours: Monday - Saturday 10:00 AM - 8:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <Link
        href="https://wa.me/916264219707"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors z-50"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </Link>

      {/* Floating Instagram Button */}
      <Link
        href="https://www.instagram.com/no_1_auto_deal_indore"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-24 w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 z-50"
        aria-label="Follow on Instagram"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
        </svg>
      </Link>
    </>
  );
}

