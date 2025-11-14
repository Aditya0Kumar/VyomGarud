"use client";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen overflow-x-hidden relative bg-gradient-to-b from-black to-[#0f1724] dark:from-white dark:to-gray-200 text-white dark:text-black">
      
      {/* Animated Background Grid */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#ffffff 1px, transparent 1px),
            linear-gradient(90deg, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          backgroundPosition: "center center"
        }}
      />

      {/* Subtle Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Orbs */}
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-orange-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Scan Line Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scan h-32"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10">
        {/* Inner Wrapper with proper padding */}
        {/* <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12"> */}
        <div className="">
          {children}
        </div>
      </div>

      {/* Custom CSS for scan animation */}
      <style jsx>{`
        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100vh);
          }
        }
        .animate-scan {
          animation: scan 8s linear infinite;
        }
      `}</style>
    </div>
  );
}