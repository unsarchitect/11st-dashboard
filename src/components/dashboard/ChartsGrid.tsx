import StagePipelineChart from './charts/StagePipelineChart'
import StatusPieChart from './charts/StatusPieChart'
import ClientTop10Chart from './charts/ClientTop10Chart'
import OwnerRevenueChart from './charts/OwnerRevenueChart'
import MonthlyDueChart from './charts/MonthlyDueChart'
import { type StageDatum, type StatusDatum, type ClientDatum, type OwnerDatum, type MonthlyDueDatum } from '@/types/project'

interface ChartsGridProps {
  stageChart: StageDatum[]
  statusChart: StatusDatum[]
  clientTop10Chart: ClientDatum[]
  ownerChart: OwnerDatum[]
  monthlyDueChart: MonthlyDueDatum[]
}

export default function ChartsGrid({
  stageChart,
  statusChart,
  clientTop10Chart,
  ownerChart,
  monthlyDueChart,
}: ChartsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <StagePipelineChart data={stageChart} />
      <StatusPieChart data={statusChart} />
      <div className="lg:col-span-2">
        <ClientTop10Chart data={clientTop10Chart} />
      </div>
      <OwnerRevenueChart data={ownerChart} />
      <MonthlyDueChart data={monthlyDueChart} />
    </div>
  )
}
