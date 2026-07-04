export const STAGE_ORDER = [
  '요구분석',
  '설계',
  '개발',
  '테스트',
  '배포',
  '완료',
] as const
export type Stage = (typeof STAGE_ORDER)[number]

export const STATUS_VALUES = ['완료', '진행중', '시작예정', '드롭'] as const
export type Status = (typeof STATUS_VALUES)[number]

export interface ProjectRow {
  projectName: string
  client: string
  contractAmount: number
  stage: Stage
  stageProgress: number
  cumulativeRevenue: number
  cumulativeProgress: number
  expectedCompletionDate: string
  status: Status
  owner: string
}

export interface KpiSummary {
  totalContractAmount: number
  totalCumulativeRevenue: number
  avgCumulativeProgress: number
  statusCounts: Record<Status, number>
}

export interface StageDatum {
  stage: Stage
  count: number
  amount: number
}

export interface StatusDatum {
  status: Status
  count: number
}

export interface ClientDatum {
  client: string
  contractAmount: number
}

export interface OwnerDatum {
  owner: string
  cumulativeRevenue: number
}

export interface MonthlyDueDatum {
  month: string
  count: number
}

export interface DashboardData {
  rows: ProjectRow[]
  kpis: KpiSummary
  stageChart: StageDatum[]
  statusChart: StatusDatum[]
  clientTop10Chart: ClientDatum[]
  ownerChart: OwnerDatum[]
  monthlyDueChart: MonthlyDueDatum[]
}
