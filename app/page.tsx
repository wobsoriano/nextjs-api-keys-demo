export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 font-sans dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-32 px-8 sm:px-16">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex items-center gap-3">
            <div className="text-5xl">🌤️</div>
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
              WeatherFlow API
            </h1>
          </div>
          
          <p className="max-w-2xl text-xl leading-8 text-gray-600 dark:text-gray-300">
            Powerful weather data API for developers. Get real-time forecasts, 
            historical data, and weather alerts with simple, RESTful endpoints.
          </p>

          <div className="mt-12 w-full max-w-3xl space-y-6 text-left">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Sample Request
              </h3>
              <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-left text-sm text-gray-100 dark:bg-gray-950">
                <code className="whitespace-pre">{`curl -X GET 'http://localhost:3000/api/example?city=London' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Sample Response
              </h3>
              <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-left text-sm text-gray-100 dark:bg-gray-950">
                <code className="whitespace-pre">{`{
  "city": "London",
  "condition": "Partly Cloudy",
  "temperature": 18,
  "unit": "celsius",
  "humidity": 65,
  "windSpeed": 12,
  "timestamp": "2024-01-15T10:30:00.000Z"
}`}</code>
              </pre>
            </div>
          </div>

          <div className="mt-16 grid w-full gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-3 text-2xl">⚡</div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Fast & Reliable
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sub-100ms response times with 99.9% uptime guarantee
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-3 text-2xl">🔒</div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Secure Access
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                API key authentication with rate limiting and usage tracking
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-3 text-2xl">📊</div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                Rich Data
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Current conditions, forecasts, and historical weather data
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
