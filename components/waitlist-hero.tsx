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
          <Badge variant="secondary" className="mb-6 text-sm font-medium px-4 py-2">
            {"🎉 Waitlist Members Get 50% OFF Launch Pricing"}
          </Badge>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            Get Professional <span className="text-accent">Resume Feedback</span> from 7 AI Experts
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto leading-relaxed">
            {
              "Receive comprehensive resume review and critique in minutes. Our multi-agent AI system analyzes ATS compatibility, content quality, formatting, and industry optimization to help you land your dream job. Join the waitlist and save 50%!"
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 py-6 rounded-full" onClick={scrollToWaitlist}>
              Join Waitlist - Save 50% 🚀
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-transparent">
              Learn More
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-accent">7</div>
              <div className="text-sm text-muted-foreground">Expert AI Reviewers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">98%</div>
              <div className="text-sm text-muted-foreground">ATS Pass Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">5 min</div>
              <div className="text-sm text-muted-foreground">Instant Feedback</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">50+</div>
              <div className="text-sm text-muted-foreground">Industries Covered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
