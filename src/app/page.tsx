"use client";

import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import ServicesSection from "@/components/sections/ServicesSection";
import VideoEditingSection from "@/components/sections/VideoEditingSection";
import PortfolioGridSection from "@/components/sections/PortfolioGridSection";
import StatsSection from "@/components/sections/StatsSection";
import DigitalTwinsSection from "@/components/sections/DigitalTwinsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import BrandMarquee from "@/components/common/BrandMarquee";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Ensure all components are ready
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      <div style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.3s ease-in-out' }}>
        <HeroSection />
        <MarqueeSection />
        <BeforeAfterSection />
        <ServicesSection />
        <VideoEditingSection />
        <StatsSection />
        <DigitalTwinsSection />
        <PortfolioGridSection />
        <TestimonialsSection />
        <BrandMarquee 
          title="Trusted by Industry Leaders"
          speed={25}
        />
        <CTASection />
      </div>
      <Footer />
    </main>
  );
}