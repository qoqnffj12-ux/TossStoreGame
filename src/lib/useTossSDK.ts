/**
 * useTossSDK — 게임 컨텍스트와 SDK를 연결하는 훅
 * ─────────────────────────────────────────────────────────────
 * 사용 위치:
 *   - App.tsx: 최초 로그인 + Safe Area 적용
 *   - EventScreen: 선택 시 햅틱 + 행동 기록
 *   - ResultScreen: Day 완료 기록
 *   - EndingScreen: 엔딩 도달 기록 + 리더보드 점수 제출
 *   - DayProgressScreen: 리워드 광고 버튼
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { sdk, ANALYTICS } from './toss-sdk'
import type { EndingType, StoreTypeId } from '../types/game'

// ── 1. 앱 초기화 훅 (App.tsx에서 1회 호출) ──────────────────
export function useTossInit() {
  const [userKey, setUserKey] = useState<string | null>(null)
  const [safeArea, setSafeArea] = useState({ top: 0, bottom: 0, left: 0, right: 0 })

  useEffect(() => {
    async function init() {
      // 유저 로그인
      const key = await sdk.login()
      setUserKey(key)

      // Safe Area 적용
      const area = await sdk.getSafeArea()
      setSafeArea(area)

      // CSS 변수로 Safe Area 주입 (GameLayout에서 env() fallback과 병행)
      document.documentElement.style.setProperty('--safe-top', `${area.top}px`)
      document.documentElement.style.setProperty('--safe-bottom', `${area.bottom}px`)

      // 화면 꺼짐 방지 — 게임 중 항상 켜짐
      sdk.setScreenAwake(true)

      sdk.logEvent(ANALYTICS.GAME_START)
    }
    init()

    return () => {
      // 언마운트 시 화면 켜짐 해제
      sdk.setScreenAwake(false)
    }
  }, [])

  return { userKey, safeArea }
}

// ── 2. 게임 시작 기록 ────────────────────────────────────────
export function useGameStartLogger() {
  return useCallback((storeTypeId: StoreTypeId) => {
    sdk.logEvent(ANALYTICS.STORE_SELECTED, { store: storeTypeId })
    sdk.haptic('medium')
  }, [])
}

// ── 3. 이벤트 선택 기록 + 햅틱 ──────────────────────────────
export function useEventChoiceLogger() {
  return useCallback((eventId: string, choiceId: string) => {
    sdk.logEvent(ANALYTICS.EVENT_CHOICE, { eventId, choiceId })
    sdk.haptic('light')
  }, [])
}

// ── 4. Day 완료 기록 ─────────────────────────────────────────
export function useDayCompletedLogger() {
  return useCallback((day: number, brandValue: number, cash: number) => {
    sdk.logEvent(ANALYTICS.DAY_COMPLETED, { day, brandValue, cash })
  }, [])
}

// ── 5. 지역 장악 기록 ────────────────────────────────────────
export function useRegionConqueredLogger() {
  return useCallback((region: string) => {
    sdk.logEvent(ANALYTICS.REGION_CONQUERED, { region })
    sdk.haptic('success')
  }, [])
}

// ── 6. 보스 결전 기록 ────────────────────────────────────────
export function useBossBattleLogger() {
  const logStart = useCallback(() => {
    sdk.logEvent(ANALYTICS.BOSS_BATTLE_START)
    sdk.haptic('heavy')
  }, [])

  const logResult = useCallback((won: boolean, brandValue: number) => {
    sdk.logEvent(won ? ANALYTICS.BOSS_BATTLE_WIN : ANALYTICS.BOSS_BATTLE_LOSE, { brandValue })
    sdk.haptic(won ? 'success' : 'error')
  }, [])

  return { logStart, logResult }
}

// ── 7. 엔딩 도달 — 리더보드 점수 제출 ──────────────────────
export function useEndingLogger(userKey: string | null) {
  const submitted = useRef(false)

  return useCallback(
    async (endingType: EndingType, brandValue: number) => {
      if (submitted.current) return
      submitted.current = true

      sdk.logEvent(ANALYTICS.ENDING_REACHED, { endingType, brandValue })
      sdk.haptic(endingType === 'anyang-legend' ? 'success' : 'medium')

      // 리더보드: 브랜드 가치를 점수로 제출
      if (userKey) {
        await sdk.submitScore(userKey, brandValue)
      }
    },
    [userKey],
  )
}

// ── 8. 리워드 광고 훅 ────────────────────────────────────────
/**
 * 광고 시청 → 스트레스 -10 보상
 * 하루 최대 3회 제한
 */
const AD_LIMIT_KEY = 'reward_ad_count'
const AD_DATE_KEY  = 'reward_ad_date'
const AD_MAX_COUNT = 3

export function useRewardAd() {
  const [adCount, setAdCount] = useState(0)
  const [loading, setLoading] = useState(false)

  // 오늘 광고 시청 횟수 로드
  useEffect(() => {
    async function loadCount() {
      const today = new Date().toISOString().slice(0, 10)
      const savedDate = await sdk.storage.get<string>(AD_DATE_KEY)
      if (savedDate !== today) {
        // 날짜 바뀌면 리셋
        await sdk.storage.set(AD_DATE_KEY, today)
        await sdk.storage.set(AD_LIMIT_KEY, 0)
        setAdCount(0)
      } else {
        const count = (await sdk.storage.get<number>(AD_LIMIT_KEY)) ?? 0
        setAdCount(count)
      }
    }
    loadCount()
  }, [])

  const canWatch = adCount < AD_MAX_COUNT

  /**
   * watchAd — 광고 시청 후 콜백 실행
   * @param onRewarded 보상 지급 콜백 (스트레스 -10 dispatch 등)
   */
  const watchAd = useCallback(
    async (onRewarded: () => void) => {
      if (!canWatch || loading) return

      setLoading(true)
      sdk.logEvent(ANALYTICS.REWARD_AD_SHOWN)

      try {
        const result = await sdk.showRewardAd()

        if (result.watched) {
          sdk.logEvent(ANALYTICS.REWARD_AD_WATCHED)
          sdk.haptic('success')

          const newCount = adCount + 1
          setAdCount(newCount)
          await sdk.storage.set(AD_LIMIT_KEY, newCount)

          onRewarded()
        }
      } finally {
        setLoading(false)
      }
    },
    [canWatch, loading, adCount],
  )

  return {
    canWatch,
    adCount,
    maxCount: AD_MAX_COUNT,
    loading,
    watchAd,
  }
}
