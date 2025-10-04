import { Card } from "@/components/ui/card"

const agents = [
  {
    name: "Content Strategist",
    description: "Analyzes career trajectory and develops personal brand positioning",
    icon: "📝",
  },
  {
    name: "Industry Intelligence",
    description: "Real-time job market analysis and trend identification",
    icon: "📊",
  },
  {
    name: "ATS Optimization",
    description: "Ensures compatibility across all major tracking systems",
    icon: "🎯",
  },
  {
    name: "Design & Formatting",
    description: "Creates visually appealing, industry-appropriate layouts",
    icon: "🎨",
  },
  {
    name: "Writing Enhancement",
    description: "Transforms descriptions into powerful, results-oriented statements",
    icon: "✍️",
  },
  {
    name: "Quality Assurance",
    description: "Comprehensive validation and consistency checking",
    icon: "✅",
  },
  {
    name: "Performance Analytics",
    description: "Tracks effectiveness and provides optimization insights",
    icon: "📈",
  },
]

export function AgentShowcase() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            Meet your AI career team. <span className="text-muted-foreground">Seven specialists working together.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {
              "Unlike traditional resume builders, ResumeAI deploys a collaborative multi-agent system where each AI specialist contributes their expertise to perfect your career documents."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <Card key={index} className="p-6 border-border/50 hover:border-accent/50 transition-colors">
              <div className="text-3xl mb-4">{agent.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{agent.name}</h3>
              <p className="text-muted-foreground text-pretty">{agent.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
