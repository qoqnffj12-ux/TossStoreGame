import { useGameDispatch, useGameState } from '../../context/GameContext'
import { formatMoney, getEndingInfo } from '../../utils/gameLogic'
import { Button } from '../ui/Button'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'

export function EndingScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const ending = state.endingType!
  const storeName = state.storeType?.name ?? '가게'
  const { emoji, title, description, color } = getEndingInfo(ending, storeName)

  const survivedDays = Math.min(state.day, 30)

  return (
    <GameLayout>
      <ScreenContainer className="justify-center text-center">
        <div className="mb-4 text-7xl">{emoji}</div>
        <h2 className={`mb-3 text-3xl font-bold ${color}`}>{title}</h2>
        <p className="mb-6 max-w-sm leading-relaxed text-game-muted">{description}</p>

        {/* 경쟁 성적 */}
        <div className="mb-4 w-full rounded-2xl bg-game-card p-4 text-left">
          <h3 className="mb-3 text-center text-sm font-semibold text-game-gold">경쟁 성적</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-game-muted">브랜드 가치</p>
              <p className="font-bold text-game-gold">{state.brandValue}</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">최종 랭킹</p>
              <p className="font-bold">#{state.ranking}</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">장악 지역</p>
              <p className="font-bold text-game-success">
                {state.conqueredRegions.length > 0 ? state.conqueredRegions.join(' · ') : '없음'}
              </p>
            </div>
            <div>
              <p className="text-xs text-game-muted">황회장 제압</p>
              <p className={`font-bold ${state.isBossDefeated ? 'text-purple-400' : 'text-game-muted'}`}>
                {state.isBossDefeated ? '✅ 완료' : '✗ 미완료'}
              </p>
            </div>
            <div>
              <p className="text-xs text-game-muted">가맹점 수</p>
              <p className="font-bold">{state.franchiseCount}개</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">시장 점유율</p>
              <p className="font-bold text-purple-300">{state.marketShare.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        {/* 경영 기록 */}
        <div className="mb-6 w-full rounded-2xl bg-game-card p-4 text-left">
          <h3 className="mb-3 text-center text-sm font-semibold text-game-gold">경영 기록</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-game-muted">생존 일수</p>
              <p className="font-bold">{survivedDays}일</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">마지막 지역</p>
              <p className="font-bold">{state.region}</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">최종 현금</p>
              <p className="font-bold text-game-gold">{formatMoney(state.cash)}</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">누적 매출</p>
              <p className="font-bold">{formatMoney(state.revenue)}</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">총 손님</p>
              <p className="font-bold text-blue-300">{state.customers.toLocaleString()}명</p>
            </div>
            <div>
              <p className="text-xs text-game-muted">최종 평판</p>
              <p className="font-bold">{state.reputation}</p>
            </div>
          </div>
        </div>

        {ending === 'anyang-legend' && (
          <div className="mb-6 w-full rounded-2xl border border-purple-500/30 bg-purple-500/10 p-5 text-left">
            <p className="mb-3 text-center text-xs font-semibold text-purple-300">— 에필로그 —</p>
            <p className="text-xs leading-7 text-game-muted whitespace-pre-line">{`황회장 그룹이 무너진 이후
안양의 상권은 새로운 시대를 맞이합니다.

당신의 브랜드는
안양의 대표 브랜드가 되었으며
새로운 창업자들의 목표가 됩니다.

이제 더 이상
당신을 막을 경쟁자는 없습니다.

하지만
더 큰 브랜드를 만들 수는 있습니다.

작은 가게에서 시작된 꿈은
안양 최고의 브랜드가 되었고
그 전설은 계속 이어집니다.

당신의 이야기는 끝났지만
브랜드의 성장은 계속됩니다.

그리고
안양의 사람들은
오랫동안 당신의 브랜드를 기억할 것입니다.`}</p>
          </div>
        )}

        <div className="w-full">
          <Button onClick={() => dispatch({ type: 'RESTART' })}>다시 도전하기</Button>
        </div>
      </ScreenContainer>
    </GameLayout>
  )
}
