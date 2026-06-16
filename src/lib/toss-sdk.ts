/**
 * 앱인토스 SDK 브릿지
 * ─────────────────────────────────────────────────────────────
 * 토스 앱 내부에서는 window.TossSDK (또는 window.Bedrock) 를 통해 네이티브 함수 호출.
 * 브라우저(개발/미리보기)에서는 모든 함수가 mock으로 fallback.
 *
 * 사용법:
 *   import { sdk } from '@/lib/toss-sdk'
 *   const userId = await sdk.login()
 *   await sdk.submitScore(userId, score)
 */

// ── 환경 감지 ──────────────────────────────────────────────────
const isTossApp = (): boolean => {
  try {
    return (
      typeof window !== 'undefined' &&
      // 토스 앱 내부 webview 판별
      (window.navigator.userAgent.includes('TossApp') ||
        typeof (window as any).TossSDK !== 'undefined' ||
        typeof (window as any).Bedrock !== 'undefined')
    )
  } catch {
    return false
  }
}

// ── 네이티브 SDK 타입 (토스 앱 주입) ──────────────────────────
interface NativeSDK {
  getUserKeyForGame?: () => Promise<string>
  submitGameCenterLeaderBoardScore?: (params: {
    leaderBoardId: string
    score: number
    userKey: string
  }) => Promise<void>
  getSafeArea?: () => Promise<{
    top: number
    bottom: number
    left: number
    right: number
  }>
  setItem?: (key: string, value: string) => Promise<void>
  getItem?: (key: string) => Promise<string | null>
  removeItem?: (key: string) => Promise<void>
  logEvent?: (eventName: string, params?: Record<string, unknown>) => void
  showRewardAd?: () => Promise<{ watched: boolean }>
  generateHapticFeedback?: (type: 'light' | 'medium' | 'heavy' | 'success' | 'error') => void
  setScreenAwakeMode?: (awake: boolean) => void
  grantPromotionRewardForGame?: (params: {
    userKey: string
    rewardKey: string
  }) => Promise<{ success: boolean }>
}

function getNativeSDK(): NativeSDK {
  return (window as any).TossSDK ?? (window as any).Bedrock ?? {}
}

// ── LEADERBOARD ID (앱인토스 콘솔에서 발급받은 값으로 교체) ──
const LEADERBOARD_ID = 'closure_avoid_30days_brand_value'

// ── Mock 로그 ──────────────────────────────────────────────────
function devLog(fn: string, ...args: unknown[]) {
  if (import.meta.env.DEV) {
    console.log(`[TossSDK:mock] ${fn}`, ...args)
  }
}

// ── SDK 모듈 ──────────────────────────────────────────────────

/**
 * 1. 게임 로그인 — 유저 식별자(hash) 발급
 * 리더보드, 프로모션 포인트 지급의 기반이 되는 함수
 */
async function login(): Promise<string> {
  if (isTossApp()) {
    try {
      const native = getNativeSDK()
      const userKey = await native.getUserKeyForGame?.()
      return userKey ?? 'unknown'
    } catch (e) {
      console.error('[TossSDK] login failed', e)
      return 'unknown'
    }
  }
  devLog('login', '→ mock-user-hash-1234')
  return 'mock-user-hash-1234'
}

/**
 * 2. 리더보드 점수 제출
 * score: 브랜드 가치 (BrandValue) 를 점수로 활용
 */
async function submitScore(userKey: string, score: number): Promise<void> {
  if (isTossApp()) {
    try {
      const native = getNativeSDK()
      await native.submitGameCenterLeaderBoardScore?.({
        leaderBoardId: LEADERBOARD_ID,
        score,
        userKey,
      })
    } catch (e) {
      console.error('[TossSDK] submitScore failed', e)
    }
    return
  }
  devLog('submitScore', { userKey, score })
}

/**
 * 3. Safe Area 여백 반환
 * 노치/펀치홀/하단 홈 인디케이터 대응 — 심사 필수 항목
 */
async function getSafeArea(): Promise<{
  top: number
  bottom: number
  left: number
  right: number
}> {
  if (isTossApp()) {
    try {
      const native = getNativeSDK()
      const area = await native.getSafeArea?.()
      return area ?? { top: 0, bottom: 0, left: 0, right: 0 }
    } catch {
      return { top: 0, bottom: 0, left: 0, right: 0 }
    }
  }
  devLog('getSafeArea', '→ mock {top:44, bottom:34}')
  return { top: 44, bottom: 34, left: 0, right: 0 }
}

