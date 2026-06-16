import { TOTAL_DAYS } from '../../data/constants'
import { useGameDispatch, useGameState } from '../../context/GameContext'
import { formatMoney, getGrowthStage } from '../../utils/gameLogic'
import { Button } from '../ui/Button'
import { ProgressBar } from '../ui/ProgressBar'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'
import type { CharacterId } from '../../types/game'
import { useRewardAd } from '../../lib/useTossSDK'

// ── 지역 이모지 ─────────────────────────────────────────────
const regionEmoji: Record<string, string> = { 범계: '🗺️', 평촌: '🏙️', 인덕원: '🌆' }

// ── StatChip ────────────────────────────────────────────────
function StatChip({
  label,
  value,
  color = 'text-white',
  warning = false,
}: {
  label: string
  value: string
  color?: string
  warning?: boolean
}) {
  return (
    <div className={`flex flex-col items-center rounded-xl px-2 py-2 transition-all ${
      warning ? 'bg-game-danger/15 ring-1 ring-game-danger/30' : 'bg-game-card'
    }`}>
      <span className="text-[10px] text-game-muted">{label}</span>
      <span className={`mt-0.5 text-sm font-bold ${color}`}>{value}</span>
    </div>
  )
}

// ── 리워드 광고 버튼 ────────────────────────────────────────
function RewardAdButton({ stress }: { stress: number }) {
  const dispatch = useGameDispatch()
  const { canWatch, adCount, maxCount, loading, watchAd } = useRewardAd()

  // 스트레스 낮으면 굳이 광고 버튼 노출 안 함
  if (stress < 30) return null

  return (
    <button
      type="button"
      disabled={!canWatch || loading}
      onClick={() =>
        watchAd(() => dispatch({ type: 'REWARD_AD_BONUS' }))
      }
      className={`w-full rounded-2xl border py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
        canWatch && !loading
          ? 'border-game-gold/30 bg-game-gold/10 text-game-gold hover:bg-game-gold/15'
          : 'border-white/5 bg-white/5 text-game-muted cursor-not-allowed'
      }`}
    >
      {loading ? (
        '광고 로딩 중...'
      ) : canWatch ? (
        <>📺 광고 보고 스트레스 -10 <span className="opacity-60">({adCount}/{maxCount})</span></>
      ) : (
        `오늘 광고 한도 초과 (${maxCount}/${maxCount})`
      )}
    </button>
  )
}

