export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-12 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-5">

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {/* COMPANY */}
          <div>
            <h3 className="text-white text-lg sm:text-xl font-bold mb-3">
              Gosa Management Services Pvt. Ltd.
            </h3>
            <p className="text-sm leading-relaxed max-w-sm">
              Reliable manpower solutions for housekeeping, security, kitchen,
              support, warehouse, and facility staffing requirements.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm sm:text-base">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-white transition">
                  Industries
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition">
                  Quote Calculator
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm sm:text-base">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Bangalore, Karnataka</li>
              <li>
                <a href="tel:+916366980678" className="hover:text-white transition">
                  +91 63669 80678
                </a>
              </li>
              <li>
                <a href="mailto:info@gosaservices.in" className="hover:text-white transition">
                  info@gosaservices.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-10 pt-6 border-t border-gray-800 text-xs sm:text-sm text-center">
          © 2026 Gosa Management Services Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}