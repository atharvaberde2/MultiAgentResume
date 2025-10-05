import { WaitlistHero } from "@/components/waitlist-hero"
import { BenefitsSection } from "@/components/benefits-section"
import { AgentShowcase } from "@/components/agent-showcase"
import { FeatureGrid } from "@/components/feature-grid"
import { FAQSection } from "@/components/faq-section"
import { WaitlistForm } from "@/components/waitlist-form"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background grid-pattern">
      <WaitlistHero />
      <BenefitsSection />
      <AgentShowcase />
      <FeatureGrid />
      <FAQSection />
      <WaitlistForm />
    </main>
  )
}
