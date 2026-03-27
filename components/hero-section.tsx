"use client"

import { motion } from "framer-motion"
import { Play, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A1F44]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(30deg,#D4AF37_12%,transparent_12.5%,transparent_87%,#D4AF37_87.5%,#D4AF37),linear-gradient(150deg,#D4AF37_12%,transparent_12.5%,transparent_87%,#D4AF37_87.5%,#D4AF37),linear-gradient(30deg,#D4AF37_12%,transparent_12.5%,transparent_87%,#D4AF37_87.5%,#D4AF37),linear-gradient(150deg,#D4AF37_12%,transparent_12.5%,transparent_87%,#D4AF37_87.5%,#D4AF37),linear-gradient(60deg,#D4AF3777_25%,transparent_25.5%,transparent_75%,#D4AF3777_75%,#D4AF3777),linear-gradient(60deg,#D4AF3777_25%,transparent_25.5%,transparent_75%,#D4AF3777_75%,#D4AF3777)] bg-[length:80px_140px] bg-[position:0_0,0_0,40px_70px,40px_70px,0_0,40px_70px]" />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F44]/50 via-[#0A1F44]/80 to-[#0A1F44]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Session Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-full px-5 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
          <span className="text-[#D4AF37] text-sm font-medium tracking-wider uppercase">
            Session 2026-27 Open
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 text-balance"
        >
          Nurturing Future Leaders
          <br />
          <span className="text-[#D4AF37]">& Global Citizens</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Where excellence meets innovation. Join a community dedicated to shaping 
          tomorrow&apos;s visionaries through world-class education and holistic development.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-[#D4AF37] hover:bg-[#c9a432] text-[#0A1F44] font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            Enroll Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-8 py-6 text-lg rounded-full transition-all duration-300 group bg-transparent"
          >
            <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            Watch Campus Tour
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
