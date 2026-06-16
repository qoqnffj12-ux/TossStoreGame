import { useGameDispatch, useGameState } from '../../context/GameContext'
import { getGrowthStage } from '../../utils/gameLogic'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'

export function EventScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const event = state.currentEvent!
  const growthStage = getGrowthStage(state)

  return (
    <GameLayout>
      <ScreenContainer>
        {/* 상단 상태 바 */}
        <div className="mb-4 flex items-center justify-between text-xs text-game-muted">
          <span>
            DAY {state.day} · {state.region}
          </span>
          <span className="text-game-gold">{growthStage}</span>
        </div>

        {event.isBossFinalBattle && (
          <div className="mb-3 rounded-xl border border-purple-500/40 bg-purple-500/15 px-3 py-2 text-xs font-semibold text-purple-300">
            ⚔️ 황회장 그룹 최종 결전
          </div>
        )}
        {event.isHwangGroup && !event.isBossFinalBattle && (
          <div className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400">
            ⚠️ 황회장 그룹 이벤트
          </div>
        )}

        <header className="mb-6 text-center">
          <p className="text-sm text-game-muted">이벤트 발생</p>
          <div className="my-4 text-6xl">{event.emoji}</div>
          <h2 className="text-2xl font-bold">{event.title}</h2>
        </header>

        <div className="mb-8 rounded-2xl bg-game-card p-5">
          <p className="text-center leading-relaxed text-game-muted">{event.description}</p>
        </div>

        <div className="flex flex-1 flex-col gap-3">
          {event.choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => dispatch({ type: 'RESOLVE_EVENT', choiceId: choice.id })}
              className="rounded-2xl border border-white/10 bg-game-card p-4 text-left transition-all active:scale-[0.98] hover:border-game-accent/50"
            >
              <p className="font-semibold">{choice.label}</p>
              <p className="mt-1 text-sm text-game-muted">{choice.description}</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {choice.effects.cash !== undefined && (
                  <span className={choice.effects.cash >= 0 ? 'text-game-success' : 'text-game-danger'}>
                    {choice.effects.cash >= 0 ? '+' : ''}
                    {choice.effects.cash.toLocaleString('ko-KR')}원
                  </span>
                )}
                {choice.effects.reputation !== undefined && (
                  <span className={choice.effects.reputation >= 0 ? 'text-game-success' : 'text-game-danger'}>
                    평판 {choice.effects.reputation >= 0 ? '+' : ''}
                    {choice.effects.reputation}
                  </span>
                )}
                {choice.effects.stress !== undefined && (
                  <span className={choice.effects.stress <= 0 ? 'text-game-success' : 'text-game-danger'}>
                    스트레스 {choice.effects.stress >= 0 ? '+' : ''}
                    {choice.effects.stress}
                  </span>
                )}
                {choice.effects.customers !== undefined && (
                  <span className={choice.effects.customers >= 0 ? 'text-blue-300' : 'text-game-danger'}>
                    손님 {choice.effects.customers >= 0 ? '+' : ''}
                    {choice.effects.customers}
                  </span>
                )}
                {choice.effects.marketShare !== undefined && (
                  <span className={choice.effects.marketShare >= 0 ? 'text-purple-300' : 'text-game-danger'}>
                    점유율 {choice.effects.marketShare >= 0 ? '+' : ''}
                    {choice.effects.marketShare}%
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </ScreenContainer>
    </GameLayout>
  )
}
