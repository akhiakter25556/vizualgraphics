import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CareerSection from "@/components/sections/CareerSection";

export default function CareerPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <CareerSection />
      <Footer />
    </main>
  );
}