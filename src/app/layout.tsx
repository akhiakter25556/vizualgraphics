import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Visual Graphics - Professional Photo Editing & Design Services",
  description: "Professional photo editing, clipping path, logo design, and web design services for e-commerce and brand marketing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="https://vizualgraphics.com/storage/home/hero/JCI3E96TCq54fY1bLJoGyAJKSGB5NkVvBP5Zj9I7.mp4" as="video" type="video/mp4" />
      </head>
      <body className={inter.className}>
        <div id="loading-overlay" className="fixed inset-0 bg-white z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-yellow-500 rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Visual Graphics</h2>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                const overlay = document.getElementById('loading-overlay');
                if (overlay) {
                  overlay.style.opacity = '0';
                  setTimeout(() => {
                    overlay.style.display = 'none';
                  }, 300);
                }
              });
            `,
          }}
        />
      </body>
    </html>
  );
}