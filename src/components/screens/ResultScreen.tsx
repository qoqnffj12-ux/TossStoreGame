import { useGameDispatch, useGameState } from '../../context/GameContext'
import { formatMoney, getGrowthStage } from '../../utils/gameLogic'
import { Button } from '../ui/Button'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'

export function ResultScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const result = state.lastDayResult!
  const growthStage = getGrowthStage(state)

  const isPositive = result.netChange >= 0

  return (
    <GameLayout>
      <ScreenContainer className="justify-center">
        {/* 상단 상태 */}
        <div className="mb-4 flex items-center justify-between text-xs text-game-muted">
          <span>
            DAY {result.day} · {state.region}
          </span>
          <span className="text-game-gold">{growthStage}</span>
        </div>

        <header className="mb-6 text-center">
          <p className="text-sm text-game-muted">Day {result.day} 결과</p>
          <div className={`my-4 text-5xl ${isPositive ? '' : 'grayscale'}`}>
            {isPositive ? '📈' : '📉'}
          </div>
          <h2 className="text-2xl font-bold">{isPositive ? '흑자 마감!' : '적자 마감...'}</h2>
        </header>

        <div className="mb-4 space-y-3 rounded-2xl bg-game-card p-5">
          <div className="flex justify-between text-sm">
            <span className="text-game-muted">오늘 매출</span>
            <span className="font-semibold text-game-success">+{formatMoney(result.revenue)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-game-muted">비용</span>
            <span className="font-semibold text-game-danger">-{formatMoney(result.expenses)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-game-muted">방문 손님</span>
            <span className="font-semibold text-blue-300">{result.customers}명</span>
          </div>
          <div className="border-t border-white/10 pt-3">
            <div className="flex justify-between">
              <span className="font-semibold">순수익</span>
              <span className={`text-lg font-bold ${isPositive ? 'text-game-success' : 'text-game-danger'}`}>
                {isPositive ? '+' : ''}
                {formatMoney(result.netChange)}
              </span>
            </div>
          </div>
        </div>

        {/* 주요 알림 (장악·보스·가맹점 등) */}
        {state.competitorWarnings.length > 0 && (
          <div className="mb-4 space-y-1">
            {state.competitorWarnings.slice(0, 3).map((w, i) => {
              const isPositive = w.startsWith('🏆') || w.startsWith('🏰') || w.startsWith('🔓')
              const isDefeated = w.startsWith('💀')
              const style = isPositive
                ? 'border-game-gold/30 bg-game-gold/10 text-game-gold'
                : isDefeated
                  ? 'border-red-700/40 bg-red-900/20 text-red-400'
                  : 'border-red-500/20 bg-red-500/10 text-red-300'
              return (
                <div key={i} className={`rounded-xl border px-3 py-2 text-xs ${style}`}>
                  {w}
                </div>
              )
            })}
          </div>
        )}

        {result.eventTitle && (
          <div className="mb-4 rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs text-game-muted">오늘의 이벤트</p>
            <p className="mt-1 font-semibold">{result.eventTitle}</p>
            {result.choiceLabel && (
              <p className="mt-1 text-sm text-game-muted">선택: {result.choiceLabel}</p>
            )}
          </div>
        )}

        {/* 하단 지표 6개 (3×2) */}
        <div className="mb-6 grid grid-cols-3 gap-1.5 text-center text-xs">
          <div className="rounded-xl bg-game-card p-2">
            <p className="text-[10px] text-game-muted">현금</p>
            <p className="mt-0.5 font-bold text-game-gold">{state.cash.toLocaleString()}</p>
          </div>
          <div className="rounded-xl bg-game-card p-2">
            <p className="text-[10px] text-game-muted">평판</p>
            <p className="mt-0.5 font-bold">{state.reputation}</p>
          </div>
          <div className="rounded-xl bg-game-card p-2">
            <p className="text-[10px] text-game-muted">브랜드 가치</p>
            <p className="mt-0.5 font-bold text-game-gold">{state.brandValue}</p>
          </div>
          <div className="rounded-xl bg-game-card p-2">
            <p className="text-[10px] text-game-muted">스트레스</p>
            <p className={`mt-0.5 font-bold ${state.stress >= 70 ? 'text-game-danger' : 'text-orange-300'}`}>
              {state.stress}
            </p>
          </div>
          <div className="rounded-xl bg-game-card p-2">
            <p className="text-[10px] text-game-muted">점유율</p>
            <p className="mt-0.5 font-bold text-purple-300">{state.marketShare.toFixed(1)}%</p>
          </div>
          <div className="rounded-xl bg-game-card p-2">
            <p className="text-[10px] text-game-muted">가맹점</p>
            <p className="mt-0.5 font-bold">{state.franchiseCount}개</p>
          </div>
        </div>

        <Button onClick={() => dispatch({ type: 'CONTINUE_FROM_RESULT' })}>
          {state.day >= 30 ? '최종 결과 보기' : '다음 날로'}
        </Button>
      </ScreenContainer>
    </GameLayout>
  )
}
