import { motion } from "framer-motion";
import { BrandingAddon } from "./components/BrandingAddon";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MarqueeSection } from "./components/MarqueeSection";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { Pricing } from "./components/Pricing";
import { Process } from "./components/Process";
import { Referral } from "./components/Referral";
import { Testimonials } from "./components/Testimonials";
import { WhyUs } from "./components/WhyUs";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <NoiseOverlay />
      <div className="relative min-h-screen overflow-x-hidden">
        <Header />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Hero />
          <MarqueeSection />
          <Testimonials />
          <WhyUs />
          <Process />
          <Pricing />
          <BrandingAddon />
          <Referral />
          <FinalCTA />
          <Footer />
        </motion.main>
      </div>
    </ThemeProvider>
  );
}
