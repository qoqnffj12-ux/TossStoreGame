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

// ── 캐릭터 시스템 ─────────────────────────────────────────────

/**
 * 이벤트에 등장하는 캐릭터 ID
 * 에셋 파일명과 1:1 매핑됨 → /src/assets/characters/{id}.png
 */
export type CharacterId =
  | 'player'        // 플레이어(사장) — 기본 화자
  | 'hwang'         // 황회장 — 보스/최종 결전
  | 'staff'         // 알바생 — 직원 관련 이벤트
  | 'influencer'    // 지역 인플루언서 — SNS/유튜버 이벤트
  | 'regular'       // 단골손님 — 단골 관련 이벤트
  | 'inspector'     // 위생 점검관 — 위생 점검 이벤트
  | 'rival'         // 경쟁사 사장 — 경쟁/가격전쟁 이벤트
  | 'tax-officer'   // 세무서 직원 — 세금 이벤트
  | 'hwang-staff'   // 황회장 그룹 직원 — 스카우트 이벤트

/** 캐릭터 감정 상태 — 이미지 variant 결정에 사용 */
export type CharacterEmotion =
  | 'normal'    // 기본
  | 'happy'     // 긍정/환영
  | 'angry'     // 위협/압박
  | 'sad'       // 안타까움
  | 'surprised' // 놀람
  | 'confident' // 자신감/도발

/** 이벤트 화면에 등장하는 캐릭터 정보 */
export interface EventCharacter {
  id: CharacterId
  /** 말풍선에 표시되는 이름 */
  name: string
  /** 기본 감정 (선택지 선택 전) */
  emotion: CharacterEmotion
  /** 말풍선 대사 — description 대신 캐릭터 입으로 직접 말함 */
  dialogue: string
}

// ── 기존 타입 ─────────────────────────────────────────────────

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
  /** 이벤트 등장 캐릭터 — 없으면 캐릭터 없이 기존 카드 UI로 표시 */
  character?: EventCharacter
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
  | { type: 'REWARD_AD_BONUS' }
