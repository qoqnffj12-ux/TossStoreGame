import { TOTAL_DAYS } from '../../data/constants'

interface ProgressBarProps {
  current: number
  total?: number
  label?: string
}

export function ProgressBar({ current, total = TOTAL_DAYS, label }: ProgressBarProps) {
  const percentage = (current / total) * 100

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-game-muted">{label}</span>
          <span className="font-semibold text-game-gold">
            {current} / {total}일
          </span>
        </div>
      )}
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-linear-to-r from-game-accent to-game-gold transition-all duration-700"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
