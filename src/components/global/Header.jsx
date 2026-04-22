import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png"; 

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Quote Calculator", href: "#calculator" },
    { label: "Compliance", href: "#compliance" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <div className="h-16 sm:h-20 flex items-center justify-between gap-3">
            <a href="/" className="flex items-center min-w-0 shrink-0">
              {/* logo */}
              <img
                src={logo}
                alt="Gosa Management Services Logo"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-gray-700">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-blue-700 transition whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:block shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-blue-700 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition"
              >
                Get a Quote
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition shrink-0"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Side Drawer */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white z-50 shadow-2xl p-5 flex flex-col transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
{/* Drawer Header */}
<div className="flex items-center justify-between gap-3 mb-6">
  <div className="flex items-center gap-3 min-w-0">
    <img
      src={logo}
      alt="Gosa Management Services Logo"
      className="h-10 w-auto object-contain shrink-0"
    />
    <div className="min-w-0">
      <p className="text-sm font-bold text-gray-900 leading-tight truncate">
        Gosa Management Services
      </p>
      <p className="text-[11px] text-gray-500 leading-tight">
        Pvt Ltd
      </p>
    </div>
  </div>

  <button
    type="button"
    aria-label="Close menu"
    onClick={() => setMenuOpen(false)}
    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition shrink-0"
  >
    <X size={22} />
  </button>
</div>

        {/* Mobile Nav Links */}
        <nav className="flex flex-col gap-1 text-sm font-medium text-gray-700">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-gray-100 hover:text-blue-700 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile CTA */}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-auto inline-flex items-center justify-center w-full bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
        >
          Get a Quote
        </a>
      </div>
    </>
  );
}