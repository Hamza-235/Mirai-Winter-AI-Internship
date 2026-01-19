import { NextRequest, NextResponse } from "next/server"

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get("city")

  if (!city) {
    return NextResponse.json({ error: "City is required" }, { status: 400 })
  }

  if (!OPENWEATHER_API_KEY) {
    return NextResponse.json(
      { error: "API key not configured" },
      { status: 500 }
    )
  }

  try {
    // Fetch weather data
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`
    )

    if (!weatherResponse.ok) {
      if (weatherResponse.status === 404) {
        return NextResponse.json({ error: "City not found" }, { status: 404 })
      }
      throw new Error("Failed to fetch weather data")
    }

    const weatherData = await weatherResponse.json()

    // Fetch air quality data using coordinates
    const { lat, lon } = weatherData.coord
    const airQualityResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`
    )

    let aqi = null
    let aqiLabel = "Unknown"

    if (airQualityResponse.ok) {
      const airQualityData = await airQualityResponse.json()
      aqi = airQualityData.list[0]?.main?.aqi

      // OpenWeatherMap AQI scale: 1 = Good, 2 = Fair, 3 = Moderate, 4 = Poor, 5 = Very Poor
      const aqiLabels: Record<number, string> = {
        1: "Good",
        2: "Fair",
        3: "Moderate",
        4: "Poor",
        5: "Very Poor",
      }
      aqiLabel = aqiLabels[aqi] || "Unknown"
    }

    return NextResponse.json({
      city: weatherData.name,
      country: weatherData.sys.country,
      temperature: Math.round(weatherData.main.temp),
      humidity: weatherData.main.humidity,
      condition: weatherData.weather[0]?.main || "Unknown",
      description: weatherData.weather[0]?.description || "",
      icon: weatherData.weather[0]?.icon || "01d",
      aqi,
      aqiLabel,
    })
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 }
    )
  }
}
