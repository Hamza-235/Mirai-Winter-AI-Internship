"use client"

import React from "react"
import { useState } from "react"
import { Search, ArrowRight } from "lucide-react"

interface WeatherSearchProps {
  onSearch: (city: string) => void
  isLoading: boolean
}

export function WeatherSearch({ onSearch, isLoading }: WeatherSearchProps) {
  const [city, setCity] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
    }
  }

  const popularCities = ["London", "Tokyo", "New York", "Paris"]

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="relative max-w-xl mx-auto">
        <div 
          className={`
            relative flex items-center gap-3 glass rounded-2xl px-5 py-4 
            transition-all duration-300
            ${isFocused ? 'ring-2 ring-primary/50' : ''}
          `}
        >
          <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            placeholder="Search for a city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={isLoading}
            className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-lg"
          />
          <button 
            type="submit" 
            disabled={isLoading || !city.trim()}
            className={`
              flex items-center justify-center w-12 h-12 rounded-xl 
              bg-primary text-primary-foreground
              hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-200 hover:scale-105 active:scale-95
            `}
          >
            {isLoading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <ArrowRight className="h-5 w-5" />
            )}
            <span className="sr-only">{isLoading ? "Searching..." : "Search"}</span>
          </button>
        </div>
      </form>

      {/* Popular Cities */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-muted-foreground mr-1">Popular:</span>
        {popularCities.map((popularCity) => (
          <button
            key={popularCity}
            type="button"
            onClick={() => {
              setCity(popularCity)
              onSearch(popularCity)
            }}
            disabled={isLoading}
            className="px-3 py-1.5 text-sm rounded-full border border-border/50 text-muted-foreground 
              hover:bg-secondary/50 hover:text-foreground hover:border-border
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-200"
          >
            {popularCity}
          </button>
        ))}
      </div>
    </div>
  )
}
