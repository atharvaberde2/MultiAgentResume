import { Card } from "@/components/ui/card"

const features = [
  {
    title: "Real-Time Market Intelligence",
    description: "Continuous monitoring of job market data and emerging trends",
    metric: "1000+",
    metricLabel: "Job postings analyzed daily",
  },
  {
    title: "Industry-Specific Optimization",
    description: "Tailored approaches for different sectors and career levels",
    metric: "50+",
    metricLabel: "Industries supported",
  },
  {
    title: "Performance Tracking",
    description: "Analytics dashboard with response rates and success metrics",
    metric: "95%",
    metricLabel: "User satisfaction rate",
  },
  {
    title: "Seamless Integrations",
    description: "Connect with LinkedIn, job boards, and HR systems",
    metric: "20+",
    metricLabel: "Platform integrations",
  },
]

export function FeatureGrid() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            Why Choose Our Resume Feedback Tool? <span className="text-muted-foreground">Professional features that drive results.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Get more than just basic resume tips. Our AI provides professional-grade resume critique with actionable insights to improve your job search success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 border-border/50">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-pretty">{feature.description}</p>
                </div>
                <div className="text-right ml-6">
                  <div className="text-3xl font-bold text-accent">{feature.metric}</div>
                  <div className="text-sm text-muted-foreground">{feature.metricLabel}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
