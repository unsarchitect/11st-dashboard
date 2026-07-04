'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { type ClientDatum } from '@/types/project'
import ChartCard from './ChartCard'

interface ClientTop10ChartProps {
  data: ClientDatum[]
}

export default function ClientTop10Chart({ data }: ClientTop10ChartProps) {
  const sortedData = [...data].sort((a, b) => b.contractAmount - a.contractAmount).slice(0, 10)

  return (
    <ChartCard title="클라이언트별 계약금액 Top 10">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sortedData} layout="vertical" margin={{ left: 120, right: 30 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="client" type="category" width={110} />
          <Tooltip />
          <Bar dataKey="contractAmount" fill="#8b5cf6" name="계약금액 (백만원)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
