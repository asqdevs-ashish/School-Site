import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TrustBar } from "@/components/trust-bar"
import { FacilitiesGrid } from "@/components/facilities-grid"
import { PrincipalCorner } from "@/components/principal-corner"
import { AdmissionForm } from "@/components/admission-form"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <TrustBar />
      <FacilitiesGrid />
      <PrincipalCorner />
      <AdmissionForm />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
