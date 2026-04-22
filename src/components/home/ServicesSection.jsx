import {
  Shield,
  Users,
  Clock,
  Briefcase,
  Utensils,
  Truck,
  UserCheck,
  Package,
} from "lucide-react";

const services = [
  {
    title: "Housekeeping Staff",
    desc: "Professional cleaning, floor maintenance, washroom upkeep, and facility support.",
    icon: Users,
  },
  {
    title: "Security Personnel",
    desc: "Trained guards for apartments, offices, warehouses, and commercial spaces.",
    icon: Shield,
  },
  {
    title: "Kitchen Staff",
    desc: "Cooks, assistant cooks, pantry staff, and kitchen helpers.",
    icon: Utensils,
  },
  {
    title: "Office Boys / Pantry Staff",
    desc: "Daily office assistance, pantry handling, and internal support tasks.",
    icon: Briefcase,
  },
  {
    title: "Helpers / General Workers",
    desc: "Multi-purpose workers for loading, cleaning, and operational support.",
    icon: UserCheck,
  },
  {
    title: "Receptionists / Front Desk",
    desc: "Professional front office staff for coordination and visitor handling.",
    icon: Clock,
  },
  {
    title: "Drivers",
    desc: "Reliable drivers for office, logistics, and commercial requirements.",
    icon: Truck,
  },
  {
    title: "Warehouse Staff",
    desc: "Loaders, pickers, packers, and dispatch support manpower.",
    icon: Package,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="uppercase tracking-[3px] text-blue-700 text-xs sm:text-sm font-semibold mb-3">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 leading-tight">
            Manpower Services Tailored for Business Operations
          </h2>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            We provide workforce solutions for facility management, hospitality,
            security, logistics, and office support functions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-700 mb-4 group-hover:bg-blue-700 group-hover:text-white transition">
                  <Icon size={22} />
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-blue-900 mb-2 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {service.desc}
                </p>

                {/* CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-blue-700 font-semibold text-sm group-hover:underline"
                >
                  Request Service →
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}