import {
  ClipboardList,
  SearchCheck,
  ShieldCheck,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    title: "Share Requirement",
    desc: "Tell us the role, number of staff, location, shift pattern, and expected deployment timeline.",
    icon: ClipboardList,
  },
  {
    title: "Candidate Shortlisting",
    desc: "We identify and shortlist suitable manpower based on your operational and skill requirements.",
    icon: SearchCheck,
  },
  {
    title: "Verification & Deployment",
    desc: "Selected staff are verified, prepared, and deployed according to the agreed schedule and site needs.",
    icon: ShieldCheck,
  },
  {
    title: "Ongoing Support",
    desc: "We provide coordination, replacement support, and continuity assistance after deployment.",
    icon: LifeBuoy,
  },
];

export default function ProcessSection() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-blue-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="inline-block uppercase tracking-[3px] text-blue-700 text-xs sm:text-sm font-semibold mb-4 bg-blue-100 px-4 py-2 rounded-full">
            Our Process
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            A Clear 4-Step Staffing Process
          </h2>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            From requirement sharing to deployment and ongoing support, we keep
            the process structured, fast, and easy for your business.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const stepNo = String(index + 1).padStart(2, "0");

            return (
              <div
                key={step.title}
                className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm transition duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Top glow */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition" />

                {/* Step number */}
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 text-4xl sm:text-5xl font-black text-blue-50 group-hover:text-blue-100 transition select-none">
                  {stepNo}
                </div>

                {/* Icon */}
                <div className="relative z-10 mb-4 sm:mb-5 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                  <Icon size={22} className="sm:w-6 sm:h-6" />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-lg sm:text-xl font-bold text-gray-900 mb-3 pr-8">
                  {step.title}
                </h3>

                {/* Desc */}
                <p className="relative z-10 text-sm sm:text-sm leading-6 sm:leading-7 text-gray-600">
                  {step.desc}
                </p>

                {/* Bottom label */}
                <div className="relative z-10 mt-5 sm:mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                  Step {stepNo}
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-14">
          <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-5 sm:p-8 text-center max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-tight">
              Ready to Start Your Staffing Requirement?
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-2xl mx-auto leading-relaxed">
              Share your manpower needs with us and our team will help you with
              availability, deployment planning, and exact pricing.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
              >
                Request Staff Now
                <ArrowRight size={18} />
              </a>

              <a
                href="#calculator"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-blue-200 text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
              >
                Estimate Cost
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}