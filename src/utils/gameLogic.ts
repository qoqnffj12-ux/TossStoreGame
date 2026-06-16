import { gameEvents } from '../data/events'
import { initialCompetitors } from '../data/competitors'
import {
  BOSS_BATTLE_BRAND_VALUE,
  BOSS_BATTLE_CONQUERED_REGIONS,
  BOSS_BATTLE_DEFEATED_RIVALS,
  BRAND_STAGE_ANYANG,
  BRAND_STAGE_FRANCHISE,
  BRAND_STAGE_LEGEND_CAND,
  BRAND_STAGE_LOCAL,
  BRAND_STAGE_SPOT,
  CONQUEST_HIGH_SHARE_DAYS,
  ENDING_BRAND_ANYANG,
  ENDING_BRAND_FAMOUS_QUEUE,
  ENDING_BRAND_LEGEND_CAND,
  ENDING_BRAND_LOCAL_HIT,
  ENDING_BRAND_SURVIVAL,
  FRANCHISE_BRAND_BOOST_MIN,
  FRANCHISE_PER_BRAND_VALUE,
  HWANG_GROUP_TRIGGER_MARKET_SHARE,
  HWANG_GROUP_TRIGGER_REPUTATION,
  MAX_FRANCHISE_COUNT,
  MAX_MARKET_SHARE,
  MAX_REPUTATION,
  MAX_STRESS,
  MIN_REPUTATION,
  TOTAL_DAYS,
} from '../data/constants'
import type {
  CompetitorBrand,
  CompetitorRank,
  DayResult,
  EndingType,
  EventChoice,
  GameEvent,
  GameState,
  GrowthStage,
  Region,
  StatEffect,
  StoreType,
} from '../types/game'

// ── 초기 상태 ───────────────────────────────────────────────────

export function createInitialState(): GameState {
  return {
    screen: 'start',
    storeType: null,
    day: 1,
    cash: 500,
    revenue: 0,
    customers: 0,
    reputation: 50,
    placeScore: 50,
    stress: 20,
    marketShare: 5,
    region: '범계',
    upgradeLevel: 1,
    currentEvent: null,
    lastDayResult: null,
    history: [],
    endingType: null,
    recentEventIds: [],
    // 경쟁 시스템 초기값
    competitors: initialCompetitors.map((c) => ({ ...c })),
    competitorWarnings: [],
    conqueredRegions: [],
    brandValue: 0,
    franchiseCount: 0,
    ranking: 5,
    isBossBattleUnlocked: false,
    isBossDefeated: false,
    consecutiveHighShareDays: 0,
    defeatedRivalsCount: 0,
    hasReachedFranchiseEmpire: false,
  }
}

// ── 유틸 ────────────────────────────────────────────────────────

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function getRegionForDay(day: number): Region {
  if (day <= 10) return '범계'
  if (day <= 20) return '평촌'
  return '인덕원'
}

export function getUpgradeLevelForDay(day: number): number {
  if (day <= 10) return 1
  if (day <= 20) return 2
  return 3
}

// ── 이펙트 적용 ──────────────────────────────────────────────────

export function applyEffects(
  state: Pick<GameState, 'cash' | 'reputation' | 'stress' | 'customers' | 'marketShare'>,
  effects: StatEffect,
): Pick<GameState, 'cash' | 'reputation' | 'stress' | 'customers' | 'marketShare'> {
  return {
    cash: state.cash + (effects.cash ?? 0),
    reputation: clamp(state.reputation + (effects.reputation ?? 0), MIN_REPUTATION, MAX_REPUTATION),
    stress: clamp(state.stress + (effects.stress ?? 0), 0, MAX_STRESS),
    customers: clamp(state.customers + (effects.customers ?? 0), 0, 9999),
    marketShare: clamp(state.marketShare + (effects.marketShare ?? 0), 0, MAX_MARKET_SHARE),
  }
}

// ── 일일 매출/손님/비용 계산 ────────────────────────────────────

