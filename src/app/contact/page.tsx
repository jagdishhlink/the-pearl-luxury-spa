"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  Spa, 
  Heart 
} from "lucide-react";

const CONTACT_DATA = {
  name: "The Pearl Luxury Spa",
  address: "Shop-110, Silver Radiance-4, Sarkhej - Gandhinagar Hwy, Gota, Ahmedabad, Gujarat 382481",
  phone: "070417 54816",
  email: "contact@pearluxuryspa.com",
  headline: "Radiant Renewal in the Heart of Gota",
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
  "Signature Pearl Rejuvenation",
  "Hydration Immersion Therapy", 
  "Stress Release Ritual",
  "Radiance Facial Experience"
];

export default function ContactPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-[#be185d] flex items-center">
            <Spa className="mr-2" /> Pearl Spa
          </Link>
          <div className="hidden md:flex space-x-6">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="hover:text-[#be185d] transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <button className="md:hidden">
            <Menu />
          </button>
        </div>
      </nav>

      {/* Page Header */}
      <motion.header 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-24 pb-16 text-center bg-pink-50"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-[#be185d]">
          {CONTACT_DATA.headline}
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          {CONTACT_DATA.cta}
        </p>
      </motion.header>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex items-center space-x-4">
            <MapPin className="text-[#be185d] w-10 h-10" />
            <div>
              <h3 className="font-semibold">Our Location</h3>
              <p>{CONTACT_DATA.address}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Phone className="text-[#be185d] w-10 h-10" />
            <div>
              <h3 className="font-semibold">Contact Number</h3>
              <p>{CONTACT_DATA.phone}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Mail className="text-[#be185d] w-10 h-10" />
            <div>
              <h3 className="font-semibold">Email Address</h3>
              <p>{CONTACT_DATA.email}</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 bg-pink-50 p-8 rounded-lg"
        >
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full p-3 border rounded" 
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            className="w-full p-3 border rounded" 
          />
          <textarea 
            placeholder="Your Message" 
            className="w-full p-3 border rounded h-32"
          />
          <button 
            className="w-full bg-[#be185d] text-white py-3 rounded hover:bg-pink-700 transition"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Services Preview */}
      <section className="bg-pink-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#be185d] mb-8">
            Our Signature Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white p-6 rounded-lg text-center shadow-sm"
              >
                <Heart className="mx-auto mb-4 text-[#be185d]" />
                <h3 className="font-semibold">{service}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 grid sm:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold text-[#be185d] mb-4">The Pearl Luxury Spa</h4>
            <p>Transforming wellness through luxurious treatments</p>
          </div>
          <div>
            <h4 className="font-bold text-[#be185d] mb-4">Quick Links</h4>
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="block hover:text-[#be185d]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h4 className="font-bold text-[#be185d] mb-4">Contact Us</h4>
            <p>{CONTACT_DATA.phone}</p>
            <p>{CONTACT_DATA.email}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}