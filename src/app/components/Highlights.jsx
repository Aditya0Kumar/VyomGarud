"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Cpu, Shield, Satellite, Zap, Lock, Target, Radar, Cloud } from "lucide-react";

export default function Highlights() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  const points = [
    {
      icon: Shield,
      title: "Hardened Hardware",
      description: "MIL-STD-810H tested for extreme environmental conditions",
      features: ["Ballistic Protection", "EMI/EMC Shielded", "IP68 Rated"],
      gradient: "from-blue-500/20 to-cyan-500/20",
      delay: 0
    },
    {
      icon: Lock,
      title: "Secure Comms",
      description: "AES-256 & quantum-resistant encrypted telemetry systems",
      features: ["End-to-End Encryption", "Anti-Jamming", "Multi-Frequency"],
      gradient: "from-green-500/20 to-emerald-500/20",
      delay: 0.1
    },
    {
      icon: Cpu,
      title: "AI Autonomy",
      description: "Neural network-driven adaptive mission intelligence",
      features: ["Real-time Decision", "Sensor Fusion", "Predictive Analytics"],
      gradient: "from-purple-500/20 to-pink-500/20",
      delay: 0.2
    },
    {
      icon: Satellite,
      title: "Global Connectivity",
      description: "Satellite & cellular hybrid communication networks",
      features: ["Global Coverage", "Low Latency", "Redundant Links"],
      gradient: "from-orange-500/20 to-red-500/20",
      delay: 0.3
    },
    {
      icon: Radar,
      title: "Multi-Sensor Fusion",
      description: "EO/IR/RADAR/LIDAR integration for complete awareness",
      features: ["360° Coverage", "All-Weather", "Target Tracking"],
      gradient: "from-yellow-500/20 to-amber-500/20",
      delay: 0.4
    },
    {
      icon: Cloud,
      title: "Cloud Command",
      description: "Secure cloud infrastructure for fleet management",
      features: ["Real-time Analytics", "Mission Planning", "OTA Updates"],
      gradient: "from-indigo-500/20 to-violet-500/20",
      delay: 0.5
    }
  ];

  return (
    <div className="bg-black/90">
      <motion.section
        ref={ref}
        style={{ opacity, scale, y }}
        className="relative py-32 overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-orange-500/30 rounded-full"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.sin(i) * 50, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
              style={{
                left: `${(i * 5) % 100}%`,
                top: `${(i * 10) % 100}%`
              }}
            />
          ))}

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,123,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,123,0,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

          {/* Animated Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-400 mx-auto mb-6 rounded-full"
            />
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6 font-poppins"
            >
              Battle<span className="text-orange-500">Tested</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-inter"
            >
              Engineered for excellence in the most demanding operational environments
            </motion.p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {points.map((point, index) => {
              const IconComponent = point.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: point.delay,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -10,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="group relative"
                >
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${point.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                  
                  {/* Main Card */}
                  <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-700 p-8 shadow-2xl group-hover:shadow-3xl group-hover:border-orange-500/50 transition-all duration-500 h-full overflow-hidden">
                    
                    {/* Animated Border */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500 to-transparent opacity-0 group-hover:opacity-100"
                      initial={false}
                      transition={{ duration: 0.5 }}
                    />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon Container */}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-16 h-16 bg-gray-800 border border-gray-600 rounded-2xl flex items-center justify-center mb-6 group-hover:border-orange-200 group-hover:bg-orange-500/10 transition-colors"
                      >
                        <IconComponent className="w-8 h-8 text-gray-300 group-hover:text-orange-300 transition-colors" />
                      </motion.div>

                      {/* Title & Description */}
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-200 transition-colors font-poppins">
                        {point.title}
                      </h3>
                      
                      <p className="text-gray-300 leading-relaxed mb-6 font-inter">
                        {point.description}
                      </p>

                      {/* Features List */}
                      <div className="space-y-2">
                        {point.features.map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: point.delay + featureIndex * 0.1 + 0.3 }}
                            className="flex items-center gap-3 text-sm text-gray-400 group-hover:text-gray-300 transition-colors font-inter"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity,
                                delay: featureIndex * 0.5 
                              }}
                              className="w-2 h-2 bg-orange-500 rounded-full"
                            />
                            {feature}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Hover Accent Bar */}
                    <motion.div 
                      className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-orange-500 to-amber-400 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                      initial={false}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { value: "99.9%", label: "Mission Success", icon: Target },
              { value: "500km", label: "Operational Range", icon: Satellite },
              { value: "<3min", label: "Deployment Time", icon: Zap },
              { value: "24/7", label: "Operational Readiness", icon: Shield }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-gray-900/60 backdrop-blur-lg rounded-2xl border border-gray-700 text-center group hover:border-orange-500/50 transition-all"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500/20 transition-colors"
                  >
                    <IconComponent className="w-6 h-6 text-orange-500" />
                  </motion.div>
                  <div className="text-3xl font-bold text-orange-500 mb-2 font-montserrat">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm font-inter">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}