export function calculateDailyStats(
  store: StoreType,
  reputation: number,
  stress: number,
  placeScore: number,
  upgradeLevel: number,
  franchiseCount = 0,
  brandValue = 0,
): { revenue: number; customers: number; expenses: number } {
  const repMultiplier = 0.6 + reputation / 200
  const stressPenalty = stress > 70 ? 0.8 : stress > 50 ? 0.9 : 1
  const placeBonus = 0.8 + placeScore / 250
  const upgradeBonus = 1 + (upgradeLevel - 1) * 0.1
  const variance = 0.85 + Math.random() * 0.3
  const franchiseBonus = 1 + franchiseCount * 0.03
  const brandCustomerBonus = brandValue >= BRAND_STAGE_SPOT ? 1.1 : 1

  const rawCustomers = Math.round(
    store.baseCustomers * repMultiplier * stressPenalty * placeBonus * upgradeBonus * variance * brandCustomerBonus,
  )
  const rawRevenue = Math.round(
    store.baseRevenue * repMultiplier * stressPenalty * placeBonus * upgradeBonus * variance * franchiseBonus,
  )
  const expenses = Math.round(store.baseRevenue * 0.3)

  return { revenue: rawRevenue, customers: Math.max(0, rawCustomers), expenses }
}

// ── 브랜드 가치 일일 증가량 ─────────────────────────────────────

export function calculateDailyBrandValueGain(
  reputation: number,
  dailyRevenue: number,
  conqueredCount: number,
  franchiseCount = 0,
): number {
  const base = Math.floor(reputation / 10) + Math.floor(dailyRevenue / 100) + conqueredCount * 15
  const franchiseBoost = franchiseCount >= FRANCHISE_BRAND_BOOST_MIN ? Math.ceil(base * 0.1) : 0
  return base + franchiseBoost
}

export function calculateFranchiseCount(brandValue: number): number {
  return Math.min(MAX_FRANCHISE_COUNT, Math.floor(brandValue / FRANCHISE_PER_BRAND_VALUE))
}

// ── 경쟁 브랜드 행동 시뮬레이션 ────────────────────────────────

interface CompetitorActionTemplate {
  label: string
  shareGain: number
  playerShareLoss: number
  brandGain: number
  type: string
}

const COMPETITOR_ACTION_TEMPLATES: CompetitorActionTemplate[] = [
  { type: 'advertising', label: '대규모 광고를 집행했습니다', shareGain: 1.5, playerShareLoss: -1, brandGain: 10 },
  { type: 'discount-event', label: '대규모 할인 행사를 진행했습니다', shareGain: 2, playerShareLoss: -1.5, brandGain: 8 },
  { type: 'new-menu', label: '신메뉴를 출시했습니다', shareGain: 1, playerShareLoss: -0.5, brandGain: 5 },
  { type: 'review-event', label: '리뷰 이벤트를 진행했습니다', shareGain: 1, playerShareLoss: -0.8, brandGain: 6 },
  { type: 'store-expansion', label: '신규 매장을 오픈했습니다', shareGain: 2.5, playerShareLoss: -2, brandGain: 15 },
  { type: 'brand-promotion', label: '브랜드 홍보 캠페인을 시작했습니다', shareGain: 1.5, playerShareLoss: -1, brandGain: 12 },
  { type: 'franchise-recruit', label: '가맹점을 모집했습니다', shareGain: 1, playerShareLoss: -0.5, brandGain: 8 },
]

export function simulateCompetitorActions(state: GameState): {
  warnings: string[]
  updatedCompetitors: CompetitorBrand[]
  playerShareDelta: number
} {
  const warnings: string[] = []
  let playerShareDelta = 0
  const updatedCompetitors = state.competitors.map((c) => ({ ...c }))

  for (let i = 0; i < updatedCompetitors.length; i++) {
    const competitor = updatedCompetitors[i]

    // 보스는 day 10 이후부터, 지역 브랜드는 현재 지역만 활동
    if (competitor.isBoss && state.day < 10) continue
    if (!competitor.isBoss && competitor.region !== state.region) continue

    const roll = Math.random()
    if (roll > competitor.actionChance) continue

    const actionIdx = Math.floor(Math.random() * COMPETITOR_ACTION_TEMPLATES.length)
    const action = COMPETITOR_ACTION_TEMPLATES[actionIdx]

    warnings.push(`⚠️ ${competitor.name}이(가) ${action.label}.`)

    updatedCompetitors[i] = {
      ...competitor,
      marketShare: Math.min(90, competitor.marketShare + action.shareGain),
      brandValue: competitor.brandValue + action.brandGain,
      revenue: Math.round(competitor.revenue * 1.05),
      reviewCount: competitor.reviewCount + 1,
    }

    // 브랜드 800+ → 경쟁 행동 방어 확률 50% (피해량 절반)
    const defenseRoll = state.brandValue >= BRAND_STAGE_ANYANG && Math.random() < 0.5
    playerShareDelta += defenseRoll ? action.playerShareLoss * 0.5 : action.playerShareLoss
  }

  return { warnings, updatedCompetitors, playerShareDelta }
}

// ── 지역 장악 ────────────────────────────────────────────────────

