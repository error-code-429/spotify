import { Github, Linkedin, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="text-muted-foreground mb-4 flex items-center justify-center gap-2">
            Built with <Heart className="w-4 h-4 text-red-500" /> using Machine Learning and Spotify data
          </p>

          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">© 2024 Subha Panda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
