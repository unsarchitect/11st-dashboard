'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { type MonthlyDueDatum } from '@/types/project'
import ChartCard from './ChartCard'

interface MonthlyDueChartProps {
  data: MonthlyDueDatum[]
}

export default function MonthlyDueChart({ data }: MonthlyDueChartProps) {
  return (
    <ChartCard title="예상 완료일 기준 월별 예정 건수">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#f59e0b" name="예정 건수" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
