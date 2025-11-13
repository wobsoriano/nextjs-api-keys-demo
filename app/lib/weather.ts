export interface WeatherData {
  city: string
  condition: string
  temperature: number
  unit: string
  humidity: number
  windSpeed: number
  timestamp: string
}

export function generateRandomWeatherData(city: string): WeatherData {
  const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Clear', 'Overcast']
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]
  const randomTemp = Math.floor(Math.random() * 40) - 10 // Temperature between -10 and 30 degrees Celsius
  const randomHumidity = Math.floor(Math.random() * 100) // Humidity 0-100%
  const randomWindSpeed = Math.floor(Math.random() * 30) // Wind speed 0-30 km/h

  return {
    city,
    condition: randomCondition,
    temperature: randomTemp,
    unit: 'celsius',
    humidity: randomHumidity,
    windSpeed: randomWindSpeed,
    timestamp: new Date().toISOString(),
  }
}

