import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

const WHATSAPP_NUMBER = "916366980678";
const CIRCLE_SIZE = 66;
const STROKE = 3;
const RADIUS = (CIRCLE_SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function FloatingActionButton() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const top = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    setProgress(docH > 0 ? (top / docH) * 100 : 0);
    setScrolled(top > 300);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50">
      <AnimatePresence mode="wait">
        {!scrolled ? (
          <WhatsAppFAB key="wa" />
        ) : (
          <ScrollFAB key="scroll" progress={progress} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── WhatsApp button with pulse ring ── */
function WhatsAppFAB() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I need manpower services`;

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ type: "spring", stiffness: 380, damping: 20 }}
    >
      {/* Tooltip */}
      <span className="
        absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5
        px-2.5 py-1 bg-[#075e54] text-white text-xs font-medium rounded-md
        whitespace-nowrap pointer-events-none
        opacity-0 group-hover:opacity-100 transition-opacity duration-150
        after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2
        after:border-4 after:border-transparent after:border-t-[#075e54]
      ">
        Chat on WhatsApp
      </span>

      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full border-2 border-green-400 animate-ping opacity-60 pointer-events-none" />

      <motion.button
        onClick={() => window.open(url, "_blank")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 350, damping: 18 }}
        className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1fba58] text-white flex items-center justify-center transition-colors duration-200 shadow-lg shadow-green-200"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </motion.button>
    </motion.div>
  );
}

/* ── Scroll-to-top with progress ring ── */
function ScrollFAB({ progress }) {
  const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ type: "spring", stiffness: 380, damping: 20 }}
    >
      {/* Tooltip */}
      <span className="
        absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5
        px-2.5 py-1 bg-[#1B3E85] text-white text-xs font-medium rounded-md
        whitespace-nowrap pointer-events-none
        opacity-0 group-hover:opacity-100 transition-opacity duration-150
        after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2
        after:border-4 after:border-transparent after:border-t-[#1B3E85]
      ">
        {Math.round(progress)}% scrolled
      </span>

      {/* Progress ring SVG */}
      <svg
        width={CIRCLE_SIZE}
        height={CIRCLE_SIZE}
        className="absolute top-0 left-0 -rotate-90 pointer-events-none"
        style={{ margin: "-5px" }}
      >
        <circle
          cx={CIRCLE_SIZE / 2} cy={CIRCLE_SIZE / 2} r={RADIUS}
          stroke="rgba(255,255,255,0.15)" strokeWidth={STROKE} fill="none"
        />
        <motion.circle
          cx={CIRCLE_SIZE / 2} cy={CIRCLE_SIZE / 2} r={RADIUS}
          stroke="rgba(255,255,255,0.75)" strokeWidth={STROKE} fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transition={{ duration: 0.25 }}
        />
      </svg>

      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 350, damping: 18 }}
        className="relative w-14 h-14 rounded-full bg-[#1B3E85] hover:bg-[#2d5cc5] text-white flex items-center justify-center transition-colors duration-200 shadow-lg shadow-blue-200"
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5" strokeWidth={2.5} />
      </motion.button>
    </motion.div>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.127 1.533 5.861L.057 23.846c-.083.332.233.636.563.538l6.094-1.594A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.045-1.393l-.361-.215-3.742.98 1.003-3.658-.236-.376A9.807 9.807 0 012.182 12c0-5.421 4.397-9.818 9.818-9.818 5.422 0 9.818 4.397 9.818 9.818 0 5.422-4.396 9.818-9.818 9.818z" />
    </svg>
  );
}