import { ArrowRight, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden text-white min-h-[78vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
          alt="Professional workforce team"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-slate-950/80 sm:bg-slate-950/75" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/85 via-blue-900/70 to-slate-900/75 sm:from-blue-950/80 sm:via-blue-900/60 sm:to-slate-900/70" />

      {/* Soft glow accents */}
      <div className="absolute inset-0 opacity-20 sm:opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 h-40 w-40 sm:h-72 sm:w-72 rounded-full bg-blue-400 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-48 w-48 sm:h-80 sm:w-80 rounded-full bg-cyan-400 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-5 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 sm:px-4 py-2 text-xs sm:text-sm text-blue-100 mb-5 sm:mb-6 backdrop-blur-sm">
            <ShieldCheck size={16} className="shrink-0" />
            <span className="truncate sm:whitespace-normal">
              Trusted manpower support for business operations
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5 sm:mb-6">
            Reliable Manpower Services for
            <span className="block text-cyan-300 mt-1 sm:mt-0">
              Housekeeping, Security, Kitchen & Support Staff
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl mb-7 sm:mb-8">
            We provide trained and deployment-ready staff for offices, apartments,
            restaurants, warehouses, retail outlets, and commercial spaces. Get
            fast staffing support with transparent pricing and quick response.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10">
            <a
              href="#calculator"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50 transition"
            >
              Estimate Cost
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white hover:bg-white/15 transition backdrop-blur-sm"
            >
              Request Staff
            </a>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 text-sm max-w-2xl">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <p className="font-bold text-lg sm:text-xl">Fast</p>
              <p className="text-blue-100">Deployment Support</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <p className="font-bold text-lg sm:text-xl">Verified</p>
              <p className="text-blue-100">Workforce</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <p className="font-bold text-lg sm:text-xl">Flexible</p>
              <p className="text-blue-100">Staffing Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}