"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown, Play } from "lucide-react"

export function HeroSection() {
  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background waves */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <div className="flex space-x-2">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary wave-animation"
              style={{
                height: `${Math.random() * 100 + 20}px`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="float-animation">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-8 pulse-glow">
            <Play className="w-10 h-10 text-primary" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          Spotify Recommendation
          <span className="text-primary block">Model</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
          AI-powered music recommendation system built with Machine Learning
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={scrollToDemo}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            Try Demo
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg transition-all duration-300 bg-transparent"
          >
            View Code
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
