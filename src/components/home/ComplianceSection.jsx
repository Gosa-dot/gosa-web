import {
  FileCheck,
  ShieldCheck,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  FileBadge,
} from "lucide-react";

const complianceItems = [
  {
    title: "GST Registered",
    desc: "Registered entity with valid GST for compliant billing and invoicing.",
    icon: FileCheck,
  },
  {
    title: "PF Registration",
    desc: "Provident Fund compliance for workforce benefits and statutory requirements.",
    icon: ShieldCheck,
  },
  {
    title: "ESI Registration",
    desc: "Employee State Insurance coverage for eligible manpower.",
    icon: BadgeCheck,
  },
  {
    title: "Labour Licence",
    desc: "Authorized to deploy manpower under labour compliance regulations.",
    icon: ClipboardCheck,
  },
  {
    title: "Shop & Establishment",
    desc: "Registered business entity as per local operational regulations.",
    icon: Building2,
  },
  {
    title: "MSME / Udyam Registration",
    desc: "Recognized under MSME framework for small and medium enterprises.",
    icon: FileBadge,
  },
];

export default function ComplianceSection() {
  return (
    <section id="compliance" className="scroll-mt-24 py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="uppercase tracking-[3px] text-blue-700 text-sm font-semibold mb-3">
            Compliance & Documentation
          </p>
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Fully Compliant Workforce Solutions
          </h2>
          <p className="text-gray-600 text-lg">
            We operate with proper documentation and regulatory compliance to
            ensure reliable and legally structured manpower deployment.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {complianceItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition">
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