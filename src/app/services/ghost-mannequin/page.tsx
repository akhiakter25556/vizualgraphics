import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GhostMannequinSection from "@/components/sections/GhostMannequinSection";

export default function GhostMannequinPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <GhostMannequinSection />
      <Footer />
    </main>
  );
}