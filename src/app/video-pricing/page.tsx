import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VideoPricingSection from "@/components/sections/VideoPricingSection";

export default function VideoPricingPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <VideoPricingSection />
      <Footer />
    </main>
  );
}