"use client";

import { useState, useEffect } from "react";
import { Menu, X, Satellite, Shield, Cpu, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import VyomGarudLogo from '../assets/VyomGarudlogo.png';

export default function Navbar() {
  const [active, setActive] = useState("#top");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["#top", "#about", "#capabilities", "#contact"];

    const scrollHandler = () => {
      const scrollPosition = window.scrollY + 100;
      setScrolled(window.scrollY > 50);

      for (let id of sections) {
        const sec = document.querySelector(id);
        if (!sec) continue;

        const rect = sec.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionBottom = sectionTop + rect.height;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActive(id);
          break;
        }
      }
    };

    scrollHandler();
    window.addEventListener("scroll", scrollHandler, { passive: true });
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  const scrollTo = (id) => {
    if (id === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  const links = [
    { id: "#top", label: "Home", icon: Satellite },
    { id: "#about", label: "About", icon: Cpu },
    { id: "#capabilities", label: "Capabilities", icon: Shield },
    { id: "#contact", label: "Contact", icon: Phone },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 overflow-hidden backdrop-blur-xl transition-all duration-500 ${
        scrolled 
          ? "bg-black/80 border-b border-orange-500/20 shadow-2xl" 
          : "bg-black/40 border-b border-white/10 shadow-lg"
      }`}
    >
      {/* Animated HUD Grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(#ff7b00 1px, transparent 1px),
              linear-gradient(90deg, #ff7b00 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
          animate={{ 
            backgroundPosition: ['0px 0px', '40px 40px']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        {/* Scanning Line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent"
          animate={{ y: ["0%", "100%"] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => scrollTo("#top")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && scrollTo("#top")}
        >
          <motion.div
            className="relative"
            whileHover={{ rotate: 5 }}
            animate={{ rotate: [0, -2, 0, 2, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <motion.img 
              src={VyomGarudLogo.src} 
              alt="VyomGarud Logo" 
              className="w-10 h-10 drop-shadow-lg"
            />
            {/* Logo Glow */}
            <motion.div
              className="absolute inset-0 bg-orange-500 rounded-full blur-md opacity-0 group-hover:opacity-30"
              transition={{ duration: 0.3 }}
            />
          </motion.div>
          
          <div className="flex flex-col">
            <motion.span 
              className="text-2xl font-black tracking-tight text-white font-poppins"
              whileHover={{ color: "#ff7b00" }}
              transition={{ duration: 0.2 }}
            >
              Vyom<span className="text-orange-500">Garud</span>
            </motion.span>
            <motion.span 
              className="text-xs text-gray-400 tracking-wider font-inter"
              initial={{ opacity: 0.7 }}
              whileHover={{ opacity: 1 }}
            >
              AUTONOMOUS SYSTEMS
            </motion.span>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <motion.button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`relative group px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  active === link.id
                    ? "text-orange-500 bg-orange-500/10 border border-orange-500/20"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                } font-montserrat`}
              >
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ 
                      scale: active === link.id ? [1, 1.2, 1] : 1,
                      rotate: active === link.id ? [0, 5, 0] : 0
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <IconComponent className="w-4 h-4" />
                  </motion.div>
                  {link.label}
                </div>

                {/* Active Indicator */}
                {active === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-0 border-2 border-orange-500/30 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Hover Pulse */}
                <motion.div
                  className="absolute inset-0 bg-orange-500/5 rounded-xl opacity-0 group-hover:opacity-100"
                  initial={false}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="lg:hidden relative p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button Pulse */}
          <motion.div
            className="absolute inset-0 border-2 border-orange-500/30 rounded-xl opacity-0"
            animate={{ 
              opacity: [0, 0.5, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3
            }}
          />
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-black/95 backdrop-blur-2xl border-t border-orange-500/20 shadow-2xl"
          >
            <div className="px-6 py-6 space-y-2">
              {links.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <motion.button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full flex items-center gap-4 text-left p-4 rounded-2xl font-medium transition-all duration-300 ${
                      active === link.id
                        ? "text-orange-500 bg-orange-500/10 border border-orange-500/20"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    } font-montserrat`}
                  >
                    <motion.div
                      animate={{ 
                        scale: active === link.id ? 1.2 : 1,
                        rotate: active === link.id ? 5 : 0
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </motion.div>
                    <span className="text-lg">{link.label}</span>
                    
                    {/* Active Dot */}
                    {active === link.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto w-2 h-2 bg-orange-500 rounded-full"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="px-6 py-4 border-t border-white/10"
            >
              <div className="flex items-center justify-between text-sm text-gray-400 font-inter">
                <span>Military-Grade UAV Systems</span>
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-green-500 font-mono">ONLINE</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}