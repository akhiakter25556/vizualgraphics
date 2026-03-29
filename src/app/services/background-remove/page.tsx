import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackgroundRemoveSection from "@/components/sections/BackgroundRemoveSection";

export default function BackgroundRemovePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <BackgroundRemoveSection />
      <Footer />
    </main>
  );
}