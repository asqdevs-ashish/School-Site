import { Metadata } from "next"
import { InteriorHeader } from "@/components/interior-header"
import { TestimonialsHero } from "@/components/testimonials/testimonials-hero"
import { TestimonialsGrid } from "@/components/testimonials/testimonials-grid"
import { VideoTestimonials } from "@/components/testimonials/video-testimonials"
import { FeedbackCTA } from "@/components/testimonials/feedback-cta"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Parent Testimonials | Angels Palace International School",
  description: "Hear from the parents of our Angels community. Real stories of trust, growth, and excellence from families who chose Angels Palace International School.",
}

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-background">
      <InteriorHeader />
      <TestimonialsHero />
      <TestimonialsGrid />
      <VideoTestimonials />
      <FeedbackCTA />
      <Footer />
    </main>
  )
}
