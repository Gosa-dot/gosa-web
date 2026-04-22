const testimonials = [
  {
    name: "Operations Manager",
    company: "Corporate Facility Client",
    text: "Their housekeeping and office support staff helped us manage operations smoothly. Deployment was quick and professional.",
  },
  {
    name: "Restaurant Owner",
    company: "Hospitality Client",
    text: "We required kitchen helpers and pantry staff urgently, and the support was reliable and well coordinated.",
  },
  {
    name: "Apartment Admin",
    company: "Residential Community",
    text: "The security and housekeeping manpower provided was disciplined, punctual, and easy to manage.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="uppercase tracking-[3px] text-blue-700 text-xs sm:text-sm font-semibold mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 leading-tight">
            What Clients Say About Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((item) => (
            <div
              key={item.name + item.company}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-6"
            >
              <p className="text-gray-700 text-sm sm:text-base mb-5 leading-relaxed">
                “{item.text}”
              </p>
              <div>
                <p className="font-bold text-blue-900 text-sm sm:text-base">
                  {item.name}
                </p>
                <p className="text-xs sm:text-sm text-gray-500">
                  {item.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}