"use client"

import { motion } from "framer-motion"
import { Monitor, Cpu, Trophy } from "lucide-react"

const facilities = [
  {
    icon: Monitor,
    title: "Smart Classrooms",
    description:
      "State-of-the-art interactive displays and digital learning tools that transform traditional education into immersive experiences.",
    features: ["Interactive Boards", "Digital Library", "1:1 Device Program"],
  },
  {
    icon: Cpu,
    title: "Advanced Robotics Lab",
    description:
      "Cutting-edge robotics and AI laboratory where students design, build, and program the technologies of tomorrow.",
    features: ["AI Programming", "3D Printing", "STEM Competitions"],
  },
  {
    icon: Trophy,
    title: "Olympic Size Sports Hub",
    description:
      "World-class athletic facilities including an Olympic-size swimming pool, indoor courts, and professional coaching.",
    features: ["Swimming Pool", "Indoor Courts", "Professional Coaches"],
  },
]

export function FacilitiesGrid() {
  return (
    <section id="facilities" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">
            World-Class Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#0A1F44] mt-3 text-balance">
            Facilities That Inspire Excellence
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4 text-lg">
            Our campus is designed to provide an environment where students can thrive academically, 
            physically, and creatively.
          </p>
        </motion.div>

        {/* Facilities Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="relative bg-white/70 backdrop-blur-xl border border-white/50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                {/* Glassmorphism highlight */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Icon */}
                <div className="relative w-16 h-16 rounded-2xl bg-[#0A1F44] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <facility.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-serif font-bold text-[#0A1F44] mb-3">
                  {facility.title}
                </h3>
                <p className="relative text-muted-foreground mb-6 leading-relaxed">
                  {facility.description}
                </p>

                {/* Features */}
                <div className="relative flex flex-wrap gap-2">
                  {facility.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs bg-[#0A1F44]/5 text-[#0A1F44] px-3 py-1.5 rounded-full font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Gold accent line */}
                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
