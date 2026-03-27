"use client"

import { motion } from "framer-motion"
import { Award, Users, Shield, Star } from "lucide-react"

const stats = [
  { icon: Award, value: "20+", label: "Years Excellence" },
  { icon: Users, value: "50+", label: "Expert Educators" },
  { icon: Shield, value: "100%", label: "Safety Track Record" },
  { icon: Star, value: "5000+", label: "Alumni Worldwide" },
]

export function TrustBar() {
  return (
    <section className="bg-white py-8 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center justify-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#0A1F44]/5 flex items-center justify-center flex-shrink-0">
                <stat.icon className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-[#0A1F44]">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
