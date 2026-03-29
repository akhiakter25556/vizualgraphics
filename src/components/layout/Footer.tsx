"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF,  FaLinkedinIn } from "react-icons/fa";
import { SITE_CONFIG, NAV_ITEMS } from "../../lib/constants";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { sendEmail } from "../../lib/emailjs";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "success" | "error">("idle");

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    setSubscribeStatus("idle");

    try {
      const result = await sendEmail({
        from_name: "Newsletter Subscriber",
        from_email: email,
        message: `New newsletter subscription from: ${email}`,
        to_name: "Visual Graphics Team",
        subject: "Newsletter Subscription"
      });

      if (result.success) {
        setSubscribeStatus("success");
        setEmail("");
      } else {
        setSubscribeStatus("error");
      }
    } catch (error) {
      setSubscribeStatus("error");
    } finally {
      setIsSubscribing(false);
    }
  };
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Company Info */}
          <div className="space-y-5">
            <div className="flex items-center space-x-3">
              <Image
                src="https://vizualgraphics.com/uploads/bzm-logo-white_tj9epf.webp"
                alt="Logo"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>

            <p className="text-gray-400 leading-relaxed text-sm">
              {SITE_CONFIG.description}
            </p>

       <div className="flex space-x-4 pt-2">
  <Link href={SITE_CONFIG.links.facebook}>
    <FaFacebookF className="w-5 h-5 text-gray-400 hover:text-yellow-500 transition duration-300" />
  </Link>

  <Link href={SITE_CONFIG.links.instagram}>
    <FaInstagram className="w-5 h-5 text-gray-400 hover:text-yellow-500 transition duration-300" />
  </Link>

  <Link href={SITE_CONFIG.links.linkedin}>
    <FaLinkedinIn className="w-5 h-5 text-gray-400 hover:text-yellow-500 transition duration-300" />
  </Link>
</div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-500">Quick Links</h3>

            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-yellow-500 hover:translate-x-1 transition-all duration-300 text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-500">Services</h3>

            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/photo-editing" className="text-gray-400 hover:text-yellow-500 transition">
                  Photo Editing
                </Link>
              </li>

              <li>
                <Link href="/services/clipping-path" className="text-gray-400 hover:text-yellow-500 transition">
                  Clipping Path
                </Link>
              </li>

              <li>
                <Link href="/services/logo-design" className="text-gray-400 hover:text-yellow-500 transition">
                  Logo Design
                </Link>
              </li>

              <li>
                <Link href="/services/web-design" className="text-gray-400 hover:text-yellow-500 transition">
                  Web Design
                </Link>
              </li>

              <li>
                <Link href="/services/video-editing" className="text-gray-400 hover:text-yellow-500 transition">
                  Video Editing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-500">Contact Info</h3>

            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-yellow-500" />
                <span className="text-gray-400">{SITE_CONFIG.phone}</span>
              </div>

              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-yellow-500" />
                <span className="text-gray-400">{SITE_CONFIG.email}</span>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-yellow-500 mt-1" />
                <span className="text-gray-400">{SITE_CONFIG.address}</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-500">
              Newsletter
            </h3>

            <p className="text-gray-400 text-sm">
              Subscribe to get latest updates and design tips.
            </p>

            {subscribeStatus === "success" && (
              <div className="bg-green-600 text-white text-xs px-3 py-2 rounded">
                Successfully subscribed!
              </div>
            )}
            {subscribeStatus === "error" && (
              <div className="bg-red-600 text-white text-xs px-3 py-2 rounded">
                Subscription failed. Please try again.
              </div>
            )}

            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:border-yellow-500"
                required
              />

              <button 
                type="submit"
                disabled={isSubscribing}
                className="w-full bg-yellow-500 text-black font-medium py-2 rounded hover:bg-yellow-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubscribing ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-gray-400 hover:text-yellow-500 text-sm transition"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-gray-400 hover:text-yellow-500 text-sm transition"
            >
              Terms of Service
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}