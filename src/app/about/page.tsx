"use client";

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Menu, X, Phone, Leaf, Star, Award } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' }
];

const SERVICES = [
  'Signature Pearl Rejuvenation',
  'Hydration Immersion Therapy', 
  'Stress Release Ritual',
  'Radiance Facial Experience'
];

const CONTACT_INFO = {
  phone: '070417 54816',
  address: 'Shop-110, Silver Radiance-4, Sarkhej - Gandhinagar Hwy, Gota, Ahmedabad, Gujarat 382481'
};

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm">
        <div className="container mx-auto px-4 flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-[var(--color-primary)]">
            The Pearl Luxury Spa
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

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
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute w-full bg-white shadow-lg"
          >
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="block px-4 py-3 border-b hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Page Header */}
      <header className="pt-24 pb-16 bg-pink-50 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-4"
        >
          Radiant Renewal in the Heart of Gota
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-2xl mx-auto text-lg text-gray-600"
        >
          Where Elegance Meets Wellness
        </motion.p>
      </header>

      {/* About Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold mb-6 text-[var(--color-primary)]">Our Wellness Philosophy</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              At The Pearl Luxury Spa, we transform wellness into an art form. Our holistic approach combines luxurious treatments, expert techniques, and personalized care to rejuvenate your body, mind, and spirit.
            </p>
            <Link 
              href="/contact" 
              className="inline-block bg-[var(--color-primary)] text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition"
            >
              Book Your Transformation
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-pink-50 p-4 rounded-lg text-center"
              >
                <Leaf className="mx-auto mb-3 text-[var(--color-primary)]" />
                <p className="font-medium">{service}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4 text-[var(--color-primary)]">Contact</h3>
            <p className="flex items-center mb-2">
              <Phone className="mr-2 text-[var(--color-primary)]" size={20} />
              {CONTACT_INFO.phone}
            </p>
            <p>{CONTACT_INFO.address}</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4 text-[var(--color-primary)]">Quick Links</h3>
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="block hover:text-[var(--color-primary)] mb-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4 text-[var(--color-primary)]">Hours</h3>
            <p>Mon-Sat: 10 AM - 8 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </footer>
    </div>
  );
}