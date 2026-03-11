import { Card, CardContent } from "@/components/ui/card"
import { Music, Search, Headphones } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Music,
      title: "Analyzes Track Attributes",
      description:
        "Examines danceability, energy, loudness, tempo, and other audio features to understand musical characteristics.",
    },
    {
      icon: Search,
      title: "Finds Similar Songs",
      description:
        "Uses advanced similarity algorithms to discover tracks that match your musical preferences and taste.",
    },
    {
      icon: Headphones,
      title: "Personalized Recommendations",
      description: "Delivers tailored music suggestions based on the audio features of songs you already love.",
    },
  ]

  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Model <span className="text-primary">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover how our AI-powered system analyzes and recommends music based on sophisticated audio feature
            analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6 pulse-glow">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
