import { storeTypes } from '../../data/storeTypes'
import { useGameDispatch } from '../../context/GameContext'
import type { StoreType } from '../../types/game'
import { Button } from '../ui/Button'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'

const difficultyColor = {
  쉬움: 'text-game-success',
  보통: 'text-game-gold',
  어려움: 'text-game-danger',
}

function StoreCard({ store, onSelect }: { store: StoreType; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full rounded-2xl border border-white/10 bg-game-card p-4 text-left transition-all active:scale-[0.98] hover:border-game-accent/50 hover:bg-game-card/80"
    >
      <div className="flex items-start gap-3">
        <span className="text-4xl">{store.emoji}</span>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">{store.name}</h3>
            <span className={`text-xs font-medium ${difficultyColor[store.difficulty]}`}>
              {store.difficulty}
            </span>
          </div>
          <p className="mt-1 text-sm text-game-muted">{store.description}</p>
          <div className="mt-3 flex gap-4 text-xs text-game-muted">
            <span>기본 매출 ~{store.baseRevenue.toLocaleString()}원/일</span>
            <span>기본 손님 ~{store.baseCustomers}명/일</span>
          </div>
        </div>
      </div>
    </button>
  )
}

export function StoreTypeSelectionScreen() {
  const dispatch = useGameDispatch()

  return (
    <GameLayout>
      <ScreenContainer>
        <header className="mb-4">
          <p className="text-sm text-game-muted">STEP 1</p>
          <h2 className="text-2xl font-bold">업종 선택</h2>
          <p className="mt-1 text-sm text-game-muted">
            범계 → 평촌 → 인덕원, 30일 동안 살아남으세요.
          </p>
        </header>

        <div className="mb-3 rounded-xl border border-game-gold/20 bg-game-gold/5 px-3 py-2 text-xs text-game-gold">
          💰 모든 업종 시작 자금 동일: 500원 · 현명하게 키워가세요!
        </div>

        <div className="flex flex-1 flex-col gap-3 pb-4">
          {storeTypes.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onSelect={() => dispatch({ type: 'SELECT_STORE', store })}
            />
          ))}
        </div>

        <Button variant="ghost" onClick={() => dispatch({ type: 'RESTART' })}>
          ← 처음으로
        </Button>
      </ScreenContainer>
    </GameLayout>
  )
}
