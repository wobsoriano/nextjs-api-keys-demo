import { APIKeys } from '@clerk/nextjs'

export default function APIKeysPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 via-sky-50 to-cyan-50 font-sans dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-32 px-8 sm:px-16">
        <div className="w-full">
          <h1 className="mb-8 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            API Keys
          </h1>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <APIKeys />
          </div>
        </div>
      </main>
    </div>
  )
}

