interface KpiCardProps {
  title: string
  value: number | string
  format?: 'number' | 'percent' | 'currency'
  sublabel?: string
}

export default function KpiCard({ title, value, format = 'number', sublabel }: KpiCardProps) {
  let displayValue: string

  if (format === 'currency') {
    displayValue = new Intl.NumberFormat('ko-KR').format(Number(value))
  } else if (format === 'percent') {
    displayValue = `${Number(value).toFixed(1)}%`
  } else {
    displayValue = new Intl.NumberFormat('ko-KR').format(Number(value))
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold tabular-nums text-gray-900">{displayValue}</p>
      {sublabel && <p className="mt-1 text-xs text-gray-400">{sublabel}</p>}
    </div>
  )
}
