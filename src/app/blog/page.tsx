import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogSection from "@/components/sections/BlogSection";

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <BlogSection />
      <Footer />
    </main>
  );
}