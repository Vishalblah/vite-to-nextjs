"use client"
import { navLinks } from "@/constants"
import Link from "next/link"
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";


export default function Navbar(){
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

    return (
       <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 text-rose-600 hover:text-rose-700 transition-colors">
              <Heart size={24} fill="currentColor" />
              <span className="font-serif text-xl">kajal & Sumit</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.id}
                  className={`transition-colors ${
                    isActive(link.id)
                      ? "text-rose-600 font-semibold"
                      : "text-gray-600 hover:text-rose-500"
                  }`}
                >
                  {link.title}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600 hover:text-rose-600 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-2 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.id}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block transition-colors ${
                    isActive(link.id)
                      ? "text-rose-600 font-semibold"
                      : "text-gray-600 hover:text-rose-500"
                  }`}
                >
                  {link.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
 </div>
    )
}