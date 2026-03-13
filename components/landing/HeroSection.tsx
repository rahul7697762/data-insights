'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-black text-white px-4">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 text-center max-w-5xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm text-gray-300 mb-8 shadow-2xl">
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
          Government Data, Now Intelligent.
        </div>
        
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight bg-gradient-to-br from-white via-gray-300 to-gray-600 bg-clip-text text-transparent mb-8">
          Intelligence for <br className="hidden sm:block" /> Bharat's Future.
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          The ultimate multi-tenant analytics platform. Analyze <span className="text-white font-medium">100,000+ public records</span> in real-time instantly with Gemini AI.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-xl font-semibold hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] text-center">
            Go to Dashboard
          </Link>
          <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors text-center">
            View Features
          </a>
        </div>
      </motion.div>
    </section>
  );
}
