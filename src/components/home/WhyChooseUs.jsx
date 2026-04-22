import {
  Shield,
  Users,
  Clock,
  BadgeCheck,
  Repeat,
  FileCheck,
} from "lucide-react";

const points = [
  {
    text: "Verified and disciplined workforce",
    icon: Shield,
  },
  {
    text: "Quick deployment and replacement support",
    icon: Clock,
  },
  {
    text: "Trained staff for business operations",
    icon: Users,
  },
  {
    text: "Flexible staffing models",
    icon: Repeat,
  },
  {
    text: "Transparent pricing and billing",
    icon: BadgeCheck,
  },
  {
    text: "Compliance-focused manpower support",
    icon: FileCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <p className="uppercase tracking-[3px] text-blue-700 text-xs sm:text-sm font-semibold mb-3">
            Why Choose Us
          </p>

          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 sm:mb-5 leading-tight">
            Staffing Support You Can Depend On
          </h2>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-5 sm:mb-6">
            We focus on reliability, professionalism, and operational
            efficiency. Our goal is to help businesses get the right manpower
            without delay.
          </p>

          <div className="flex items-center gap-3 text-blue-900 font-semibold text-sm sm:text-base">
            <Shield size={20} />
            Trusted workforce solutions for business operations
          </div>
        </div>

        {/* RIGHT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {points.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 hover:shadow-md transition duration-300"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  
                  {/* ICON */}
                  <div className="bg-blue-100 text-blue-700 p-2.5 sm:p-3 rounded-xl shrink-0">
                    <Icon size={18} />
                  </div>

                  {/* TEXT */}
                  <p className="text-gray-800 text-sm sm:text-base font-medium leading-snug">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}