import { Card, CardContent } from "@/components/ui/card"
import { Music, Database, Brain, Zap } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            About the <span className="text-primary">Project</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            This recommendation system analyzes audio features like danceability, energy, loudness, and tempo to find
            songs that match your musical taste. Built using a comprehensive dataset of 2000s Spotify tracks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Music className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Audio Feature Analysis</h3>
                <p className="text-muted-foreground">
                  Analyzes 13+ audio features including danceability, energy, valence, and acousticness to understand
                  musical characteristics.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Rich Dataset</h3>
                <p className="text-muted-foreground">
                  Trained on thousands of tracks from the 2000s era, capturing diverse musical styles and genres.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Machine Learning</h3>
                <p className="text-muted-foreground">
                  Uses cosine similarity and advanced ML algorithms to find the most similar tracks based on audio
                  features.
                </p>
              </div>
            </div>
          </div>

          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardContent className="p-8">
              <div className="text-center">
                <Zap className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">How It Works</h3>
                <p className="text-muted-foreground mb-6">
                  The model processes audio features through a similarity algorithm to recommend songs that match your
                  preferences.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">13+</div>
                    <div className="text-muted-foreground">Audio Features</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2000s</div>
                    <div className="text-muted-foreground">Era Dataset</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">ML</div>
                    <div className="text-muted-foreground">Algorithm</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">∞</div>
                    <div className="text-muted-foreground">Recommendations</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
