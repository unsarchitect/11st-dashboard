'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { STAGE_COLORS_CHART } from '@/lib/constants'
import { type StageDatum } from '@/types/project'
import ChartCard from './ChartCard'

interface StagePipelineChartProps {
  data: StageDatum[]
}

export default function StagePipelineChart({ data }: StagePipelineChartProps) {
  return (
    <ChartCard title="단계별 파이프라인">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="stage" angle={-45} textAnchor="end" height={100} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#3b82f6" name="건수" />
          <Bar dataKey="amount" fill="#10b981" name="계약금액 (백만원)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