/**
 * 4. 네이티브 저장소
 * localStorage 대신 사용 — 앱 종료/기기 변경에도 데이터 유지
 */
const storage = {
  async set(key: string, value: unknown): Promise<void> {
    const str = JSON.stringify(value)
    if (isTossApp()) {
      try {
        await getNativeSDK().setItem?.(key, str)
        return
      } catch (e) {
        console.error('[TossSDK] storage.set failed', e)
      }
    }
    try { localStorage.setItem(key, str) } catch {}
    devLog('storage.set', key, value)
  },

  async get<T = unknown>(key: string): Promise<T | null> {
    if (isTossApp()) {
      try {
        const raw = await getNativeSDK().getItem?.(key)
        return raw ? (JSON.parse(raw) as T) : null
      } catch {
        return null
      }
    }
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : null
    } catch { return null }
  },

  async remove(key: string): Promise<void> {
    if (isTossApp()) {
      try { await getNativeSDK().removeItem?.(key) } catch {}
      return
    }
    try { localStorage.removeItem(key) } catch {}
  },
}

/**
 * 5. 사용자 행동 기록 (analytics)
 * 이탈 스테이지, 엔딩 분포 등 수집 → 개선 방향 도출
 */
function logEvent(eventName: string, params?: Record<string, unknown>): void {
  if (isTossApp()) {
    try { getNativeSDK().logEvent?.(eventName, params) } catch {}
    return
  }
  devLog('logEvent', eventName, params)
}

/**
 * 6. 리워드 광고 (수익화)
 * 광고 시청 → 스트레스 -10 보상 구조로 활용
 * 반환값: { watched: true } = 광고 완주 / { watched: false } = 취소
 */
async function showRewardAd(): Promise<{ watched: boolean }> {
  if (isTossApp()) {
    try {
      const result = await getNativeSDK().showRewardAd?.()
      return result ?? { watched: false }
    } catch {
      return { watched: false }
    }
  }
  devLog('showRewardAd', '→ mock { watched: true }')
  // 개발 환경에서는 항상 시청 완료로 처리
  return new Promise((resolve) =>
    setTimeout(() => resolve({ watched: true }), 800)
  )
}

/**
 * 7. 햅틱 진동 (UX 강화)
 * 이벤트 선택, 스탬프 적립, 엔딩 등 주요 순간에 호출
 */
function haptic(type: 'light' | 'medium' | 'heavy' | 'success' | 'error' = 'light'): void {
  if (isTossApp()) {
    try { getNativeSDK().generateHapticFeedback?.(type) } catch {}
    return
  }
  devLog('haptic', type)
}

/**
 * 8. 화면 항상 켜짐 설정
 * 이벤트 선택 화면 등 입력 대기 구간에서 꺼짐 방지
 */
function setScreenAwake(awake: boolean): void {
  if (isTossApp()) {
    try { getNativeSDK().setScreenAwakeMode?.(awake) } catch {}
    return
  }
  devLog('setScreenAwake', awake)
}

// ── 게임 전용 분석 이벤트 상수 ────────────────────────────────
export const ANALYTICS = {
  GAME_START:         'game_start',
  STORE_SELECTED:     'store_selected',
  EVENT_CHOICE:       'event_choice',
  BOSS_BATTLE_START:  'boss_battle_start',
  BOSS_BATTLE_WIN:    'boss_battle_win',
  BOSS_BATTLE_LOSE:   'boss_battle_lose',
  ENDING_REACHED:     'ending_reached',
  REWARD_AD_SHOWN:    'reward_ad_shown',
  REWARD_AD_WATCHED:  'reward_ad_watched',
  DAY_COMPLETED:      'day_completed',
  REGION_CONQUERED:   'region_conquered',
} as const

// ── 통합 export ────────────────────────────────────────────────
export const sdk = {
  login,
  submitScore,
  getSafeArea,
  storage,
  logEvent,
  showRewardAd,
  haptic,
  setScreenAwake,
  isTossApp,
}
