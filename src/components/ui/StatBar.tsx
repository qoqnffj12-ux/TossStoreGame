import { formatMoney } from '../../utils/gameLogic'

interface StatBarProps {
  label: string
  value: number
  max?: number
  format?: 'money' | 'number' | 'percent'
  color?: 'gold' | 'green' | 'red' | 'blue'
}

const colorMap = {
  gold: 'bg-game-gold',
  green: 'bg-game-success',
  red: 'bg-game-danger',
  blue: 'bg-blue-400',
}

export function StatBar({ label, value, max = 100, format = 'number', color = 'blue' }: StatBarProps) {
  const displayValue =
    format === 'money' ? formatMoney(value) : format === 'percent' ? `${value}%` : value.toLocaleString('ko-KR')

  const percentage = format === 'money' ? Math.min(100, (value / max) * 100) : (value / max) * 100

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-game-muted">{label}</span>
        <span className="font-semibold">{displayValue}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorMap[color]}`}
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
        />
      </div>
    </div>
  )
}
