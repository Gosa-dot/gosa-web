import Header from "../components/global/Header";
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import QuoteCalculator from "../components/home/QuoteCalculator";
import IndustriesSection from "../components/home/IndustriesSection";
import ProcessSection from "../components/home/ProcessSection";
import ComplianceSection from "../components/home/ComplianceSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import ContactSection from "../components/home/ContactSection";
import Footer from "../components/global/Footer";
import FloatingActionButton from "../components/global/FloatingActionButton";

export default function HomePage() {
  return (
    <div className="bg-white text-gray-900">
      <Header />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <QuoteCalculator />
      <IndustriesSection />
      <ProcessSection />
      <ComplianceSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingActionButton />
    </div>
  );
}