"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Quote } from "lucide-react"

const categories = [
  { id: "all", label: "All" },
  { id: "preschool", label: "Preschool" },
  { id: "primary", label: "Primary" },
  { id: "middle", label: "Middle School" },
  { id: "alumni", label: "Alumni Parents" },
]

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    designation: "Mother of Aarav, Grade 3",
    category: "primary",
    rating: 5,
    quote: "A Square Devs has transformed our son's approach to learning. The teachers don't just teach - they inspire. Aarav now comes home excited to share what he learned, and his curiosity has grown exponentially.",
    image: "/images/parents/parent-1.jpg",
  },
  {
    id: 2,
    name: "Rajesh Patel",
    designation: "Father of Ananya, Grade 7",
    category: "middle",
    rating: 5,
    quote: "The balance between academics and extracurriculars is remarkable. Our daughter has flourished in robotics while maintaining excellent grades. The school truly nurtures the whole child.",
    image: "/images/parents/parent-2.jpg",
  },
  {
    id: 3,
    name: "Meera Krishnan",
    designation: "Mother of Advika, Pre-K",
    category: "preschool",
    rating: 5,
    quote: "As first-time parents, we were anxious about preschool. The warmth and care at A Square Devs exceeded our expectations. Advika loves her teachers and has made wonderful friends.",
    image: "/images/parents/parent-3.jpg",
  },
  {
    id: 4,
    name: "Amit Singh",
    designation: "Father of Rohan, Alumni 2022",
    category: "alumni",
    rating: 5,
    quote: "Rohan graduated from A Square Devs and is now thriving at university. The strong foundation in critical thinking and communication has been invaluable. We're forever grateful.",
    image: "/images/parents/parent-4.jpg",
  },
  {
    id: 5,
    name: "Sarah Thompson",
    designation: "Mother of James, Grade 5",
    category: "primary",
    rating: 5,
    quote: "Moving from abroad, we were worried about our son's transition. The international curriculum and inclusive environment made James feel at home within weeks. Outstanding support system!",
    image: "/images/parents/parent-5.jpg",
  },
  {
    id: 6,
    name: "Dr. Vikram Mehta",
    designation: "Father of twins, Nursery",
    category: "preschool",
    rating: 5,
    quote: "The attention to safety and hygiene protocols gives us complete peace of mind. The play-based learning approach has helped our twins develop social skills beautifully.",
    image: "/images/parents/parent-6.jpg",
  },
  {
    id: 7,
    name: "Lakshmi Venkatesh",
    designation: "Mother of Shruti, Grade 8",
    category: "middle",
    rating: 5,
    quote: "The career counseling and exposure to diverse opportunities have helped Shruti discover her passion for environmental science. The school goes beyond textbooks.",
    image: "/images/parents/parent-7.jpg",
  },
  {
    id: 8,
    name: "Michael Chen",
    designation: "Father of Emily, Alumni 2020",
    category: "alumni",
    rating: 5,
    quote: "Emily's time at A Square Devs shaped her into a confident, compassionate young woman. She credits her teachers for inspiring her to pursue medicine. Best decision we ever made.",
    image: "/images/parents/parent-8.jpg",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-300"}`}
        />
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
    >
      <div className="p-6 md:p-8">
        {/* Quote Icon */}
        <div className="mb-4">
          <Quote className="w-8 h-8 text-[#D4AF37]/30" />
        </div>

        {/* Quote Text */}
        <p className="text-[#0A1F44]/80 leading-relaxed mb-6 text-pretty">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {/* Rating */}
        <div className="mb-6">
          <StarRating rating={testimonial.rating} />
        </div>

        {/* Author */}
        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
          <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#D4AF37]/20">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="font-semibold text-[#0A1F44]">{testimonial.name}</h4>
            <p className="text-sm text-[#0A1F44]/60">{testimonial.designation}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TestimonialsGrid() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredTestimonials = activeCategory === "all"
    ? testimonials
    : testimonials.filter((t) => t.category === activeCategory)

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-[#0A1F44] text-white shadow-lg"
                  : "bg-gray-100 text-[#0A1F44]/70 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredTestimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredTestimonials.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-[#0A1F44]/60">No testimonials found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}

