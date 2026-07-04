import { fetchSheetValues } from '@/lib/sheets'
import { transformSheetData } from '@/lib/transform'
import KpiCardsRow from '@/components/dashboard/KpiCardsRow'
import ChartsGrid from '@/components/dashboard/ChartsGrid'
import ProjectTable from '@/components/dashboard/ProjectTable'

export const revalidate = 60

export default async function Dashboard() {
  const rawData = await fetchSheetValues()
  const dashboardData = transformSheetData(rawData)

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-semibold text-gray-900">영업 대시보드</h1>

      <KpiCardsRow kpis={dashboardData.kpis} />

      <div className="mt-8">
        <ChartsGrid
          stageChart={dashboardData.stageChart}
          statusChart={dashboardData.statusChart}
          clientTop10Chart={dashboardData.clientTop10Chart}
          ownerChart={dashboardData.ownerChart}
          monthlyDueChart={dashboardData.monthlyDueChart}
        />
      </div>

      <div className="mt-8">
        <ProjectTable rows={dashboardData.rows} />
      </div>
    </main>
  )
}
