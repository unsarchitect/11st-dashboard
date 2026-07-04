'use client'

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts'
import { STATUS_COLORS_CHART } from '@/lib/constants'
import { type StatusDatum } from '@/types/project'
import ChartCard from './ChartCard'

interface StatusPieChartProps {
  data: StatusDatum[]
}

export default function StatusPieChart({ data }: StatusPieChartProps) {
  const filteredData = data.filter((d) => d.count > 0)

  return (
    <ChartCard title="상태별 비중">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={filteredData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="count"
            label
          >
            {filteredData.map((entry) => (
              <Cell key={`cell-${entry.status}`} fill={STATUS_COLORS_CHART[entry.status]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
