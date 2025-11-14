"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Send, Phone, Mail, MapPin, Satellite, Shield, Target } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const formRef = useRef(null);

  useEffect(() => {
    const animation = animate(count, 100, { duration: 2 });
    return animation.stop;
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="bg-black/90">
      <motion.footer
        id="contact"
        className="relative py-32 overflow-hidden bg-charcoal"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Radar Scan */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96"
          >
            <div className="w-full h-full border-2 border-orange-500/20 rounded-full">
              <div className="absolute top-0 left-1/2 w-1 h-1/2 bg-gradient-to-b from-orange-500 to-transparent transform -translate-x-1/2">
                <div className="w-2 h-2 bg-orange-500 rounded-full -mt-1 -ml-0.5" />
              </div>
            </div>
          </motion.div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,123,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,123,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]" />

          {/* Floating Icons */}
          {[Satellite, Shield, Target].map((Icon, index) => (
            <motion.div
              key={index}
              className="absolute text-orange-500/10"
              animate={{
                y: [0, -30, 0],
                x: [0, Math.sin(index) * 20, 0],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 8 + index * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                left: `${20 + index * 30}%`,
                top: `${20 + index * 20}%`
              }}
            >
              <Icon size={40} />
            </motion.div>
          ))}

          {/* Pulsing Orbs */}
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/4 right-1/4 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-1 bg-orange-500 mx-auto mb-6 rounded-full"
            />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-poppins">
              Mission <span className="text-orange-500">Command</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-inter">
              Ready to deploy advanced UAV solutions for your operational needs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="p-8 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-gray-700 shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-6 font-poppins">Command Center</h3>
                
                <div className="space-y-6">
                  {[
                    { icon: Phone, text: "+91 8881444693", label: "Secure Line" },
                    { icon: Mail, text: "hello@vyomgarud.example", label: "Encrypted Comms" },
                    { icon: MapPin, text: "India Headquarters", label: "Operations Base" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/50 border border-gray-700 group hover:border-orange-500/50 transition-all"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center group-hover:bg-orange-500/20 transition-colors"
                      >
                        <item.icon className="w-6 h-6 text-orange-500" />
                      </motion.div>
                      <div>
                        <p className="text-white font-semibold font-montserrat">{item.text}</p>
                        <p className="text-gray-400 text-sm font-inter">{item.label}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Status Indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 p-4 rounded-xl bg-green-500/10 border border-green-500/20"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 bg-green-500 rounded-full"
                    />
                    <div>
                      <p className="text-green-500 font-semibold font-montserrat">Systems Online</p>
                      <p className="text-green-500/70 text-sm font-inter">All communication channels secure</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              {/* Form Glow */}
              <div className="absolute inset-0 bg-orange-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <form 
                onSubmit={handleSubmit}
                className="relative p-8 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-gray-700 shadow-2xl space-y-6 group hover:border-orange-500/50 transition-all"
              >
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-2xl font-bold text-white mb-2 font-poppins"
                >
                  Initiate Contact Protocol
                </motion.h3>
                <p className="text-gray-400 mb-6 font-inter">Secure transmission encrypted</p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-16 h-16 bg-green-500/20 border border-green-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    >
                      <Send className="w-8 h-8 text-green-500" />
                    </motion.div>
                    <h4 className="text-xl font-bold text-green-500 mb-2 font-montserrat">Transmission Sent</h4>
                    <p className="text-gray-300 font-inter">Message encrypted and delivered to command center</p>
                  </motion.div>
                ) : (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="space-y-4"
                    >
                      <div className="relative">
                        <input 
                          className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-inter"
                          placeholder="Operator Name"
                          required
                        />
                        <motion.div
                          whileFocus={{ scale: 1.05 }}
                          className="absolute inset-0 rounded-xl border-2 border-transparent pointer-events-none"
                        />
                      </div>

                      <div className="relative">
                        <input 
                          type="email"
                          className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-inter"
                          placeholder="Secure Email"
                          required
                        />
                      </div>

                      <div className="relative">
                        <textarea 
                          rows="4"
                          className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-none font-inter"
                          placeholder="Mission Brief"
                          required
                        />
                      </div>
                    </motion.div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 px-6 bg-orange-500 text-black font-bold rounded-xl overflow-hidden relative group/btn shadow-lg hover:shadow-orange-500/20 transition-all font-montserrat"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <Send className="w-5 h-5" />
                        Encrypt & Transmit
                      </span>
                      
                      {/* Button Shine */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />
                      
                      {/* Loading Bar */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        className="absolute bottom-0 left-0 w-full h-1 bg-white/30 origin-left"
                      />
                    </motion.button>
                  </>
                )}
              </form>
            </motion.div>
          </div>



        </div>

        {/* Custom Styles */}
        <style jsx>{`
          .bg-charcoal {
            background-color: #1a1a1a;
          }
        `}</style>
      </motion.footer>
    </div>
  );
}