// ── 사장 캐릭터 브리핑 컴포넌트 ─────────────────────────────
function PlayerBriefing({
  day,
  region,
  stress,
  reputation,
  brandValue,
}: {
  day: number
  region: string
  stress: number
  reputation: number
  brandValue: number
}) {
  // 상태 기반 캐릭터 감정 결정
  const emotion: string =
    stress >= 80 ? 'angry' :
    stress >= 60 ? 'sad' :
    reputation >= 70 && brandValue >= 300 ? 'confident' :
    reputation >= 60 ? 'happy' :
    'normal'

  const characterId: CharacterId = 'player'

  // 날짜/지역/상태별 브리핑 대사
  const dialogue = (() => {
    if (stress >= 80) return '너무 지쳤어... 이러다 쓰러지겠는데. 오늘도 버텨야지.'
    if (reputation <= 20) return '평판이 바닥이야. 오늘 뭔가 확 바꾸지 않으면 폐업이다.'
    if (day === 1) return '오늘이 첫날이야. 범계에서 500원으로 시작해보자. 잘 할 수 있어.'
    if (day === 11) return '평촌으로 넘어왔어. 여기는 경쟁이 더 셔. 정신 바짝 차리자.'
    if (day === 21) return '인덕원, 마지막 구역이야. 여기서 황회장을 잡아야 해.'
    if (day >= 28) return `DAY ${day}. 거의 다 왔어. 끝까지 포기하지 말자.`
    if (brandValue >= 700) return '황회장 그룹이 긴장하기 시작했어. 이 기세로 밀어붙이자.'
    if (brandValue >= 400) return '브랜드 가치가 올라가고 있어. 입소문이 퍼지는 게 느껴져.'
    if (region === '범계') return '범계 골목 장사, 오늘도 파이팅!'
    if (region === '평촌') return '평촌 중앙공원 주변, 유동 인구를 잡아야 해.'
    return '인덕원역 상권, 막판 스퍼트야!'
  })()

  return (
    <div className="mb-3 flex items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-3">
      {/* 캐릭터 아바타 */}
      <div className="relative flex-shrink-0">
        <div
          className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-game-card"
          style={{
            backgroundImage: `url(/assets/characters/${characterId}_${emotion}.svg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <span className="text-2xl" style={{ opacity: 0 }}>
            {emotion === 'angry' ? '😤' :
             emotion === 'sad' ? '😔' :
             emotion === 'confident' ? '😎' :
             emotion === 'happy' ? '😊' : '🧑‍🍳'}
          </span>
        </div>
        {/* 감정 인디케이터 */}
        <div className={`absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-game-surface ${
          emotion === 'angry' ? 'bg-game-danger' :
          emotion === 'sad' ? 'bg-blue-400' :
          emotion === 'confident' ? 'bg-purple-400' :
          emotion === 'happy' ? 'bg-game-success' :
          'bg-white/30'
        }`} />
      </div>

      {/* 말풍선 */}
      <div className="flex-1">
        <div className="mb-1 flex items-center gap-1.5">
          <p className="text-xs font-semibold text-game-gold">나 (사장)</p>
          <span className="text-[10px] text-game-muted">DAY {day} 브리핑</span>
        </div>
        <p className="text-xs leading-relaxed text-white/90">{dialogue}</p>
        <div className="mt-2 flex justify-between text-[10px] text-game-muted">
          <span>누적 매출: {formatMoney(0)}</span>
        </div>
      </div>
    </div>
  )
}

// ── 황회장 위협 배너 ─────────────────────────────────────────
function HwangThreatBanner({ isBossBattleUnlocked, isBossDefeated }: {
  isBossBattleUnlocked: boolean
  isBossDefeated: boolean
}) {
  if (!isBossBattleUnlocked || isBossDefeated) return null
  return (
    <div className="mb-3 flex items-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/10 px-3 py-2">
      {/* 황회장 미니 아바타 */}
      <div
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-purple-500/30 bg-purple-900/40"
        style={{
          backgroundImage: 'url(/assets/characters/hwang_angry.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <span style={{ opacity: 0 }}>👴</span>
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold text-purple-300">황회장</p>
        <p className="text-[10px] text-purple-400/80">
          "이제 결판을 내야 할 때가 왔소. 각오는 됐겠지?"
        </p>
      </div>
      <span className="text-lg">⚔️</span>
    </div>
  )
}

// ── 메인 DayProgressScreen ───────────────────────────────────
export function DayProgressScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const store = state.storeType!
  const growthStage = getGrowthStage(state)

  const regionPhase =
    state.day <= 10 ? '1구역 · 범계' : state.day <= 20 ? '2구역 · 평촌' : '3구역 · 인덕원'

  const topCompetitor = state.competitors
    .filter((c) => !c.isBoss && c.region === state.region)
    .sort((a, b) => b.marketShare - a.marketShare)[0]

  const isConquestMode =
    state.consecutiveHighShareDays > 0 && !state.conqueredRegions.includes(state.region)
  const isCurrentRegionConquered = state.conqueredRegions.includes(state.region)

  // 위험 수치 판단
  const isCashLow = state.cash <= 200
  const isStressHigh = state.stress >= 70
  const isReputationLow = state.reputation <= 25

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

        {/* 황회장 위협 배너 */}
        <HwangThreatBanner
          isBossBattleUnlocked={state.isBossBattleUnlocked}
          isBossDefeated={state.isBossDefeated}
        />

        {/* 상단 진행도 */}
        <header className="mb-3">
          <div className="mb-2.5 flex items-center justify-between rounded-2xl bg-game-card px-4 py-3">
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
            <p className="text-xs text-game-muted">
              업그레이드 Lv.{state.upgradeLevel} · 가맹점 {state.franchiseCount}개
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-game-muted">브랜드 가치</p>
            <p className="text-sm font-bold text-game-gold">{state.brandValue}</p>
          </div>
        </div>

        {/* 주요 지표 5개 — 위험 수치 강조 */}
        <div className="mb-3 grid grid-cols-5 gap-1.5">
          <StatChip
            label="현금"
            value={state.cash.toLocaleString()}
            color={isCashLow ? 'text-game-danger' : 'text-game-gold'}
            warning={isCashLow}
          />
          <StatChip
            label="평판"
            value={`${state.reputation}`}
            color={isReputationLow ? 'text-game-danger' : state.reputation >= 60 ? 'text-game-success' : 'text-white'}
            warning={isReputationLow}
          />
          <StatChip label="손님" value={`${state.customers}`} color="text-blue-300" />
          <StatChip
            label="스트레스"
            value={`${state.stress}`}
            color={isStressHigh ? 'text-game-danger' : 'text-orange-300'}
            warning={isStressHigh}
          />
          <StatChip
            label="점유율"
            value={`${state.marketShare.toFixed(1)}%`}
            color="text-purple-300"
          />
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
              <p className="font-bold text-red-300">
                {topCompetitor?.marketShare.toFixed(1) ?? '-'}%
              </p>
            </div>
            <div>
              <p className="text-game-muted">장악 지역</p>
              <p className="font-bold text-game-success">{state.conqueredRegions.length}/3</p>
            </div>
          </div>
          {isCurrentRegionConquered && (
            <p className="mt-2 text-center text-[10px] text-game-success">
              ✅ {state.region} 장악 완료
            </p>
          )}
          {isConquestMode && (
            <>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-game-gold transition-all"
                  style={{ width: `${(state.consecutiveHighShareDays / 3) * 100}%` }}
                />
              </div>
              <p className="mt-1 text-center text-[10px] text-game-gold">
                장악전 진행 중 {state.consecutiveHighShareDays}/3일
              </p>
            </>
          )}
        </div>

        {/* 사장 캐릭터 브리핑 */}
        <PlayerBriefing
          day={state.day}
          region={state.region}
          stress={state.stress}
          reputation={state.reputation}
          brandValue={state.brandValue}
        />

        {/* 리워드 광고 + 영업 시작 버튼 */}
        <div className="mt-auto space-y-2">
          <RewardAdButton stress={state.stress} />
          <Button onClick={() => dispatch({ type: 'BEGIN_DAY' })}>오늘 영업 시작</Button>
        </div>
      </ScreenContainer>
    </GameLayout>
  )
}
