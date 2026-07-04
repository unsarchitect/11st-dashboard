'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-lg bg-red-50 p-6">
        <h1 className="mb-2 text-xl font-semibold text-red-900">데이터를 불러올 수 없습니다</h1>
        <p className="mb-4 text-red-800">대시보드 데이터를 로드하는 중에 문제가 발생했습니다.</p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          다시 시도
        </button>
      </div>
    </div>
  )
}
