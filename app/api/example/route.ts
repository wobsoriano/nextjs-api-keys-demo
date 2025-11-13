import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { generateRandomWeatherData } from '@/app/lib/weather'

export async function GET(request: Request) {
  const { userId } = await auth({ acceptsToken: 'api_key' })

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const city = searchParams.get('city') || 'Unknown'

  const weatherData = generateRandomWeatherData(city)

  return NextResponse.json(weatherData)
}
