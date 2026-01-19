"use client"

import { useState } from "react"
import { WeatherSearch } from "@/components/weather-search"
import { WeatherCard } from "@/components/weather-card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Github, Linkedin } from "lucide-react"

interface WeatherData {
  city: string
  country: string
  temperature: number
  humidity: number
  condition: string
  description: string
  icon: string
  aqi: number | null
  aqiLabel: string
}

export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (city: string) => {
    setIsLoading(true)
    setError(null)
    setWeatherData(null)

    try {
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(city)}`
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch weather data")
      }

      setWeatherData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="px-6 py-6 md:px-12">
          <nav className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <span className="font-semibold text-foreground">WeatherApp</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                About
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Contact
              </a>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-6 py-12 md:py-20">
          <div className="max-w-3xl mx-auto w-full space-y-12">
            {/* Title */}
            <div className="text-center space-y-4 animate-slide-up">
              <p className="text-sm uppercase tracking-widest text-primary font-medium">
                Real-time Weather Data
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                <span className="gradient-text">Discover</span> the weather
                <br />
                <span className="text-foreground">anywhere in the world</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
                Get instant access to temperature, humidity, air quality, and detailed weather conditions for any city.
              </p>
            </div>

            {/* Search Section */}
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <WeatherSearch onSearch={handleSearch} isLoading={isLoading} />
            </div>

            {/* Error Alert */}
            {error && (
              <Alert variant="destructive" className="max-w-md mx-auto glass border-destructive/30 animate-slide-up">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Weather Results */}
            {weatherData && (
              <div className="animate-slide-up">
                <WeatherCard data={weatherData} />
              </div>
            )}

            {/* Initial State */}
            {!weatherData && !error && !isLoading && (
              <div className="text-center text-muted-foreground py-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/50 flex items-center justify-center animate-float">
                  <svg className="w-10 h-10 text-muted-foreground/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </div>
                <p className="text-sm">Enter a city name above to get started</p>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 md:px-12 border-t border-border/50">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Built with Next.js and OpenWeatherMap API
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
