"use client";
import { motion } from "framer-motion";
import { 
  Satellite, 
  Twitter,
  Linkedin,
  Github,
  Youtube,
  Globe,
  MapPin,
  Shield,
  Zap,
  Target
} from "lucide-react";

import VyomGarudLogo from '../assets/VyomGarudlogo.png';

export default function Footer() {
  const footerSections = [
    {
      title: "Products",
      links: [
        "Tactical Recon UAV",
        "Autonomy Engine", 
        "Ground Control Suite",
        "Secure Comms System",
        "Mission Planning Tools",
        "AI Analytics Platform"
      ]
    },
    {
      title: "Solutions",
      links: [
        "Defense & Military",
        "Border Surveillance", 
        "Infrastructure Inspection",
        "Disaster Response",
        "Environmental Monitoring",
        "Security Operations"
      ]
    },
    {
      title: "Technology",
      links: [
        "AI & Machine Learning",
        "Sensor Fusion", 
        "Encrypted Communications",
        "Autonomous Navigation",
        "Cloud Infrastructure",
        "API Integration"
      ]
    },
    {
      title: "Company",
      links: [
        "About VyomGarud",
        "Leadership Team", 
        "Careers",
        "Press & Media",
        "Strategic Partners",
        "Contact Command"
      ]
    },
    {
      title: "Resources",
      links: [
        "Technical Documentation",
        "Case Studies", 
        "White Papers",
        "API Reference",
        "Support Center",
        "Training Programs"
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Globe, href: "#", label: "Website" }
  ];

  const features = [
    { icon: Shield, text: "Military Grade Security" },
    { icon: Zap, text: "Real-time Analytics" },
    { icon: Target, text: "Precision Operations" }
  ];

  return (
    <footer className="relative bg-black/90 border-black/90 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,123,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,123,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* Floating Elements */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-500/20 rounded-full"
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
            style={{
              left: `${10 + (i * 8)}%`,
              top: `${20 + (i * 6)}%`,
            }}
          />
        ))}

        {/* Scanning Line */}
        <motion.div
          animate={{ y: ["0%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section - Brand & Features */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center"
              >
                <img src={VyomGarudLogo.src} alt="VyomGarud Logo" className="w-8 h-8" />
              </motion.div>
              <div>
                <h3 className="text-3xl font-bold text-white font-poppins">
                  Vyom<span className="text-orange-500">Garud</span>
                </h3>
                <p className="text-gray-400 mt-1 font-inter">Autonomous UAV Systems</p>
              </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed max-w-md font-inter">
              Advanced unmanned systems powered by cutting-edge AI and secure communications 
              for defense, surveillance, and industrial applications.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-gray-300 hover:border-orange-500/50 hover:text-orange-500 transition-all group font-inter"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="text-sm font-medium">{feature.text}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4 pt-4"
            >
              <span className="text-gray-400 text-sm font-medium font-inter">Follow our mission:</span>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-orange-500 hover:border-orange-500/50 transition-all"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Links Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-8"
          >
            {footerSections.map((section, index) => (
              <div key={section.title}>
                <motion.h4 
                  className="text-lg font-semibold text-white mb-4 font-poppins"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {section.title}
                </motion.h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <motion.li
                      key={linkIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + (index * 0.1) + (linkIndex * 0.05) }}
                    >
                      <a
                        href="#"
                        className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200 group flex items-center gap-2 font-inter"
                      >
                        <motion.span
                          whileHover={{ x: 3 }}
                          className="transition-transform duration-200"
                        >
                          {link}
                        </motion.span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Copyright & Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center gap-2 text-gray-400 mb-2 justify-center lg:justify-start font-inter">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Secure Operations Center • India</span>
              </div>
              <p className="text-gray-500 text-sm font-inter">
                © {new Date().getFullYear()} VyomGarud Technologies. All rights reserved.
              </p>
              <p className="text-gray-600 text-xs mt-1 font-inter">
                Built by Aditya Kumar
              </p>
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {[
                "Privacy Policy",
                "Terms of Service", 
                "Cookie Policy",
                "Security Compliance",
                "Export Controls"
              ].map((link, index) => (
                <motion.a
                  key={link}
                  href="#"
                  whileHover={{ scale: 1.05, color: "#ff7b00" }}
                  className="text-gray-500 hover:text-orange-500 text-sm transition-colors font-inter"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {link}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* System Status */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-3 mt-6 pt-6 border-t border-gray-800"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-green-500 rounded-full"
            />
            <span className="text-green-500 text-sm font-mono">SYSTEM STATUS: OPERATIONAL</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}