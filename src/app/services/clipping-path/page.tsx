import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ClippingPathSection from "@/components/sections/ClippingPathSection";

export default function ClippingPathPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ClippingPathSection />
      <Footer />
    </main>
  );
}