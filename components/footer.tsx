"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Phone } from "lucide-react" // Added Mail icon and Phone icon
import Link from "next/link"

export function Footer() {
  const footerLinks = {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      { label: "Industry Visits", href: "/services#industrial" },
      { label: "Internships", href: "/services#internships" },
      { label: "Corporate Talks", href: "/services#talks" },
      { label: "Immersion Programs", href: "/services#immersion" },
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/grow_grad?utm_source=qr&igsh=MWh5NHVyMXl3M2F0Mg==",
      label: "Instagram",
    }, // Updated Instagram href
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ]

  // Filter out Phone and Email from contactInfo
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "+91 9172789196 / +91 9021289196", // Combined phone numbers
    },
    {
      icon: Mail, // Added Mail icon
      title: "Email",
      content: "hr@growgrad.in", // Added email ID
    },
    {
      icon: MapPin,
      title: "Address",
      content: "2nd floor, plot no 691/A/68 Sai Galaxy Building, Geeta Nagar, Zindabai takli road, Nagpur 440030",
      description: "Maharashtra, India",
    },
  ]

  return (
    <footer className="bg-gradient-to-br from-navy-950 to-teal-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-teal-700">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Stay Updated with GrowGrad</h3>
            <p className="text-gray-300 mb-6">
              Get the latest updates on our programs, success stories, and educational opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-navy-800 border-teal-600 text-white placeholder:text-gray-400"
              />
              <Button className="bg-gradient-to-r from-gold-500 to-metallic-500 hover:from-gold-600 hover:to-metallic-600 text-navy-950 transform hover:scale-105 transition-all duration-300">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-2xl font-bold bg-gradient-to-r from-gold-400 to-metallic-400 bg-clip-text text-transparent">
                GrowGrad
              </span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Bridging students to industry through transformative educational experiences. We provide industry visits,
              internships, corporate talks, and global immersion programs.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <div
                  key={info.title}
                  className="flex items-start space-x-4 hover:scale-105 transition-transform duration-300"
                >
                  <div className="bg-teal-900/50 p-3 rounded-lg">
                    <info.icon className="h-5 w-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{info.title}</h4>
                    <p className="text-white font-medium">{info.content}</p>
                    {info.description && <p className="text-sm text-gray-300">{info.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-emerald-400 hover:scale-105 transition-all duration-300 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-emerald-400 hover:scale-105 transition-all duration-300 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-emerald-400 hover:scale-105 transition-all duration-300 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-teal-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">© {new Date().getFullYear()} GrowGrad. All rights reserved.</p>

            {/* Social Links */}
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-gray-300 hover:text-gold-400 hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
