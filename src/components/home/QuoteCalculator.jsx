import { useMemo, useState } from "react";
import {
  Briefcase,
  MapPin,
  Users,
  BadgeIndianRupee,
  Calculator,
} from "lucide-react";

const WHATSAPP_NUMBER = "916366980678";

const baseRates = {
  housekeeping: 16000,
  security: 18000,
  kitchen: 17000,
  pantry: 15000,
  helper: 15500,
  receptionist: 20000,
  driver: 22000,
  warehouse: 17000,
};

const serviceLabels = {
  housekeeping: "Housekeeping Staff",
  security: "Security Personnel",
  kitchen: "Kitchen Staff",
  pantry: "Office Boy / Pantry Staff",
  helper: "Helper / General Worker",
  receptionist: "Receptionist",
  driver: "Driver",
  warehouse: "Warehouse Staff",
};

const locationMultipliers = {
  bangalore: 1,
  whitefield: 1.04,
  electroniccity: 1.03,
  madiwala: 1,
  hsr: 1.03,
  nelamangala: 0.98,
  peenya: 1,
  other: 1.05,
};

export default function QuoteCalculator() {
  const [serviceType, setServiceType] = useState("housekeeping");
  const [quantity, setQuantity] = useState(2);
  const [shiftType, setShiftType] = useState("general");
  const [experience, setExperience] = useState("semi");
  const [serviceCharge, setServiceCharge] = useState(5);
  const [location, setLocation] = useState("bangalore");

  const result = useMemo(() => {
    const baseRate = baseRates[serviceType] || 0;
    const qty = Math.max(1, Number(quantity) || 1);
    const servicePercent = Math.max(0, Number(serviceCharge) || 0);

    const shiftMultiplier =
      shiftType === "general"
        ? 1
        : shiftType === "night"
        ? 1.1
        : shiftType === "twelve"
        ? 1.35
        : 1.5;

    const expMultiplier =
      experience === "fresher" ? 1 : experience === "semi" ? 1.08 : 1.18;

    const locationMultiplier = locationMultipliers[location] || 1;

    const baseSalaryCost = baseRate * qty;
    const adjustedOperationalCost =
      baseSalaryCost * shiftMultiplier * expMultiplier * locationMultiplier;
    const serviceFee = adjustedOperationalCost * (servicePercent / 100);
    const total = adjustedOperationalCost + serviceFee;

    return {
      qty,
      baseSalaryCost: Math.round(baseSalaryCost),
      adjustedOperationalCost: Math.round(adjustedOperationalCost),
      serviceFee: Math.round(serviceFee),
      total: Math.round(total),
    };
  }, [serviceType, quantity, shiftType, experience, serviceCharge, location]);

  const handleWhatsAppQuote = () => {
    const message = `Hello, I would like to request manpower services.

Requirement Details:
• Service: ${serviceLabels[serviceType]}
• Number of Staff: ${result.qty}
• Location: ${getLocationLabel(location)}
• Shift: ${getShiftLabel(shiftType)}
• Experience Level: ${getExperienceLabel(experience)}

Estimated Monthly Cost: ₹${result.total.toLocaleString()}

Please share detailed pricing and availability.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.location.href = url;
  };

  return (
    <section
      id="calculator"
      className="scroll-mt-24 py-16 sm:py-20 bg-blue-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="uppercase tracking-[3px] text-blue-200 text-xs sm:text-sm font-semibold mb-3">
            Instant Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
            Estimate Your Monthly Staffing Cost
          </h2>
          <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
            Select the service type, quantity, shift, experience, and location to
            get an approximate monthly quote instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          <div className="bg-white/10 border border-white/10 rounded-2xl p-5 sm:p-8 space-y-5 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-1 sm:mb-2">
              <Calculator size={20} className="text-blue-200" />
              <h3 className="text-lg sm:text-xl font-bold">Quote Inputs</h3>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Service Type
              </label>
              <div className="relative">
                <Briefcase
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <select
                  className="w-full rounded-xl pl-11 pr-4 py-3 text-gray-900 bg-white outline-none text-sm sm:text-base"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                >
                  {Object.entries(serviceLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Number of Staff
              </label>
              <div className="relative">
                <Users
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="number"
                  min="1"
                  className="w-full rounded-xl pl-11 pr-4 py-3 text-gray-900 bg-white outline-none text-sm sm:text-base"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Shift Type
              </label>
              <select
                className="w-full rounded-xl px-4 py-3 text-gray-900 bg-white outline-none text-sm sm:text-base"
                value={shiftType}
                onChange={(e) => setShiftType(e.target.value)}
              >
                <option value="general">General Shift</option>
                <option value="night">Night Shift</option>
                <option value="twelve">12 Hour Shift</option>
                <option value="rotation">24/7 Rotation</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Experience Level
              </label>
              <select
                className="w-full rounded-xl px-4 py-3 text-gray-900 bg-white outline-none text-sm sm:text-base"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                <option value="fresher">Fresher</option>
                <option value="semi">Semi-skilled</option>
                <option value="experienced">Experienced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <select
                  className="w-full rounded-xl pl-11 pr-4 py-3 text-gray-900 bg-white outline-none text-sm sm:text-base"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="bangalore">Bangalore</option>
                  <option value="whitefield">Whitefield</option>
                  <option value="electroniccity">Electronic City</option>
                  <option value="madiwala">Madiwala</option>
                  <option value="hsr">HSR Layout</option>
                  <option value="nelamangala">Nelamangala</option>
                  <option value="peenya">Peenya</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Service Charge (%)
              </label>
              <div className="relative">
                <BadgeIndianRupee
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="number"
                  min="0"
                  className="w-full rounded-xl pl-11 pr-4 py-3 text-gray-900 bg-white outline-none text-sm sm:text-base"
                  value={serviceCharge}
                  onChange={(e) => setServiceCharge(Number(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>

          <div className="bg-white text-gray-900 rounded-2xl p-5 sm:p-8 shadow-2xl">
            <p className="text-xs sm:text-sm uppercase tracking-[2px] text-blue-700 font-semibold mb-3">
              Estimate Summary
            </p>

            <p className="text-sm text-gray-500 mb-2">
              Pricing starts from ₹{baseRates[serviceType].toLocaleString()} per
              staff
            </p>

            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              {serviceLabels[serviceType]}
            </h3>

            <p className="text-sm sm:text-base text-gray-500 mb-6 leading-relaxed">
              For {result.qty} staff • {getShiftLabel(shiftType)} •{" "}
              {getExperienceLabel(experience)} • {getLocationLabel(location)}
            </p>

            <div className="space-y-4">
              <div className="flex justify-between gap-4 border-b border-gray-200 pb-3 text-sm sm:text-base">
                <span>Base salary cost</span>
                <span className="font-semibold text-right">
                  ₹ {result.baseSalaryCost.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between gap-4 border-b border-gray-200 pb-3 text-sm sm:text-base">
                <span>Adjusted operational cost</span>
                <span className="font-semibold text-right">
                  ₹ {result.adjustedOperationalCost.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between gap-4 border-b border-gray-200 pb-3 text-sm sm:text-base">
                <span>Service charge</span>
                <span className="font-semibold text-right">
                  ₹ {result.serviceFee.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between gap-4 pt-2 text-xl sm:text-2xl font-bold">
                <span>Estimated total</span>
                <span className="text-blue-800 text-right">
                  ₹ {result.total.toLocaleString()}
                </span>
              </div>
            </div>

            <p className="text-sm text-red-500 mt-3 font-medium leading-relaxed">
              Limited availability for immediate deployment. Contact now for
              priority allocation.
            </p>

            <div className="mt-6 rounded-2xl bg-blue-50 border border-blue-100 p-4">
              <p className="text-sm text-gray-700 leading-relaxed">
                This is an approximate monthly estimate. Final pricing may vary
                based on deployment urgency, compliance requirements, exact duty
                structure, weekly off pattern, and client-specific terms.
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex w-full sm:w-auto items-center justify-center text-center bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
              >
                Get Exact Quote
              </a>

              <button
                type="button"
                onClick={handleWhatsAppQuote}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  className="w-5 h-5 fill-white shrink-0"
                >
                  <path d="M16.001 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.813.84 5.547 2.427 7.893L2.667 29.333l5.573-2.373A13.245 13.245 0 0 0 16 29.333c7.36 0 13.333-5.973 13.333-13.333S23.36 2.667 16.001 2.667zm0 24c-2.347 0-4.653-.693-6.64-2l-.48-.28-3.307 1.413 1.413-3.227-.307-.493A10.64 10.64 0 0 1 5.333 16c0-5.867 4.8-10.667 10.667-10.667S26.667 10.133 26.667 16 21.867 26.667 16.001 26.667zm5.867-8.053c-.32-.16-1.893-.933-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-1.013 1.253-.187.213-.373.24-.693.08-.32-.16-1.347-.493-2.56-1.573-.947-.84-1.587-1.88-1.773-2.2-.187-.32-.02-.493.14-.653.147-.147.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.373-.26-.627-.52-.547-.72-.56-.187-.013-.4-.013-.613-.013-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.467 4.827.767.333 1.367.533 1.833.68.773.247 1.48.213 2.04.13.623-.093 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z" />
                </svg>
                Get Quote on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getShiftLabel(value) {
  if (value === "general") return "General Shift";
  if (value === "night") return "Night Shift";
  if (value === "twelve") return "12 Hour Shift";
  return "24/7 Rotation";
}

function getExperienceLabel(value) {
  if (value === "fresher") return "Fresher";
  if (value === "semi") return "Semi-skilled";
  return "Experienced";
}

function getLocationLabel(value) {
  if (value === "bangalore") return "Bangalore";
  if (value === "whitefield") return "Whitefield";
  if (value === "electroniccity") return "Electronic City";
  if (value === "madiwala") return "Madiwala";
  if (value === "hsr") return "HSR Layout";
  if (value === "nelamangala") return "Nelamangala";
  if (value === "peenya") return "Peenya";
  return "Other";
}