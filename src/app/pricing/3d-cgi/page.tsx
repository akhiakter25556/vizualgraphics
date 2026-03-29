import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function ThreeDCGIPricingPage() {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black uppercase tracking-tighter mb-6">
              3D & CGI <span className="text-yellow-500">Pricing</span>
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Professional 3D modeling and CGI services with competitive pricing. Bring your ideas to life.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Basic 3D",
                price: "$50",
                features: [
                  "Simple 3D modeling",
                  "Basic texturing",
                  "Standard lighting",
                  "3-day delivery",
                  "2 revisions"
                ]
              },
              {
                name: "Advanced CGI",
                price: "$150",
                features: [
                  "Complex 3D modeling",
                  "Advanced texturing",
                  "Professional lighting",
                  "2-day delivery",
                  "5 revisions"
                ],
                popular: true
              },
              {
                name: "Premium CGI",
                price: "$300",
                features: [
                  "Photorealistic modeling",
                  "Advanced materials",
                  "Studio-quality rendering",
                  "1-day delivery",
                  "Unlimited revisions"
                ]
              }
            ].map((plan, i) => (
              <div
                key={i}
                className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all ${
                  plan.popular ? "ring-2 ring-yellow-500 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="bg-yellow-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-center mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-black mb-4">{plan.name}</h3>
                <div className="text-4xl font-black text-yellow-500 mb-2">{plan.price}</div>
                <div className="text-gray-600 mb-6">per project</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-yellow-100 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="/contact"
                  className="w-full bg-yellow-500 text-white py-3 rounded-lg font-bold hover:bg-black transition-all block text-center"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}