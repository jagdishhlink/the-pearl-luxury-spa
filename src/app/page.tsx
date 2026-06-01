"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Spa, Leaf, Droplet, Sun, PhoneCall, MapPin, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

const SITE_DATA = {
  name: "The Pearl Luxury Spa",
  headline: "Radiant Renewal in the Heart of Gota",
  phone: "070417 54816",
  address: "Shop-110, Silver Radiance-4, Sarkhej - Gandhinagar Hwy, Gota, Ahmedabad, Gujarat 382481",
  cta: "Book Your Transformation"
};

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

const SERVICES = [
  { 
    name: "Signature Pearl Rejuvenation", 
    icon: Spa, 
    description: "Luxurious full-body treatment using pearl essence" 
  },
  { 
    name: "Hydration Immersion Therapy", 
    icon: Droplet, 
    description: "Deep moisture restoration for radiant skin" 
  },
  { 
    name: "Stress Release Ritual", 
    icon: Leaf, 
    description: "Holistic relaxation and tension melting" 
  },
  { 
    name: "Radiance Facial Experience", 
    icon: Sun, 
    description: "Advanced facial rejuvenation technique" 
  }
];

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const servicesRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true });

  return (
    <div className="bg-white text-gray-900">
      <nav className="fixed w-full z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-[var(--color-primary)]">
            The Pearl Spa
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="hover:text-[var(--color-primary)] transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 w-full bg-white md:hidden">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="block py-3 px-4 border-b hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="min-h-screen flex items-center bg-gradient-to-br from-pink-100 to-white pt-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-[var(--color-primary)]">
              {SITE_DATA.headline}
            </h1>
            <p className="text-xl mb-8">
              Discover ultimate relaxation and rejuvenation at our premier spa.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="/book" 
                className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition"
              >
                {SITE_DATA.cta}
              </Link>
              <Link 
                href="/services" 
                className="border border-[var(--color-primary)] text-[var(--color-primary)] px-6 py-3 rounded-full hover:bg-pink-50 transition"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden md:block"
          >
            <img 
              src="/spa-hero.jpg" 
              alt="Spa Treatment" 
              className="rounded-xl shadow-lg"
            />
          </motion.div>
        </div>
      </header>

      {/* Services Grid */}
      <section ref={servicesRef} className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[var(--color-primary)]">
            Our Signature Services
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.name}
                initial={{ opacity: 0, y: 50 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2 
                }}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition"
              >
                <service.icon className="mx-auto mb-4 text-[var(--color-primary)] w-12 h-12" />
                <h3 className="font-semibold mb-2">{service.name}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--color-primary)] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform?</h2>
          <p className="text-xl mb-8">
            Experience luxury, relaxation, and personalized care.
          </p>
          <Link 
            href="/book" 
            className="bg-white text-[var(--color-primary)] px-8 py-4 rounded-full text-lg hover:bg-gray-100 transition"
          >
            Book Your Experience
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">The Pearl Luxury Spa</h3>
            <p>{SITE_DATA.address}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="block mb-2 hover:text-pink-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="flex items-center mb-2">
              <PhoneCall className="mr-2" />
              {SITE_DATA.phone}
            </div>
            <div className="flex items-center">
              <MapPin className="mr-2" />
              Gota, Ahmedabad
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}