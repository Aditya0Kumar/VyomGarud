"use client";
import { motion } from "framer-motion";
import { Satellite, Cpu, Shield, Zap, Target, Globe } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Satellite,
      title: "Limitless Range",
      description: "Cellular and LoRa-based hybrid communication for seamless operations"
    },
    {
      icon: Cpu,
      title: "AI-Driven Intelligence",
      description: "Advanced telemetry and autonomous mission capabilities"
    },
    {
      icon: Shield,
      title: "Military Grade",
      description: "Built with precision for the most demanding environments"
    },
    {
      icon: Zap,
      title: "Multi-Drone Coordination",
      description: "Seamless command and control of drone fleets"
    },
    {
      icon: Target,
      title: "Mission Endurance",
      description: "Unmatched operational persistence and reliability"
    },
    {
      icon: Globe,
      title: "Secure Infrastructure",
      description: "Protected cloud systems and encrypted communications"
    }
  ];

  return (
    <section id="about" className="py-20 relative bg-black/90">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-500/3 rounded-full blur-3xl"></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,123,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,123,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-1 bg-orange-500 mx-auto mb-6 rounded-full"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-poppins">
            About <span className="text-orange-500">VyomGarud</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-inter">
            Pioneering the future of autonomous aerial systems with cutting-edge technology 
            and military-grade precision
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="p-8 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-gray-700 shadow-2xl">
              <p className="text-gray-300 leading-relaxed text-lg font-inter">
                We specialize in <span className="text-orange-500 font-semibold font-montserrat">limitless-range UAVs</span> powered by 
                cellular and LoRa-based hybrid communication, enabling seamless command, control, 
                and multi-drone coordination even in the most challenging environments.
              </p>

              <p className="mt-6 text-gray-300 leading-relaxed text-lg font-inter">
                Built with <span className="text-orange-500 font-semibold font-montserrat">military-grade precision</span>, VyomGarud systems combine 
                cutting-edge avionics, AI-driven telemetry, and secure cloud 
                infrastructure to deliver unmatched situational awareness and 
                mission endurance.
              </p>

              <p className="mt-6 text-gray-300 leading-relaxed text-lg font-inter">
                At VyomGarud, we believe the future of aerial operations lies in 
                <span className="text-orange-500 font-semibold font-montserrat"> autonomy, resilience, and connectivity</span> — and we are engineering 
                that future today.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-4 text-center"
            >
              {[
                { value: "500+", label: "km Range" },
                { value: "99.9%", label: "Reliability" },
                { value: "24/7", label: "Operations" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 bg-gray-900/60 rounded-xl border border-gray-700"
                >
                  <div className="text-2xl font-bold text-orange-500 font-montserrat">{stat.value}</div>
                  <div className="text-sm text-gray-400 mt-1 font-inter">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="p-6 rounded-xl bg-gray-900/80 backdrop-blur-lg border border-gray-700 group hover:border-orange-500/50 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 bg-gray-800 border border-gray-600 rounded-xl flex items-center justify-center mb-4 group-hover:border-orange-500 group-hover:bg-orange-500/10 transition-colors"
                  >
                    <IconComponent className="w-6 h-6 text-gray-300 group-hover:text-orange-500 transition-colors" />
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-500 transition-colors font-poppins">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-inter">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="p-8 rounded-2xl bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-xl border border-gray-700">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Target className="w-6 h-6 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-4 font-poppins">
              Our Mission
            </h3>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed font-inter">
              To revolutionize aerial operations through autonomous systems that provide 
              persistent intelligence, surveillance, and reconnaissance capabilities 
              for defense, security, and commercial applications worldwide.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}