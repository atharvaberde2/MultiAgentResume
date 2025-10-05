import { Card } from "@/components/ui/card"

const agents = [
  {
    name: "Content Reviewer",
    description: "Reviews your career achievements and provides feedback on personal branding and content quality",
    icon: "📝",
  },
  {
    name: "Industry Analyzer",
    description: "Analyzes your resume against current job market trends and provides industry-specific recommendations",
    icon: "📊",
  },
  {
    name: "ATS Compatibility Checker",
    description: "Tests your resume against applicant tracking systems and suggests formatting improvements",
    icon: "🎯",
  },
  {
    name: "Design Critic",
    description: "Evaluates visual appeal and provides feedback on layout, typography, and industry standards",
    icon: "🎨",
  },
  {
    name: "Writing Coach",
    description: "Reviews bullet points and descriptions, suggesting more impactful, results-driven language",
    icon: "✍️",
  },
  {
    name: "Quality Inspector",
    description: "Performs comprehensive checks for grammar, consistency, and completeness across your resume",
    icon: "✅",
  },
  {
    name: "Success Predictor",
    description: "Analyzes resume effectiveness and provides data-driven suggestions for improvement",
    icon: "📈",
  },
]

export function AgentShowcase() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            How Our AI Resume Review Works. <span className="text-muted-foreground">Seven expert agents analyze your resume.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {
              "Unlike basic resume checkers, ResumeSparkle provides comprehensive resume feedback through 7 specialized AI agents. Each expert reviews different aspects of your resume to ensure you get professional-grade critique and actionable improvement suggestions."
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
