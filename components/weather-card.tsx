"use client"

import {
  Droplets,
  MapPin,
  Thermometer,
  Wind,
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  CloudFog,
  CloudLightning,
  Gauge,
} from "lucide-react"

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

interface WeatherCardProps {
  data: WeatherData
}

function getWeatherIcon(condition: string) {
  const iconClass = "h-20 w-20"
  switch (condition.toLowerCase()) {
    case "clear":
      return <Sun className={`${iconClass} text-amber-400`} />
    case "clouds":
      return <Cloud className={`${iconClass} text-slate-400`} />
    case "rain":
    case "drizzle":
      return <CloudRain className={`${iconClass} text-blue-400`} />
    case "snow":
      return <CloudSnow className={`${iconClass} text-sky-200`} />
    case "thunderstorm":
      return <CloudLightning className={`${iconClass} text-yellow-400`} />
    case "mist":
    case "fog":
    case "haze":
      return <CloudFog className={`${iconClass} text-slate-300`} />
    default:
      return <Cloud className={`${iconClass} text-slate-400`} />
  }
}

function getAqiColor(aqi: number | null) {
  if (aqi === null) return "bg-muted/50 text-muted-foreground"
  switch (aqi) {
    case 1:
      return "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
    case 2:
      return "bg-lime-500/20 text-lime-400 border border-lime-500/30"
    case 3:
      return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
    case 4:
      return "bg-orange-500/20 text-orange-400 border border-orange-500/30"
    case 5:
      return "bg-red-500/20 text-red-400 border border-red-500/30"
    default:
      return "bg-muted/50 text-muted-foreground"
  }
}

export function WeatherCard({ data }: WeatherCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Main Card */}
      <div className="glass rounded-2xl p-8 space-y-8">
        {/* Header with Location */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">
              {data.city}, {data.country}
            </span>
          </div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            Current Weather
          </span>
        </div>

        {/* Main Weather Display */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="animate-float">
              {getWeatherIcon(data.condition)}
            </div>
            <div className="space-y-1">
              <p className="text-6xl md:text-7xl font-light tracking-tighter text-foreground">
                {data.temperature}
                <span className="text-3xl text-muted-foreground">°C</span>
              </p>
              <p className="text-lg text-muted-foreground capitalize">
                {data.description}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border/50" />

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Temperature */}
          <div className="glass rounded-xl p-4 space-y-3 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                <Thermometer className="h-4 w-4 text-red-400" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Temp</span>
            </div>
            <p className="text-2xl font-semibold text-foreground">{data.temperature}°C</p>
          </div>

          {/* Humidity */}
          <div className="glass rounded-xl p-4 space-y-3 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Droplets className="h-4 w-4 text-blue-400" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Humidity</span>
            </div>
            <p className="text-2xl font-semibold text-foreground">{data.humidity}%</p>
          </div>

          {/* Condition */}
          <div className="glass rounded-xl p-4 space-y-3 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-500/20 flex items-center justify-center">
                <Cloud className="h-4 w-4 text-slate-400" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Condition</span>
            </div>
            <p className="text-xl font-semibold text-foreground">{data.condition}</p>
          </div>

          {/* Air Quality */}
          <div className="glass rounded-xl p-4 space-y-3 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
                <Gauge className="h-4 w-4 text-teal-400" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Air Quality</span>
            </div>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getAqiColor(data.aqi)}`}
            >
              {data.aqiLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
