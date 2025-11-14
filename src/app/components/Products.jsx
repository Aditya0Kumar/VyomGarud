"use client";

import { motion } from "framer-motion";
import { Eye, Navigation, Satellite, Shield, Cpu } from "lucide-react";

export default function Products() {
  const items = [
    {
      title: "Tactical Recon UAV",
      desc: "Long-range ISR drone with encrypted comms and EO/IR payloads for superior battlefield awareness.",
      icon: Satellite,
      features: ["72hr endurance", "Encrypted datalink", "All-weather operation"],
    },
    {
      title: "Autonomy Engine",
      desc: "AI-powered navigation system with advanced sensor fusion & obstacle avoidance capabilities.",
      icon: Cpu,
      features: ["Neural navigation", "Multi-sensor fusion", "Real-time decision making"],
    },
    {
      title: "Ground Control Suite",
      desc: "Comprehensive mission planning system with secure telemetry dashboard and analytics.",
      icon: Shield,
      features: ["Secure comms", "Mission analytics", "Multi-platform control"],
    },
  ];

  return (
    <section id="capabilities" className="py-20 relative bg-charcoal">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/3 rounded-full blur-3xl"></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,123,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,123,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-1 bg-orange-600 mx-auto mb-6 rounded-full"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-poppins">
            Capabilities
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-inter">
            Advanced unmanned systems powered by cutting-edge AI and secure communications
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {items.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                {/* Card Glow Effect */}
                <div className="absolute inset-0 bg-orange-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                
                {/* Main Card */}
                <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-700 overflow-hidden shadow-2xl group-hover:shadow-orange-500/10 group-hover:border-orange-500/50 transition-all duration-500 h-full">
                  
                  {/* Icon Header */}
                  <div className="p-8 bg-gray-900/90 border-b border-gray-700 group-hover:border-orange-500/30 transition-colors">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-16 h-16 bg-gray-800 border border-gray-600 rounded-2xl flex items-center justify-center backdrop-blur-sm group-hover:border-orange-500 group-hover:bg-orange-500/10 transition-colors"
                    >
                      <IconComponent className="w-8 h-8 text-gray-300 group-hover:text-orange-500 transition-colors" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors font-poppins">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-300 leading-relaxed mb-6 font-inter">
                      {item.desc}
                    </p>

                    {/* Features List */}
                    <div className="space-y-3 mb-8">
                      {item.features.map((feature, featureIdx) => (
                        <motion.div
                          key={featureIdx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + featureIdx * 0.1 }}
                          className="flex items-center gap-3 text-sm text-gray-400 font-inter"
                        >
                          <div className="w-2 h-2 bg-orange-500 rounded-full" />
                          {feature}
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.button
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative w-full py-4 px-6 bg-orange-500 text-black font-semibold rounded-xl overflow-hidden shadow-lg hover:shadow-orange-500/20 transition-all font-montserrat"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        View Details
                        <motion.span
                          initial={{ x: -5 }}
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <Eye className="w-4 h-4" />
                        </motion.span>
                      </span>
                      
                      {/* Button Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-gray-600 rounded-2xl bg-gray-900/60 backdrop-blur-sm hover:bg-orange-500/10 hover:border-orange-500 transition-all group font-montserrat"
          >
            <span className="flex items-center gap-3 text-lg font-semibold text-white">
              Explore All Capabilities
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Navigation className="w-5 h-5" />
              </motion.span>
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .bg-charcoal {
          background-color: #1a1a1a;
        }
      `}</style>
    </section>
  );
}