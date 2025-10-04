"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function WaitlistHero() {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-24 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6 text-sm font-medium">
            {"🤖 Multi-Agent AI Technology"}
          </Badge>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            The complete platform to <span className="text-accent">revolutionize</span> your career documents.
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto leading-relaxed">
            {
              "Seven specialized AI agents collaborate to create industry-optimized, ATS-friendly resumes that get you hired. Join the waitlist for early access."
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 py-6 rounded-full" onClick={scrollToWaitlist}>
              Join Waitlist
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-transparent">
              Learn More
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-accent">7</div>
              <div className="text-sm text-muted-foreground">AI Agents</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">98%</div>
              <div className="text-sm text-muted-foreground">ATS Compatible</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">5x</div>
              <div className="text-sm text-muted-foreground">Faster Creation</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground">Market Analysis</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
