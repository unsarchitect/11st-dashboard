import KpiCard from './KpiCard'
import { type KpiSummary } from '@/types/project'

interface KpiCardsRowProps {
  kpis: KpiSummary
}

export default function KpiCardsRow({ kpis }: KpiCardsRowProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard title="총 계약금액" value={kpis.totalContractAmount} format="currency" sublabel="백만원" />
      <KpiCard
        title="총 누적 매출액"
        value={kpis.totalCumulativeRevenue}
        format="currency"
        sublabel="백만원"
      />
      <KpiCard title="평균 진척률" value={kpis.avgCumulativeProgress} format="percent" />
      <div className="rounded-lg bg-white p-6 shadow">
        <p className="text-sm font-medium text-gray-500">상태 통계</p>
        <div className="mt-2 space-y-1">
          <div className="text-sm text-gray-700">
            진행중: <span className="font-semibold">{kpis.statusCounts.진행중}</span>
          </div>
          <div className="text-sm text-gray-700">
            완료: <span className="font-semibold">{kpis.statusCounts.완료}</span>
          </div>
          <div className="text-sm text-gray-700">
            시작예정: <span className="font-semibold">{kpis.statusCounts.시작예정}</span>
          </div>
          <div className="text-sm text-gray-700">
            드롭: <span className="font-semibold text-red-600">{kpis.statusCounts.드롭}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
