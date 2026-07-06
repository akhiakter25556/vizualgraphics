import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/constants";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen bg-white">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-black uppercase tracking-tighter mb-8">
              Terms of <span className="text-yellow-500">Service</span>
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 text-lg mb-8">
                Last updated: {new Date().toLocaleDateString()}
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
                <p className="text-gray-700 mb-4">
                  By accessing and using Visual Graphics services, you accept and agree to be bound 
                  by the terms and provision of this agreement.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Services</h2>
                <p className="text-gray-700 mb-4">
                  Visual Graphics provides professional photo editing, graphic design, and digital 
                  content creation services. All services are subject to availability and our 
                  current pricing structure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Payment Terms</h2>
                <p className="text-gray-700 mb-4">
                  Payment is required before work begins unless otherwise agreed upon in writing. 
                  All prices are subject to change without notice.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
                <p className="text-gray-700 mb-4">
                  Upon full payment, clients receive full rights to the completed work. Visual Graphics 
                  retains the right to use completed work for portfolio and marketing purposes.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <p className="text-gray-700">
                  For questions regarding these terms, please contact us at{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-yellow-500 hover:underline">
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}