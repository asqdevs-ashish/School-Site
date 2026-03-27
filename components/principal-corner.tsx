"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import Image from "next/image"

export function PrincipalCorner() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
              {/* Background decoration */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#D4AF37] rounded-2xl" />
              
              {/* Image container */}
              <div className="relative w-full h-full bg-gradient-to-br from-[#0A1F44] to-[#1a3a6e] rounded-2xl overflow-hidden">
                <Image
                  src="/images/principal.jpg"
                  alt="Principal of Angels Palace International School"
                  fill
                  className="object-cover"
                />
                {/* Overlay for placeholder look */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/60 to-transparent" />
                
                {/* Name badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4">
                  <p className="font-serif font-bold text-[#0A1F44]">Dr. Sarah Mitchell</p>
                  <p className="text-sm text-muted-foreground">Principal & Director</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">
              Principal&apos;s Corner
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0A1F44] mt-3 mb-6">
              A Message from Our Principal
            </h2>

            <div className="relative">
              <Quote className="absolute -top-2 -left-4 w-12 h-12 text-[#D4AF37]/20" />
              <blockquote className="text-lg text-muted-foreground leading-relaxed pl-6 italic">
                At Angels Palace International School, we believe every child carries within them 
                the potential to change the world. Our mission is to nurture this potential through 
                a blend of academic excellence, character development, and global awareness.
                <br /><br />
                We don&apos;t just prepare students for examinations; we prepare them for life. 
                Our holistic approach ensures that each student develops the critical thinking skills, 
                emotional intelligence, and cultural sensitivity needed to thrive in an interconnected world.
              </blockquote>
            </div>

            {/* Signature */}
            <div className="mt-8">
              <p className="font-serif text-2xl text-[#0A1F44] italic">Dr. Sarah Mitchell</p>
              <p className="text-sm text-muted-foreground mt-1">
                Ph.D. in Educational Leadership | 25+ Years in Education
              </p>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-serif font-bold text-[#D4AF37]">15+</p>
                <p className="text-sm text-muted-foreground">International Awards</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-[#D4AF37]">98%</p>
                <p className="text-sm text-muted-foreground">University Placement Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
