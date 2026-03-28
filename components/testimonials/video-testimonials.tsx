"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Play, X } from "lucide-react"

const videoTestimonials = [
  {
    id: 1,
    name: "The Kumar Family",
    designation: "Parents of Arjun & Maya",
    thumbnail: "/images/video-thumbs/video-1.jpg",
    duration: "3:24",
    videoUrl: "#",
  },
  {
    id: 2,
    name: "Dr. Neha Gupta",
    designation: "Mother of Ishaan, Grade 6",
    thumbnail: "/images/video-thumbs/video-2.jpg",
    duration: "2:45",
    videoUrl: "#",
  },
  {
    id: 3,
    name: "The Williams Family",
    designation: "Alumni Parents, Class of 2021",
    thumbnail: "/images/video-thumbs/video-3.jpg",
    duration: "4:12",
    videoUrl: "#",
  },
]

function VideoCard({ video, onPlay }: { video: typeof videoTestimonials[0]; onPlay: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group cursor-pointer"
      onClick={onPlay}
    >
      {/* Video Thumbnail */}
      <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-[#0A1F44]">
        <Image
          src={video.thumbnail}
          alt={`Video testimonial from ${video.name}`}
          fill
          className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/60 to-transparent" />
        
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-2xl group-hover:shadow-[#D4AF37]/30"
          >
            <Play className="w-7 h-7 md:w-8 md:h-8 text-[#0A1F44] ml-1" fill="#0A1F44" />
          </motion.div>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-4 right-4 px-2.5 py-1 bg-black/60 rounded-md text-white text-xs font-medium">
          {video.duration}
        </div>
      </div>

      {/* Video Info */}
      <div className="text-center">
        <h4 className="font-semibold text-[#0A1F44] group-hover:text-[#D4AF37] transition-colors">
          {video.name}
        </h4>
        <p className="text-sm text-[#0A1F44]/60">{video.designation}</p>
      </div>
    </motion.div>
  )
}

export function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null)

  return (
    <section className="py-16 md:py-24 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37]/10 rounded-full text-[#D4AF37] text-sm font-medium tracking-wide mb-4">
            Featured Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0A1F44] mb-4">
            Video Testimonials
          </h2>
          <p className="text-[#0A1F44]/70 max-w-xl mx-auto">
            Watch our parent community share their experiences and stories about life at A Square Devs.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videoTestimonials.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={() => setActiveVideo(video.videoUrl)}
            />
          ))}
        </div>
      </div>

      {/* Video Modal (Placeholder) */}
      {activeVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <button
            onClick={() => setActiveVideo(null)}
            className="absolute top-6 right-6 text-white hover:text-[#D4AF37] transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl w-full aspect-video bg-[#0A1F44] rounded-2xl flex items-center justify-center">
            <p className="text-white/60">Video player placeholder</p>
          </div>
        </motion.div>
      )}
    </section>
  )
}