export function checkConquest(
  currentRegion: Region,
  conqueredRegions: Region[],
  marketShare: number,
  consecutiveDays: number,
): boolean {
  if (conqueredRegions.includes(currentRegion)) return false
  return marketShare >= 100 || consecutiveDays >= CONQUEST_HIGH_SHARE_DAYS
}

// ── 황회장 최종전 해금 ───────────────────────────────────────────

export function checkBossBattleUnlock(state: GameState): boolean {
  if (state.isBossBattleUnlocked || state.isBossDefeated) return false
  return (
    state.brandValue >= BOSS_BATTLE_BRAND_VALUE &&
    state.conqueredRegions.length >= BOSS_BATTLE_CONQUERED_REGIONS &&
    state.defeatedRivalsCount >= BOSS_BATTLE_DEFEATED_RIVALS
  )
}

// ── 랭킹 계산 ────────────────────────────────────────────────────

export function calculateCompetitorRanking(
  playerMarketShare: number,
  playerBrandValue: number,
  competitors: CompetitorBrand[],
  region: Region,
): CompetitorRank[] {
  const playerScore = playerMarketShare * 3 + playerBrandValue / 10
  const regionCompetitors = competitors.filter((c) => c.isBoss || c.region === region)

  const all: { id: string; name: string; score: number }[] = [
    { id: 'player', name: '나', score: playerScore },
    ...regionCompetitors.map((c) => ({
      id: c.id,
      name: c.name,
      score: c.marketShare * 3 + c.brandValue / 10,
    })),
  ]

  all.sort((a, b) => b.score - a.score)

  return all.map((entry, idx) => ({ ...entry, rank: idx + 1 }))
}

export function getPlayerRanking(
  playerMarketShare: number,
  playerBrandValue: number,
  competitors: CompetitorBrand[],
  region: Region,
): number {
  const ranks = calculateCompetitorRanking(playerMarketShare, playerBrandValue, competitors, region)
  return ranks.find((r) => r.id === 'player')?.rank ?? ranks.length
}

// ── 황회장 최종전 4라운드 판정 ──────────────────────────────────

export function resolveBossBattle(state: GameState): boolean {
  const boss = state.competitors.find((c) => c.isBoss)
  if (!boss) return true

  let playerScore = 0
  // 1라운드: 브랜드 가치
  if (state.brandValue > boss.brandValue) playerScore++
  // 2라운드: 고객 만족도 (평판)
  if (state.reputation > 70) playerScore++  // 보스 고정 만족도 기준
  // 3라운드: 지역 점유율
  if (state.marketShare > boss.marketShare) playerScore++
  // 4라운드: 프랜차이즈 규모
  if (state.franchiseCount >= boss.franchiseCount) playerScore++

  return playerScore >= 2
}

// ── 이벤트 선택 ──────────────────────────────────────────────────

function isHwangGroupEligible(state: GameState): boolean {
  return (
    state.reputation >= HWANG_GROUP_TRIGGER_REPUTATION ||
    state.marketShare >= HWANG_GROUP_TRIGGER_MARKET_SHARE
  )
}

export function pickRandomEvent(state: GameState): GameEvent {
  // 보스 최종전 해금 시 강제 발동
  if (state.isBossBattleUnlocked && !state.isBossDefeated) {
    const bossEvent = gameEvents.find((e) => e.isBossFinalBattle)
    if (bossEvent) return bossEvent
  }

  const storeTypeId = state.storeType?.id
  const hwangEligible = isHwangGroupEligible(state)

  const eligible = gameEvents.filter((event) => {
    if (event.isBossFinalBattle) return false
    if (state.recentEventIds.includes(event.id)) return false
    if (event.storeTypes && storeTypeId && !event.storeTypes.includes(storeTypeId)) return false
    if (event.minDay && state.day < event.minDay) return false
    if (event.maxDay && state.day > event.maxDay) return false
    if (event.minReputation && state.reputation < event.minReputation) return false
    if (event.isHwangGroup && !hwangEligible) return false
    return true
  })

  const nonHwang = eligible.filter((e) => !e.isHwangGroup)
  const hwangEvents = eligible.filter((e) => e.isHwangGroup)

  let pool: GameEvent[]
  if (hwangEligible && hwangEvents.length > 0 && Math.random() < 0.3) {
    pool = hwangEvents
  } else {
    pool = nonHwang.length > 0 ? nonHwang : eligible.length > 0 ? eligible : gameEvents.filter((e) => !e.isBossFinalBattle)
  }

  const index = Math.floor(Math.random() * pool.length)
  return pool[index]
}

