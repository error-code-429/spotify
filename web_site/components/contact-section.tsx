import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, User } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            About <span className="text-primary">Me</span>
          </h2>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center md:text-left">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto md:mx-0 mb-6 pulse-glow">
                  <User className="w-12 h-12 text-primary" />
                </div>

                <h3 className="text-2xl font-bold mb-2">Subha Panda</h3>
                <p className="text-primary font-medium mb-4">Data Science Student & ML Enthusiast</p>

                <p className="text-muted-foreground mb-6 text-pretty">
                  Passionate about machine learning and data science, with a focus on building intelligent systems that
                  solve real-world problems. This Spotify recommendation model showcases my skills in audio feature
                  analysis and similarity algorithms.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Skills & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Python", "Machine Learning", "Pandas", "Scikit-learn", "Data Analysis", "Audio Processing"].map(
                      (skill) => (
                        <span key={skill} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                          {skill}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Project Highlights</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Analyzed 13+ audio features from Spotify dataset</li>
                    <li>• Implemented cosine similarity algorithm</li>
                    <li>• Built interactive recommendation system</li>
                    <li>• Created data visualizations and insights</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
