"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Menu, X, Sparkles, Leaf, Heart, Star } from "lucide-react";
import { useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" }
];

const SERVICES = [
  {
    title: "Signature Pearl Rejuvenation",
    icon: Sparkles,
    description: "Luxurious full-body renewal experience"
  },
  {
    title: "Hydration Immersion Therapy",
    icon: Leaf,
    description: "Deep moisture restoration treatment"
  },
  {
    title: "Stress Release Ritual",
    icon: Heart,
    description: "Holistic relaxation and tension relief"
  },
  {
    title: "Radiance Facial Experience",
    icon: Star,
    description: "Advanced skin luminosity treatment"
  }
];

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-[var(--color-primary)]">
            The Pearl Luxury Spa
          </Link>
          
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
          
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="block px-4 py-3 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <header className="pt-24 pb-16 bg-gray-50 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 50 }}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--color-primary)]">
            Radiant Renewal in the Heart of Gota
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Transformative wellness experiences that rejuvenate body, mind, and spirit
          </p>
          <Link 
            href="/booking" 
            className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition"
          >
            Book Your Transformation
          </Link>
        </motion.div>
      </header>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-[var(--color-primary)]">
          Our Signature Services
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition"
            >
              <service.icon className="mx-auto mb-4 text-[var(--color-primary)] w-12 h-12" />
              <h3 className="font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p>070417 54816</p>
            <p>Shop-110, Silver Radiance-4</p>
            <p>Sarkhej - Gandhinagar Hwy, Gota</p>
            <p>Ahmedabad, Gujarat 382481</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="block mb-2 hover:text-[var(--color-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <p>Monday - Saturday: 10am - 8pm</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </footer>
    </div>
  );
}