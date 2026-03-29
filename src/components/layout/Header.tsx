"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { NAV_ITEMS, IMAGE_EDITING_SERVICES, SITE_CONFIG } from "@/lib/constants";
import { cn } from "../../lib/utils";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setActiveSubmenu(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="https://vizualgraphics.com/uploads/bzm-logo-white_tj9epf.webp"
              alt="Logo"
              width={48}
              height={48}
              className="object-contain"
            />
            <span className="font-bold text-2xl text-gray-900">{SITE_CONFIG.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" ref={dropdownRef}>
            {NAV_ITEMS.map((item) => {
              if ('hasDropdown' in item && item.hasDropdown) {
                return (
                  <div key={item.href} className="relative">
                    <button
                      onClick={() => {
                        setActiveDropdown(activeDropdown === item.label ? null : item.label);
                        setActiveSubmenu(null);
                      }}
                      className="flex items-center space-x-1 text-gray-700 hover:text-yellow-500 transition-colors font-medium"
                    >
                      <span>{item.label}</span>
                      <ChevronDown 
                        size={16} 
                        className={cn(
                          "transition-transform duration-200",
                          activeDropdown === item.label ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    
                    {/* Main Dropdown */}
                    {activeDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                        <div className="py-2">
                          {'dropdownItems' in item && item.dropdownItems?.map((dropdownItem) => (
                            <div key={dropdownItem.href} className="relative">
                              {/* Special handling for Image Pricing to show submenu ONLY in Services dropdown */}
                              {dropdownItem.label === "Image Pricing" && item.label === "Services" ? (
                                <div
                                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-yellow-500 transition-colors cursor-pointer"
                                  onMouseEnter={() => setActiveSubmenu("image-editing")}
                                >
                                  <div className="flex items-center">
                                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                                      <span className="text-yellow-600">{dropdownItem.icon}</span>
                                    </div>
                                    <div>
                                      <div className="font-medium">{dropdownItem.label}</div>
                                      <div className="text-sm text-gray-500">{dropdownItem.description}</div>
                                    </div>
                                  </div>
                                  <ChevronRight size={16} className="text-gray-400" />
                                </div>
                              ) : (
                                <Link
                                  href={dropdownItem.href}
                                  className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-yellow-500 transition-colors"
                                  onClick={() => {
                                    setActiveDropdown(null);
                                    setActiveSubmenu(null);
                                  }}
                                >
                                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                                    <span className="text-yellow-600">{dropdownItem.icon}</span>
                                  </div>
                                  <div>
                                    <div className="font-medium">{dropdownItem.label}</div>
                                    <div className="text-sm text-gray-500">{dropdownItem.description}</div>
                                  </div>
                                </Link>
                              )}

                              {/* Image Editing Submenu - ONLY for Services dropdown */}
                              {dropdownItem.label === "Image Pricing" && item.label === "Services" && activeSubmenu === "image-editing" && (
                                <div 
                                  className="absolute left-full top-0 ml-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                                  onMouseLeave={() => setActiveSubmenu(null)}
                                >
                                  <div className="py-2">
                                    {IMAGE_EDITING_SERVICES.map((service) => (
                                      <Link
                                        key={service.href}
                                        href={service.href}
                                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-yellow-500 transition-colors"
                                        onClick={() => {
                                          setActiveDropdown(null);
                                          setActiveSubmenu(null);
                                        }}
                                      >
                                        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                                          <span className="text-yellow-600 text-sm">{service.icon}</span>
                                        </div>
                                        <div>
                                          <div className="font-medium text-sm">{service.label}</div>
                                          <div className="text-xs text-gray-500">{service.description}</div>
                                        </div>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 hover:text-yellow-500 transition-colors font-medium"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={cn(
          "md:hidden transition-all duration-300 overflow-hidden",
          isMenuOpen ? "max-h-screen pb-4" : "max-h-0"
        )}>
          <nav className="flex flex-col space-y-4 pt-4">
            {NAV_ITEMS.map((item) => {
              if ('hasDropdown' in item && item.hasDropdown) {
                return (
                  <div key={item.href} className="space-y-2">
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                      className="flex items-center justify-between w-full text-gray-700 hover:text-yellow-500 transition-colors font-medium"
                    >
                      <span>{item.label}</span>
                      <ChevronDown 
                        size={16} 
                        className={cn(
                          "transition-transform duration-200",
                          activeDropdown === item.label ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    
                    {activeDropdown === item.label && (
                      <div className="pl-4 space-y-2">
                        {'dropdownItems' in item && item.dropdownItems?.map((dropdownItem) => (
                          <div key={dropdownItem.href}>
                            {dropdownItem.label === "Image Pricing" && item.label === "Services" ? (
                              <div>
                                <button
                                  onClick={() => setActiveSubmenu(activeSubmenu === "image-editing" ? null : "image-editing")}
                                  className="flex items-center justify-between w-full text-gray-600 hover:text-yellow-500 transition-colors py-1"
                                >
                                  <span>{dropdownItem.label}</span>
                                  <ChevronDown 
                                    size={14} 
                                    className={cn(
                                      "transition-transform duration-200",
                                      activeSubmenu === "image-editing" ? "rotate-180" : ""
                                    )}
                                  />
                                </button>
                                {activeSubmenu === "image-editing" && (
                                  <div className="pl-4 space-y-1 mt-2">
                                    {IMAGE_EDITING_SERVICES.map((service) => (
                                      <Link
                                        key={service.href}
                                        href={service.href}
                                        className="block text-sm text-gray-500 hover:text-yellow-500 transition-colors py-1"
                                        onClick={() => {
                                          setActiveDropdown(null);
                                          setActiveSubmenu(null);
                                          setIsMenuOpen(false);
                                        }}
                                      >
                                        {service.label}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <Link
                                href={dropdownItem.href}
                                className="block text-gray-600 hover:text-yellow-500 transition-colors"
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setActiveSubmenu(null);
                                  setIsMenuOpen(false);
                                }}
                              >
                                {dropdownItem.label}
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 hover:text-yellow-500 transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium transition-colors text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Quote
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}