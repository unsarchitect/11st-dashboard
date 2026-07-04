import { STAGE_ORDER, STATUS_VALUES } from '@/lib/constants'
import {
  type ProjectRow,
  type Stage,
  type Status,
  type DashboardData,
  type KpiSummary,
} from '@/types/project'

const ANOMALOUS_PROJECT_NAME = '추가 프로젝트'

function buildHeaderMap(headerRow: string[]): Record<string, number> {
  const map: Record<string, number> = {}
  headerRow.forEach((header, index) => {
    map[header] = index
  })
  return map
}

function parseNumber(value: string | undefined): number {
  if (!value) return 0
  return Number(value.replace(/,/g, ''))
}

function isValidStage(value: string): value is Stage {
  return STAGE_ORDER.includes(value as Stage)
}

function isValidStatus(value: string): value is Status {
  return STATUS_VALUES.includes(value as Status)
}

export function transformSheetData(rawData: string[][]): DashboardData {
  if (rawData.length < 2) {
    throw new Error('Sheet data is empty or incomplete')
  }

  const headerRow = rawData[0]
  const headerMap = buildHeaderMap(headerRow)
  const dataRows = rawData.slice(1)

  // Parse all rows into ProjectRow objects
  const allRows = dataRows
    .filter((row) => row.length > 0)
    .map((row): ProjectRow => {
      const projectName = row[headerMap['프로젝트명']] ?? ''
      const client = row[headerMap['클라이언트']] ?? ''
      const contractAmount = parseNumber(row[headerMap['계약금액(백만원)']])
      const stageStr = row[headerMap['단계']] ?? ''
      const stage = isValidStage(stageStr) ? stageStr : ('요구분석' as Stage)
      const stageProgress = parseNumber(row[headerMap['단계별 진척률(%)']])
      const cumulativeRevenue = parseNumber(row[headerMap['누적 매출액(백만원)']])
      const cumulativeProgress = parseNumber(row[headerMap['누적 진척률(%)']])
      const expectedCompletionDate = row[headerMap['예상 완료일']] ?? ''
      const statusStr = row[headerMap['상태']] ?? ''
      const status = isValidStatus(statusStr) ? statusStr : ('진행중' as Status)
      const owner = row[headerMap['담당자']] ?? ''

      return {
        projectName,
        client,
        contractAmount,
        stage,
        stageProgress,
        cumulativeRevenue,
        cumulativeProgress,
        expectedCompletionDate,
        status,
        owner,
      }
    })

  // Filter out the anomalous row
  const filteredRows = allRows.filter((row) => row.projectName !== ANOMALOUS_PROJECT_NAME)

  // Calculate KPIs
  const kpis = calculateKpis(filteredRows)

  // Build chart data
  const stageChart = buildStagePipelineData(filteredRows)
  const statusChart = buildStatusData(filteredRows)
  const clientTop10Chart = buildClientTop10Data(filteredRows)
  const ownerChart = buildOwnerRevenueData(filteredRows)
  const monthlyDueChart = buildMonthlyDueData(filteredRows)

  return {
    rows: filteredRows,
    kpis,
    stageChart,
    statusChart,
    clientTop10Chart,
    ownerChart,
    monthlyDueChart,
  }
}

function calculateKpis(rows: ProjectRow[]): KpiSummary {
  // Exclude dropped rows from money/progress aggregates
  const activeRows = rows.filter((row) => row.status !== '드롭')

  const totalContractAmount = activeRows.reduce((sum, row) => sum + row.contractAmount, 0)
  const totalCumulativeRevenue = activeRows.reduce((sum, row) => sum + row.cumulativeRevenue, 0)
  const avgCumulativeProgress =
    activeRows.length > 0
      ? activeRows.reduce((sum, row) => sum + row.cumulativeProgress, 0) / activeRows.length
      : 0

  // Count all rows including dropped for status counts
  const statusCounts = {
    완료: rows.filter((row) => row.status === '완료').length,
    진행중: rows.filter((row) => row.status === '진행중').length,
    시작예정: rows.filter((row) => row.status === '시작예정').length,
    드롭: rows.filter((row) => row.status === '드롭').length,
  }

  return {
    totalContractAmount,
    totalCumulativeRevenue,
    avgCumulativeProgress,
    statusCounts,
  }
}

function buildStagePipelineData(rows: ProjectRow[]) {
  // Exclude dropped rows from stage pipeline
  const activeRows = rows.filter((row) => row.status !== '드롭')

  const stageMap = new Map<Stage, { count: number; amount: number }>()

  STAGE_ORDER.forEach((stage) => {
    stageMap.set(stage, { count: 0, amount: 0 })
  })

  activeRows.forEach((row) => {
    const current = stageMap.get(row.stage) || { count: 0, amount: 0 }
    stageMap.set(row.stage, {
      count: current.count + 1,
      amount: current.amount + row.contractAmount,
    })
  })

  return STAGE_ORDER.map((stage) => {
    const data = stageMap.get(stage) || { count: 0, amount: 0 }
    return {
      stage,
      count: data.count,
      amount: data.amount,
    }
  })
}

function buildStatusData(rows: ProjectRow[]) {
  const statusMap = new Map<Status, number>()

  STATUS_VALUES.forEach((status) => {
    statusMap.set(status, 0)
  })

  rows.forEach((row) => {
    const current = statusMap.get(row.status) || 0
    statusMap.set(row.status, current + 1)
  })

  return STATUS_VALUES.map((status) => ({
    status,
    count: statusMap.get(status) || 0,
  }))
}

function buildClientTop10Data(rows: ProjectRow[]) {
  // Exclude dropped rows from client aggregation
  const activeRows = rows.filter((row) => row.status !== '드롭')

  const clientMap = new Map<string, number>()

  activeRows.forEach((row) => {
    const current = clientMap.get(row.client) || 0
    clientMap.set(row.client, current + row.contractAmount)
  })

  return Array.from(clientMap.entries())
    .map(([client, contractAmount]) => ({
      client,
      contractAmount,
    }))
    .sort((a, b) => b.contractAmount - a.contractAmount)
    .slice(0, 10)
}

function buildOwnerRevenueData(rows: ProjectRow[]) {
  // Exclude dropped rows from owner aggregation
  const activeRows = rows.filter((row) => row.status !== '드롭')

  const ownerMap = new Map<string, number>()

  activeRows.forEach((row) => {
    const current = ownerMap.get(row.owner) || 0
    ownerMap.set(row.owner, current + row.cumulativeRevenue)
  })

  return Array.from(ownerMap.entries())
    .map(([owner, cumulativeRevenue]) => ({
      owner,
      cumulativeRevenue,
    }))
    .sort((a, b) => b.cumulativeRevenue - a.cumulativeRevenue)
}

function buildMonthlyDueData(rows: ProjectRow[]) {
  // Only include 진행중 and 시작예정 rows
  const activeRows = rows.filter((row) => row.status === '진행중' || row.status === '시작예정')

  const monthMap = new Map<string, number>()

  activeRows.forEach((row) => {
    const date = row.expectedCompletionDate
    const month = date.slice(0, 7) // Extract YYYY-MM
    const current = monthMap.get(month) || 0
    monthMap.set(month, current + 1)
  })

  return Array.from(monthMap.entries())
    .map(([month, count]) => ({
      month,
      count,
    }))
    .sort((a, b) => a.month.localeCompare(b.month))
}
