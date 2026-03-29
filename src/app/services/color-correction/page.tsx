import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ColorCorrectionSection from "@/components/sections/ColorCorrectionSection";

export default function ColorCorrectionPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ColorCorrectionSection />
      <Footer />
    </main>
  );
}