export function findChoice(event: GameEvent, choiceId: string): EventChoice | undefined {
  return event.choices.find((choice) => choice.id === choiceId)
}

// ── 엔딩 판정 ────────────────────────────────────────────────────

export function checkEnding(state: GameState): EndingType | null {
  if (state.cash <= 0 || state.reputation <= 0 || state.stress >= MAX_STRESS) return 'bankruptcy'
  if (state.day > TOTAL_DAYS) {
    if (state.isBossDefeated) return 'anyang-legend'
    const bv = state.brandValue
    if (bv < ENDING_BRAND_SURVIVAL) return 'survival'
    if (bv < ENDING_BRAND_LOCAL_HIT) return 'local-store'
    if (bv < ENDING_BRAND_FAMOUS_QUEUE) return 'local-hit'
    if (bv < ENDING_BRAND_ANYANG) return 'famous-queue'
    if (bv < ENDING_BRAND_LEGEND_CAND) return 'anyang-brand'
    return 'legend-candidate'
  }
  return null
}

// ── 성장 단계 ────────────────────────────────────────────────────

export function getGrowthStage(state: GameState): GrowthStage {
  const bv = state.brandValue
  if (bv < BRAND_STAGE_LOCAL) return '새내기 사장'
  if (bv < BRAND_STAGE_SPOT) return '동네 가게'
  if (bv < BRAND_STAGE_FRANCHISE) return '단골 가게'
  if (bv < BRAND_STAGE_ANYANG) return '동네 맛집'
  if (bv < BRAND_STAGE_LEGEND_CAND) return '줄 서는 맛집'
  return '지역 명소'
}

// ── 엔딩 정보 ────────────────────────────────────────────────────

export function getEndingInfo(
  ending: EndingType,
  storeName: string,
): { emoji: string; title: string; description: string; color: string } {
  switch (ending) {
    case 'bankruptcy':
      return {
        emoji: '💸',
        title: '폐업',
        description: `${storeName}의 문을 닫게 됐습니다. 안양에서의 도전은 여기서 끝났어요. 다음엔 더 잘할 수 있을 거예요!`,
        color: 'text-game-danger',
      }
    case 'survival':
      return {
        emoji: '😮‍💨',
        title: '겨우 생존',
        description: `30일 동안 아슬아슬하게 버텼습니다. 폐업은 피했지만 범계 골목에서 살아남기가 쉽지 않네요.`,
        color: 'text-orange-400',
      }
    case 'local-store':
      return {
        emoji: '🏪',
        title: '동네 가게',
        description: `${storeName}은 이제 동네 사람들이 가끔 들리는 가게가 됐습니다. 꾸준함이 빛을 발했어요!`,
        color: 'text-game-muted',
      }
    case 'local-hit':
      return {
        emoji: '🌟',
        title: '동네 맛집',
        description: `안양 사람들이 주변 지인에게 추천하는 맛집이 됐습니다. 범계·평촌·인덕원에 소문이 자자해요!`,
        color: 'text-game-success',
      }
    case 'famous-queue':
      return {
        emoji: '🎯',
        title: '줄 서는 맛집',
        description: `주말이면 줄이 생기는 인기 맛집! 안양 곳곳에서 손님이 찾아옵니다. 대단해요!`,
        color: 'text-blue-400',
      }
    case 'anyang-brand':
      return {
        emoji: '👑',
        title: '안양 대표 브랜드',
        description: `안양시민이라면 누구나 아는 브랜드가 됐습니다! 황회장 그룹도 긴장시킨 ${storeName}.`,
        color: 'text-game-gold',
      }
    case 'legend-candidate':
      return {
        emoji: '⭐',
        title: '전설 후보',
        description: `${storeName}은 황회장 그룹도 두려워할 브랜드로 성장했습니다. 전설의 문턱에 도달했습니다.`,
        color: 'text-yellow-400',
      }
    case 'anyang-legend':
      return {
        emoji: '🏆',
        title: '전설의 프랜차이즈',
        description: `${storeName}은 황회장 그룹을 꺾고 안양을 평정했습니다! 당신은 진짜 사장님!`,
        color: 'text-purple-400',
      }
  }
}

// ── 포맷 ─────────────────────────────────────────────────────────

export function formatMoney(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`
}

export function buildDayResult(
  day: number,
  revenue: number,
  expenses: number,
  customers: number,
  eventTitle?: string,
  choiceLabel?: string,
): DayResult {
  return { day, revenue, expenses, customers, netChange: revenue - expenses, eventTitle, choiceLabel }
}
