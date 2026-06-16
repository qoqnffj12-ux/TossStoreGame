export type GameScreen =
  | 'start'
  | 'store-selection'
  | 'day-progress'
  | 'event'
  | 'result'
  | 'ending'

export type StoreTypeId = 'cafe' | 'bunsik' | 'chicken' | 'gogi' | 'bar' | 'bakery'

export type Region = '범계' | '평촌' | '인덕원'

export type EndingType =
  | 'bankruptcy'
  | 'survival'
  | 'local-store'
  | 'local-hit'
  | 'famous-queue'
  | 'anyang-brand'
  | 'legend-candidate'
  | 'anyang-legend'

export type GrowthStage =
  | '새내기 사장'
  | '동네 가게'
  | '단골 가게'
  | '동네 맛집'
  | '줄 서는 맛집'
  | '지역 명소'

export type CompetitorActionType =
  | 'advertising'
  | 'discount-event'
  | 'new-menu'
  | 'review-event'
  | 'store-expansion'
  | 'brand-promotion'
  | 'franchise-recruit'

export interface CompetitorBrand {
  id: string
  name: string
  region: Region
  marketShare: number
  brandValue: number
  revenue: number
  reviewCount: number
  franchiseCount: number
  isBoss: boolean
  actionChance: number
}

export interface CompetitorRank {
  id: string
  name: string
  score: number
  rank: number
}

export interface StoreType {
  id: StoreTypeId
  name: string
  emoji: string
  description: string
  baseRevenue: number
  baseCustomers: number
  difficulty: '쉬움' | '보통' | '어려움'
}

export interface StatEffect {
  cash?: number
  reputation?: number
  stress?: number
  customers?: number
  marketShare?: number
}

export interface EventChoice {
  id: string
  label: string
  description: string
  effects: StatEffect
}

export interface GameEvent {
  id: string
  title: string
  description: string
  emoji: string
  storeTypes?: StoreTypeId[]
  minDay?: number
  maxDay?: number
  minReputation?: number
  isHwangGroup?: boolean
  isBossFinalBattle?: boolean
  choices: EventChoice[]
}

export interface DayResult {
  day: number
  revenue: number
  expenses: number
  customers: number
  netChange: number
  eventTitle?: string
  choiceLabel?: string
}

export interface GameState {
  screen: GameScreen
  storeType: StoreType | null
  day: number
  cash: number
  revenue: number
  customers: number
  reputation: number
  placeScore: number
  stress: number
  marketShare: number
  region: Region
  upgradeLevel: number
  currentEvent: GameEvent | null
  lastDayResult: DayResult | null
  history: DayResult[]
  endingType: EndingType | null
  recentEventIds: string[]
  // 경쟁 시스템
  competitors: CompetitorBrand[]
  competitorWarnings: string[]
  conqueredRegions: Region[]
  brandValue: number
  franchiseCount: number
  ranking: number
  isBossBattleUnlocked: boolean
  isBossDefeated: boolean
  consecutiveHighShareDays: number
  defeatedRivalsCount: number
  hasReachedFranchiseEmpire: boolean
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'SELECT_STORE'; store: StoreType }
  | { type: 'BEGIN_DAY' }
  | { type: 'RESOLVE_EVENT'; choiceId: string }
  | { type: 'CONTINUE_FROM_RESULT' }
  | { type: 'RESTART' }
