"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

export function WaitlistForm() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to join waitlist')
      }

      setIsSubmitted(true)
      toast({
        title: "Success!",
        description: "You've been added to the waitlist.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to join waitlist. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="waitlist-form" className="py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto p-12 text-center border-accent/20">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl font-bold mb-4">{"You're on the list!"}</h2>
            <p className="text-xl text-muted-foreground mb-6">
              {
                "Thank you for joining the MultiAgent Resume waitlist. You've secured 50% off for your first year! We'll notify you as soon as early access becomes available."
              }
            </p>
            <div className="flex flex-col gap-3 items-center">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                {"✅ 50% OFF for One Year - Locked In"}
              </Badge>
              <Badge variant="outline" className="text-sm">
                {"Expected launch: Q2 2025"}
              </Badge>
            </div>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="waitlist-form" className="py-24">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto p-12 border-border/50">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 text-sm font-medium px-4 py-2">
              {"💎 Limited Time Offer"}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Get Early Access + <span className="text-accent">50% OFF</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              {"Join our exclusive waitlist and lock in 50% off for your first year. Be among the first to receive comprehensive feedback from our 7 specialized AI agents."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 text-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 text-lg"
              />
            </div>

            <Button type="submit" size="lg" className="w-full h-12 text-lg rounded-full" disabled={isLoading}>
              {isLoading ? "Joining..." : "Join Waitlist"}
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-border/50">
            <div className="grid grid-cols-3 gap-4 text-center text-sm text-muted-foreground">
              <div>
                <div className="font-semibold text-foreground text-accent">50% OFF</div>
                <div>First year discount</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">Early Access</div>
                <div>Be the first to use it</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">Priority Support</div>
                <div>Direct line to our team</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
