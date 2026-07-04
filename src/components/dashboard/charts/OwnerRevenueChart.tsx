'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { type OwnerDatum } from '@/types/project'
import ChartCard from './ChartCard'

interface OwnerRevenueChartProps {
  data: OwnerDatum[]
}

export default function OwnerRevenueChart({ data }: OwnerRevenueChartProps) {
  return (
    <ChartCard title="담당자별 누적 매출액">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="owner" angle={-45} textAnchor="end" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="cumulativeRevenue" fill="#ec4899" name="누적 매출액 (백만원)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
