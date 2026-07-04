export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8 h-8 w-48 animate-pulse rounded-lg bg-gray-200"></div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg bg-white p-6 shadow">
            <div className="mb-2 h-4 w-24 animate-pulse rounded bg-gray-200"></div>
            <div className="h-8 w-32 animate-pulse rounded bg-gray-300"></div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rounded-lg bg-white p-6 shadow">
            <div className="mb-4 h-6 w-40 animate-pulse rounded bg-gray-200"></div>
            <div className="h-64 animate-pulse rounded bg-gray-100"></div>
          </div>
        ))}
      </div>
    </div>
  )
}
