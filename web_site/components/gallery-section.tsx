import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, ScanText as Scatter, TrendingUp } from "lucide-react"

export function GallerySection() {
  const visualizations = [
    {
      title: "PCA Visualization",
      description: "Principal Component Analysis showing track clustering in 2D space",
      icon: Scatter,
      image: "/pca-scatter-plot-music-data-visualization.jpg",
    },
    {
      title: "Feature Importance",
      description: "Analysis of which audio features contribute most to recommendations",
      icon: BarChart3,
      image: "/bar-chart-feature-importance-machine-learning.jpg",
    },
    {
      title: "Similarity Clusters",
      description: "Visualization of how songs group together based on audio characteristics",
      icon: TrendingUp,
      image: "/cluster-analysis-music-similarity-graph.jpg",
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Data <span className="text-primary">Visualizations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore the insights and patterns discovered through our machine learning analysis of music data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visualizations.map((viz, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="relative">
                <img src={viz.image || "/placeholder.svg"} alt={viz.title} className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <viz.icon className="w-6 h-6 text-primary" />
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-lg">{viz.title}</CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm text-pretty">{viz.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
