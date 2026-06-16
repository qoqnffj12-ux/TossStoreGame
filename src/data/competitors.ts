import type { CompetitorBrand } from '../types/game'

export const initialCompetitors: CompetitorBrand[] = [
  // ── 범계 지역 ─────────────────────────────────────────────
  {
    id: 'beomgye-food',
    name: '범계푸드',
    region: '범계',
    marketShare: 28,
    brandValue: 180,
    revenue: 8000,
    reviewCount: 145,
    franchiseCount: 3,
    isBoss: false,
    actionChance: 0.3,   // 대표 경쟁 브랜드
  },
  {
    id: 'geumjeong-food',
    name: '금정푸드',
    region: '범계',
    marketShare: 15,
    brandValue: 90,
    revenue: 4000,
    reviewCount: 60,
    franchiseCount: 1,
    isBoss: false,
    actionChance: 0.2,   // 일반 경쟁 브랜드
  },
  // ── 평촌 지역 ─────────────────────────────────────────────
  {
    id: 'pyeongchon-dining',
    name: '평촌다이닝',
    region: '평촌',
    marketShare: 32,
    brandValue: 220,
    revenue: 10000,
    reviewCount: 190,
    franchiseCount: 4,
    isBoss: false,
    actionChance: 0.3,
  },
  {
    id: 'myeonghak-store',
    name: '명학스토어',
    region: '평촌',
    marketShare: 18,
    brandValue: 110,
    revenue: 5000,
    reviewCount: 75,
    franchiseCount: 2,
    isBoss: false,
    actionChance: 0.2,
  },
  // ── 인덕원 지역 ───────────────────────────────────────────
  {
    id: 'indeoking-kitchen',
    name: '인덕원키친',
    region: '인덕원',
    marketShare: 38,
    brandValue: 280,
    revenue: 12000,
    reviewCount: 240,
    franchiseCount: 5,
    isBoss: false,
    actionChance: 0.3,
  },
  {
    id: 'ilbonga-group',
    name: '일번가그룹',
    region: '인덕원',
    marketShare: 22,
    brandValue: 150,
    revenue: 7000,
    reviewCount: 100,
    franchiseCount: 2,
    isBoss: false,
    actionChance: 0.2,
  },
  // ── 최종 보스 ─────────────────────────────────────────────
  {
    id: 'hwang-group',
    name: '황회장 그룹',
    region: '인덕원',   // 마지막 지역에 배치, isBoss 플래그로 판별
    marketShare: 45,
    brandValue: 400,
    revenue: 50000,
    reviewCount: 2000,
    franchiseCount: 8,
    isBoss: true,
    actionChance: 0.5,
  },
]
