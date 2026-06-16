import { TOTAL_DAYS } from '../../data/constants'
import { useGameDispatch, useGameState } from '../../context/GameContext'
import { formatMoney, getGrowthStage } from '../../utils/gameLogic'
import { Button } from '../ui/Button'
import { ProgressBar } from '../ui/ProgressBar'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'

function StatChip({ label, value, color = 'text-white' }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-game-card px-2 py-2">
      <span className="text-[10px] text-game-muted">{label}</span>
      <span className={`mt-0.5 text-sm font-bold ${color}`}>{value}</span>
    </div>
  )
}

const regionEmoji: Record<string, string> = { 범계: '🗺️', 평촌: '🏙️', 인덕원: '🌆' }

export function DayProgressScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const store = state.storeType!
  const growthStage = getGrowthStage(state)

  const regionPhase =
    state.day <= 10 ? '1구역 · 범계' : state.day <= 20 ? '2구역 · 평촌' : '3구역 · 인덕원'

  const briefing =
    state.day === 1
      ? '첫 영업일! 범계에서의 도전을 시작합니다.'
      : state.day === 11
        ? '평촌 상권으로 진입했습니다. 경쟁이 더 치열해집니다.'
        : state.day === 21
          ? '인덕원 마지막 구역! 여기서 끝장을 봅니다.'
          : state.day <= 10
            ? '범계 골목 장사, 오늘도 파이팅!'
            : state.day <= 20
              ? '평촌 중앙공원 주변, 유동 인구를 잡아야 합니다.'
              : '인덕원역 상권, 막판 스퍼트입니다!'

  // 현재 지역 최대 경쟁 브랜드
  const topCompetitor = state.competitors
    .filter((c) => !c.isBoss && c.region === state.region)
    .sort((a, b) => b.marketShare - a.marketShare)[0]

  const isConquestMode = state.consecutiveHighShareDays > 0 && !state.conqueredRegions.includes(state.region)
  const isCurrentRegionConquered = state.conqueredRegions.includes(state.region)

  return (
    <GameLayout>
      <ScreenContainer>
        {/* 경쟁 경고 배너 */}
        {state.competitorWarnings.length > 0 && (
          <div className="mb-3 space-y-1">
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

        {/* 보스 최종전 알림 */}
        {state.isBossBattleUnlocked && !state.isBossDefeated && (
          <div className="mb-3 rounded-xl border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-xs font-semibold text-purple-300">
            ⚔️ 황회장과의 최종 결전이 시작됩니다!
          </div>
        )}

        {/* 상단 진행도 */}
        <header className="mb-4">
          <div className="mb-3 flex items-center justify-between rounded-2xl bg-game-card px-4 py-3">
            <div>
              <p className="text-xs text-game-muted">진행도</p>
              <p className="text-lg font-bold">
                DAY <span className="text-game-accent">{state.day}</span>
                <span className="text-sm font-normal text-game-muted"> / {TOTAL_DAYS}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-game-muted">
                {regionEmoji[state.region]} {regionPhase}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-game-gold">{growthStage}</p>
            </div>
          </div>
          <ProgressBar current={state.day} total={TOTAL_DAYS} label="생존 일수" />
        </header>

        {/* 가게 정보 */}
        <div className="mb-3 flex items-center gap-3 rounded-2xl bg-game-card px-4 py-3">
          <span className="text-3xl">{store.emoji}</span>
          <div className="flex-1">
            <p className="font-bold">{store.name}</p>
            <p className="text-xs text-game-muted">업그레이드 Lv.{state.upgradeLevel} · 가맹점 {state.franchiseCount}개</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-game-muted">브랜드 가치</p>
            <p className="text-sm font-bold text-game-gold">{state.brandValue}</p>
          </div>
        </div>

        {/* 주요 지표 5개 */}
        <div className="mb-3 grid grid-cols-5 gap-1.5">
          <StatChip label="현금" value={state.cash.toLocaleString()} color="text-game-gold" />
          <StatChip
            label="평판"
            value={`${state.reputation}`}
            color={state.reputation >= 60 ? 'text-game-success' : 'text-game-danger'}
          />
          <StatChip label="손님" value={`${state.customers}`} color="text-blue-300" />
          <StatChip
            label="스트레스"
            value={`${state.stress}`}
            color={state.stress >= 70 ? 'text-game-danger' : 'text-orange-300'}
          />
          <StatChip label="점유율" value={`${state.marketShare.toFixed(1)}%`} color="text-purple-300" />
        </div>

        {/* 경쟁 현황 */}
        <div className="mb-3 rounded-2xl bg-game-card p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold text-game-gold">경쟁 현황</p>
            <p className="text-xs text-game-muted">랭킹 #{state.ranking}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div>
              <p className="text-game-muted">내 점유율</p>
              <p className="font-bold text-purple-300">{state.marketShare.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-game-muted">{topCompetitor?.name ?? '경쟁자'}</p>
              <p className="font-bold text-red-300">{topCompetitor?.marketShare.toFixed(1) ?? '-'}%</p>
            </div>
            <div>
              <p className="text-game-muted">장악 지역</p>
              <p className="font-bold text-game-success">{state.conqueredRegions.length}/3</p>
            </div>
          </div>
          {isCurrentRegionConquered && (
            <p className="mt-2 text-center text-[10px] text-game-success">✅ {state.region} 장악 완료</p>
          )}
          {isConquestMode && (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-game-gold transition-all"
                style={{ width: `${(state.consecutiveHighShareDays / 3) * 100}%` }}
              />
            </div>
          )}
          {isConquestMode && (
            <p className="mt-1 text-center text-[10px] text-game-gold">
              장악전 진행 중 {state.consecutiveHighShareDays}/3일
            </p>
          )}
        </div>

        {/* 브리핑 */}
        <div className="mb-4 rounded-2xl border border-white/5 bg-white/5 p-3">
          <h3 className="mb-1 text-xs font-semibold text-game-gold">오늘의 브리핑</h3>
          <p className="text-xs leading-relaxed text-game-muted">{briefing}</p>
          <div className="mt-2 flex justify-between text-[10px] text-game-muted">
            <span>누적 매출: {formatMoney(state.revenue)}</span>
            <span>현금: {formatMoney(state.cash)}</span>
          </div>
        </div>

        <div className="mt-auto">
          <Button onClick={() => dispatch({ type: 'BEGIN_DAY' })}>오늘 영업 시작</Button>
        </div>
      </ScreenContainer>
    </GameLayout>
  )
}
