import { WaitlistHero } from "@/components/waitlist-hero"
import { AgentShowcase } from "@/components/agent-showcase"
import { FeatureGrid } from "@/components/feature-grid"
import { WaitlistForm } from "@/components/waitlist-form"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background grid-pattern">
      <WaitlistHero />
      <AgentShowcase />
      <FeatureGrid />
      <WaitlistForm />
    </main>
  )
}
