"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Music } from "lucide-react"

export function DemoSection() {
  const [selectedSong, setSelectedSong] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [showRecommendations, setShowRecommendations] = useState(false)

  const sampleSongs = [
    "Hey Ya! - OutKast",
    "Crazy - Gnarls Barkley",
    "Hips Don't Lie - Shakira",
    "Umbrella - Rihanna",
    "Since U Been Gone - Kelly Clarkson",
  ]

  const mockRecommendations = [
    { title: "Mr. Brightside", artist: "The Killers", similarity: "94%" },
    { title: "I Gotta Feeling", artist: "Black Eyed Peas", similarity: "91%" },
    { title: "Tik Tok", artist: "Kesha", similarity: "89%" },
    { title: "Bad Romance", artist: "Lady Gaga", similarity: "87%" },
    { title: "Dynamite", artist: "Taio Cruz", similarity: "85%" },
  ]

  const handleGetRecommendations = () => {
    setShowRecommendations(true)
  }

  return (
    <section id="demo" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Try the <span className="text-primary">Demo</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Experience the recommendation system in action. Enter a song or select from our samples to see similar
            tracks.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Music className="w-5 h-5 text-primary" />
                <span>Select a Song</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Search for a song</label>
                <Input
                  placeholder="Enter song name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="text-center text-muted-foreground">or</div>

              <div>
                <label className="text-sm font-medium mb-2 block">Pick from samples</label>
                <Select value={selectedSong} onValueChange={setSelectedSong}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose a sample song" />
                  </SelectTrigger>
                  <SelectContent>
                    {sampleSongs.map((song, index) => (
                      <SelectItem key={index} value={song}>
                        {song}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGetRecommendations}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={!selectedSong && !searchQuery}
              >
                Get Recommendations
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle>Recommended Songs</CardTitle>
            </CardHeader>
            <CardContent>
              {showRecommendations ? (
                <div className="space-y-4">
                  {mockRecommendations.map((song, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg bg-background/50 hover:bg-background/70 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                          <img
                            src={`/abstract-album-cover.png?height=48&width=48&query=album+cover+${song.artist}`}
                            alt={`${song.title} album cover`}
                            className="w-full h-full rounded-lg object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-medium">{song.title}</div>
                          <div className="text-sm text-muted-foreground">{song.artist}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-primary font-medium">{song.similarity}</span>
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select a song to see recommendations</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
