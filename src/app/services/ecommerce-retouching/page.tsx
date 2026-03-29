import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EditorialRetouchingSection from "@/components/sections/EditorialRetouchingSection";

export default function EcommerceRetouchingPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <EditorialRetouchingSection />
      </main>
      <Footer />
    </>
  );
}