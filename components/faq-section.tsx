"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is AI resume feedback?",
    answer: "AI resume feedback is an automated review process where artificial intelligence analyzes your resume for content quality, formatting, ATS compatibility, keyword optimization, and industry standards. Our platform uses 7 specialized AI agents that each review different aspects of your resume to provide comprehensive, professional-grade feedback in minutes."
  },
  {
    question: "How does the AI resume review process work?",
    answer: "Our AI resume review process uses 7 specialized agents that work together: a Content Reviewer analyzes your achievements, an Industry Analyzer checks market relevance, an ATS Checker tests compatibility, a Design Critic evaluates layout, a Writing Coach improves language, a Quality Inspector checks for errors, and a Success Predictor forecasts effectiveness. Each agent provides specific, actionable feedback."
  },
  {
    question: "Is AI resume feedback better than human review?",
    answer: "AI resume feedback offers unique advantages including instant analysis, consistency, ATS compatibility testing, and industry-specific insights based on thousands of successful resumes. While human review provides nuanced understanding, our AI combines speed, comprehensive analysis, and data-driven insights. For best results, many job seekers use both AI feedback and human expertise."
  },
  {
    question: "What does ATS compatibility mean for my resume?",
    answer: "ATS (Applicant Tracking System) compatibility means your resume can be properly read and parsed by the automated systems that 98% of Fortune 500 companies use to screen candidates. Our AI tests your resume against major ATS platforms and provides specific feedback on formatting, keyword usage, and structure to ensure your resume passes these initial screenings."
  },
  {
    question: "How long does it take to get resume feedback?",
    answer: "Our AI provides comprehensive resume feedback in approximately 5 minutes. Unlike traditional resume review services that can take 24-48 hours or more, our 7 AI agents analyze your resume simultaneously, delivering instant professional critique with specific improvement recommendations."
  },
  {
    question: "What industries does the resume feedback cover?",
    answer: "Our AI resume feedback tool covers 50+ industries including technology, healthcare, finance, marketing, education, engineering, sales, human resources, and more. Each industry has specific resume conventions and keywords, which our Industry Analyzer agent understands and incorporates into your personalized feedback."
  },
  {
    question: "Can AI help me improve my resume for specific jobs?",
    answer: "Yes! Our AI resume feedback includes industry-specific optimization and keyword analysis. The platform analyzes current job market trends and provides recommendations tailored to your target role and industry, helping you optimize your resume for specific positions and increasing your chances of getting interviews."
  },
  {
    question: "How much does AI resume feedback cost?",
    answer: "We're currently in the waitlist phase for early access. Join our waitlist to lock in 50% off our launch pricing for your first year - this exclusive discount is only available to waitlist members. Our goal is to make professional-grade resume feedback accessible to everyone, with pricing significantly lower than traditional resume review services."
  },
]

export function FAQSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
                Resume Feedback FAQ. <span className="text-muted-foreground">Your questions answered.</span>
              </h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Everything you need to know about AI-powered resume review and how it can help your job search.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border border-border/50 rounded-lg px-6 bg-card/50"
                >
                  <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}
