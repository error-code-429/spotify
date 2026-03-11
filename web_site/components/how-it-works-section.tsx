import { Card, CardContent } from "@/components/ui/card"
import { Database, Settings, Brain, Sparkles } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      icon: Database,
      title: "Collect Dataset",
      description: "Gather comprehensive Spotify track data from the 2000s era with rich audio features.",
      step: "01",
    },
    {
      icon: Settings,
      title: "Preprocess & Normalize",
      description: "Clean and normalize audio features like danceability, energy, and tempo for analysis.",
      step: "02",
    },
    {
      icon: Brain,
      title: "Train Model",
      description: "Apply cosine similarity and machine learning algorithms to understand track relationships.",
      step: "03",
    },
    {
      icon: Sparkles,
      title: "Generate Recommendations",
      description: "Produce personalized song suggestions based on similarity scores and user preferences.",
      step: "04",
    },
  ]

  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Follow the journey from raw data to personalized music recommendations through our ML pipeline.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105 relative"
            >
              <CardContent className="p-8 text-center">
                <div className="absolute -top-4 left-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>

                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6 pulse-glow">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground text-pretty">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Connection lines for desktop */}
        <div className="hidden lg:block relative -mt-16">
          <div className="absolute top-8 left-1/4 w-1/4 h-0.5 bg-primary/30"></div>
          <div className="absolute top-8 left-2/4 w-1/4 h-0.5 bg-primary/30"></div>
          <div className="absolute top-8 left-3/4 w-1/4 h-0.5 bg-primary/30"></div>
        </div>
      </div>
    </section>
  )
}
