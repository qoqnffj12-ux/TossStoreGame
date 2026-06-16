export const TOTAL_DAYS = 30
export const MAX_STRESS = 100
export const MIN_REPUTATION = 0
export const MAX_REPUTATION = 100
export const MAX_MARKET_SHARE = 100

// 황회장 그룹 이벤트 발동 조건
export const HWANG_GROUP_TRIGGER_REPUTATION = 65
export const HWANG_GROUP_TRIGGER_MARKET_SHARE = 25

// 지역별 일수 범위
export const REGION_RANGES = {
  범계: { min: 1, max: 10 },
  평촌: { min: 11, max: 20 },
  인덕원: { min: 21, max: 30 },
} as const

// 지역 장악전 조건
export const CONQUEST_HIGH_SHARE_THRESHOLD = 40  // MVP: 40% (정식: 75%)
export const CONQUEST_HIGH_SHARE_DAYS = 3

// 황회장 최종전 해금 조건 (MVP 임시값)
export const BOSS_BATTLE_CONQUERED_REGIONS = 2   // MVP: 2지역 (정식: 5지역)
export const BOSS_BATTLE_BRAND_VALUE = 700         // 높은 BV 달성 후 해금
export const BOSS_BATTLE_DEFEATED_RIVALS = 2      // MVP: 2개 (정식: 3개)

// 브랜드 가치 → 가맹점 수 변환
export const FRANCHISE_PER_BRAND_VALUE = 50
export const MAX_FRANCHISE_COUNT = 10

// 브랜드 단계 임계값
export const BRAND_STAGE_LOCAL       = 100   // 동네 브랜드
export const BRAND_STAGE_SPOT        = 300   // 지역 명소
export const BRAND_STAGE_FRANCHISE   = 500   // 프랜차이즈 브랜드
export const BRAND_STAGE_ANYANG      = 800   // 안양 대표 브랜드
export const BRAND_STAGE_LEGEND_CAND = 900   // 전설 후보

// 가맹점 효과 임계값
export const FRANCHISE_BRAND_BOOST_MIN = 3   // 브랜드 가치 증가량 +10%
export const FRANCHISE_SHARE_BOOST_MIN = 5   // 점유율 증가량 +10%
export const FRANCHISE_EMPIRE_COUNT    = 10  // 브랜드 제국 완성

// 엔딩 판정 기준 (브랜드 가치)
export const ENDING_BRAND_SURVIVAL      = 100
export const ENDING_BRAND_LOCAL_HIT     = 300
export const ENDING_BRAND_FAMOUS_QUEUE  = 500
export const ENDING_BRAND_ANYANG        = 800
export const ENDING_BRAND_LEGEND_CAND   = 900
