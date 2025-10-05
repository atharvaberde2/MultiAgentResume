import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const benefits = [
  {
    icon: "🎯",
    badge: "ATS-Optimized",
    title: "Pass Applicant Tracking Systems",
    description: "98% of Fortune 500 companies use ATS to screen resumes. Our AI ensures your resume passes these automated systems by checking format compatibility, keyword optimization, and proper structure.",
    pain: "No more resume black holes"
  },
  {
    icon: "⚡",
    badge: "Instant Results",
    title: "Get Feedback in Minutes, Not Days",
    description: "Skip the 48-hour wait for traditional resume review services. Our 7 AI agents analyze your resume simultaneously, providing comprehensive feedback and actionable improvements in just 5 minutes.",
    pain: "Save time in your job search"
  },
  {
    icon: "💼",
    badge: "Industry-Specific",
    title: "Tailored to Your Industry",
    description: "Generic resume advice doesn't work. Our AI understands the unique requirements of 50+ industries, from tech to healthcare to finance, providing relevant recommendations that match your field.",
    pain: "Stand out in your industry"
  },
  {
    icon: "📈",
    badge: "Data-Driven",
    title: "Based on Real Success Patterns",
    description: "Our feedback is backed by analysis of thousands of successful resumes. Know exactly what works for your target role, industry, and career level with insights from actual hiring data.",
    pain: "Increase interview callbacks"
  },
  {
    icon: "✍️",
    badge: "Writing Improvement",
    title: "Transform Weak Bullet Points",
    description: "Turn generic job descriptions into powerful, results-oriented statements. Our Writing Coach identifies weak language and suggests impactful alternatives that grab recruiters' attention.",
    pain: "Make your achievements shine"
  },
  {
    icon: "🔍",
    badge: "Comprehensive Review",
    title: "Catch Every Detail",
    description: "From typos to formatting inconsistencies, our Quality Inspector performs 50+ checks across your entire resume. Get the same thorough review that professional services charge hundreds for.",
    pain: "Submit error-free applications"
  }
]

export function BenefitsSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            Why Job Seekers Choose MultiAgent Resume
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            Stop Wondering Why Your Resume Isn't Working. <span className="text-muted-foreground">Get Expert Answers.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Professional resume feedback shouldn't cost hundreds of dollars or take days. Get instant, multi-agent AI-powered resume critique that helps you land more interviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card key={index} className="p-6 border-border/50 hover:border-accent/30 transition-all hover:shadow-lg group">
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <Badge variant="outline" className="mb-3 text-xs">
                {benefit.badge}
              </Badge>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">
                {benefit.description}
              </p>
              <div className="text-sm text-accent font-medium">
                → {benefit.pain}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 p-8 rounded-2xl bg-card/50 border border-accent/20">
            <div className="text-left">
              <div className="text-sm text-muted-foreground mb-1">Traditional Resume Review</div>
              <div className="text-2xl font-bold">2-3 days wait</div>
              <div className="text-sm text-muted-foreground">Expensive pricing</div>
            </div>
            <div className="text-3xl text-muted-foreground">→</div>
            <div className="text-left">
              <div className="text-sm text-muted-foreground mb-1">MultiAgent Resume</div>
              <div className="text-2xl font-bold text-accent">50% OFF for Waitlist</div>
              <div className="text-sm text-muted-foreground">5 min results + Affordable pricing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
