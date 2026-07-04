'use client'

import { useMemo, useState } from 'react'
import ProgressBar from './ProgressBar'
import StatusBadge from './StatusBadge'
import { type ProjectRow, STATUS_VALUES } from '@/types/project'

interface ProjectTableProps {
  rows: ProjectRow[]
}

type SortKey = keyof ProjectRow | null
type SortDir = 'asc' | 'desc'

export default function ProjectTable({ rows }: ProjectTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>(null)
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [statusFilter, setStatusFilter] = useState<string[]>([])
  const [ownerFilter, setOwnerFilter] = useState<string[]>([])

  const uniqueOwners = useMemo(() => {
    return Array.from(new Set(rows.map((r) => r.owner))).sort()
  }, [rows])

  const displayedRows = useMemo(() => {
    let filtered = rows

    if (statusFilter.length > 0) {
      filtered = filtered.filter((row) => statusFilter.includes(row.status))
    }

    if (ownerFilter.length > 0) {
      filtered = filtered.filter((row) => ownerFilter.includes(row.owner))
    }

    if (sortKey) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[sortKey]
        const bVal = b[sortKey]

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortDir === 'asc' ? aVal - bVal : bVal - aVal
        }

        const aStr = String(aVal)
        const bStr = String(bVal)
        const cmp = aStr.localeCompare(bStr, 'ko')
        return sortDir === 'asc' ? cmp : -cmp
      })
    }

    return filtered
  }, [rows, sortKey, sortDir, statusFilter, ownerFilter])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const toggleStatusFilter = (status: string) => {
    setStatusFilter((prev) => (prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]))
  }

  const toggleOwnerFilter = (owner: string) => {
    setOwnerFilter((prev) => (prev.includes(owner) ? prev.filter((o) => o !== owner) : [...prev, owner]))
  }

  return (
    <div className="rounded-lg bg-white shadow">
      <div className="border-b border-gray-200 p-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">프로젝트 목록</h3>

        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">상태 필터</p>
            <div className="flex flex-wrap gap-2">
              {STATUS_VALUES.map((status) => (
                <button
                  key={status}
                  onClick={() => toggleStatusFilter(status)}
                  className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                    statusFilter.includes(status)
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">담당자 필터</p>
            <select
              multiple
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(Array.from(e.target.selectedOptions, (o) => o.value))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              size={Math.min(6, uniqueOwners.length)}
            >
              {uniqueOwners.map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-gray-500">Ctrl/Cmd 클릭으로 복수 선택</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="sticky top-0 bg-gray-50">
            <tr className="border-b border-gray-200">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                <button onClick={() => handleSort('projectName')} className="hover:text-blue-600">
                  프로젝트명
                  {sortKey === 'projectName' && (sortDir === 'asc' ? ' ↑' : ' ↓')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                <button onClick={() => handleSort('client')} className="hover:text-blue-600">
                  클라이언트
                  {sortKey === 'client' && (sortDir === 'asc' ? ' ↑' : ' ↓')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                <button onClick={() => handleSort('stage')} className="hover:text-blue-600">
                  단계
                  {sortKey === 'stage' && (sortDir === 'asc' ? ' ↑' : ' ↓')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">진척률</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                <button onClick={() => handleSort('contractAmount')} className="hover:text-blue-600">
                  계약금액
                  {sortKey === 'contractAmount' && (sortDir === 'asc' ? ' ↑' : ' ↓')}
                </button>
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                <button onClick={() => handleSort('cumulativeRevenue')} className="hover:text-blue-600">
                  누적매출액
                  {sortKey === 'cumulativeRevenue' && (sortDir === 'asc' ? ' ↑' : ' ↓')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">예상완료일</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">담당자</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {displayedRows.map((row) => (
              <tr key={row.projectName} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{row.projectName}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{row.client}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{row.stage}</td>
                <td className="px-6 py-4 text-sm">
                  <ProgressBar value={row.cumulativeProgress} />
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium text-gray-900">
                  {new Intl.NumberFormat('ko-KR').format(row.contractAmount)}
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium text-gray-900">
                  {new Intl.NumberFormat('ko-KR').format(row.cumulativeRevenue)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{row.expectedCompletionDate}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{row.owner}</td>
                <td className="px-6 py-4 text-sm">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-200 px-6 py-3 text-sm text-gray-600">
        {displayedRows.length} / {rows.length} 행
      </div>
    </div>
  )
}
