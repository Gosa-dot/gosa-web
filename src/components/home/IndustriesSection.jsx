import {
  Building2,
  Home,
  UtensilsCrossed,
  Warehouse,
  Hospital,
  GraduationCap,
  ShoppingBag,
  Hotel,
} from "lucide-react";

const industries = [
  {
    title: "Corporate Offices",
    desc: "Front desk, housekeeping, pantry, and support staff for office operations.",
    icon: Building2,
  },
  {
    title: "Apartments & Residential",
    desc: "Security guards, housekeeping, and maintenance support staff.",
    icon: Home,
  },
  {
    title: "Restaurants & Cloud Kitchens",
    desc: "Kitchen helpers, stewards, pantry staff, and cleaning support.",
    icon: UtensilsCrossed,
  },
  {
    title: "Warehouses & Logistics",
    desc: "Loaders, packers, dispatch staff, and operational manpower.",
    icon: Warehouse,
  },
  {
    title: "Hospitals & Clinics",
    desc: "Housekeeping, ward assistants, and facility support staff.",
    icon: Hospital,
  },
  {
    title: "Schools & Colleges",
    desc: "Cleaning staff, office assistants, and support personnel.",
    icon: GraduationCap,
  },
  {
    title: "Retail Stores & Malls",
    desc: "Sales assistants, housekeeping, and security staff.",
    icon: ShoppingBag,
  },
  {
    title: "Hotels, Hostels & PGs",
    desc: "Housekeeping, kitchen staff, and hospitality support.",
    icon: Hotel,
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="scroll-mt-24 py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="uppercase tracking-[3px] text-blue-700 text-sm font-semibold mb-3">
            Industries We Serve
          </p>
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Manpower Support Across Multiple Sectors
          </h2>
          <p className="text-gray-600 text-lg">
            We provide trained and deployment-ready manpower tailored to industry-specific
            operational needs across Bangalore and nearby areas.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {industries.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                {/* Icon */}
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition">
                  <Icon size={22} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-blue-900 mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}