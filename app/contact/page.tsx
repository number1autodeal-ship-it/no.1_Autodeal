"use client";

export default function ContactPage() {
  return (
    <section className="section-padding">
      <div className="container-page max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <span className="badge-pill">Contact</span>
          <h1 className="text-3xl md:text-4xl font-semibold text-zinc-50">
            Get in Touch
          </h1>
          <p className="text-sm text-zinc-400">
            Ready to find your perfect vehicle? Contact us today!
          </p>
        </div>

        <div className="glass-panel p-8 space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-zinc-300">Call Us</p>
              <a
                href="tel:+916264219707"
                className="text-2xl font-bold text-brand-red hover:text-red-400"
              >
                +91 62642 19707
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-zinc-400">
              <strong>Business Hours:</strong><br />
              Monday - Saturday: 10:00 AM - 8:00 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm text-zinc-300">
            Visit our showroom to see our vehicles in person
          </p>
          <a
            href="/"
            className="inline-flex items-center rounded-full bg-brand-red px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-red-500/40 hover:bg-red-500 transition"
          >
            Back to Home
          </a>
        </div>
      </div>
    </section>
  );
}

