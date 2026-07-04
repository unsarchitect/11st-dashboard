import { STAGE_ORDER, STATUS_VALUES, type Status, type Stage } from '@/types/project'

export { STAGE_ORDER, STATUS_VALUES }

export const STATUS_COLORS: Record<Status, string> = {
  완료: 'bg-green-100 text-green-800 border border-green-300',
  진행중: 'bg-blue-100 text-blue-800 border border-blue-300',
  시작예정: 'bg-amber-100 text-amber-800 border border-amber-300',
  드롭: 'bg-gray-100 text-gray-800 border border-gray-300',
}

export const STATUS_COLORS_CHART: Record<Status, string> = {
  완료: '#10b981',
  진행중: '#3b82f6',
  시작예정: '#f59e0b',
  드롭: '#9ca3af',
}

export const STAGE_COLORS_CHART: Record<Stage, string> = {
  요구분석: '#8b5cf6',
  설계: '#6366f1',
  개발: '#3b82f6',
  테스트: '#06b6d4',
  배포: '#10b981',
  완료: '#84cc16',
}

export const CHART_COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
  '#6366f1', // indigo
  '#14b8a6', // teal
]
