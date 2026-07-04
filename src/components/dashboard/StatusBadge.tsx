import { STATUS_COLORS } from '@/lib/constants'
import { type Status } from '@/types/project'

interface StatusBadgeProps {
  status: Status
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[status]}`}>{status}</span>
}
