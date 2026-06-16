import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'
import { CONQUEST_HIGH_SHARE_THRESHOLD, FRANCHISE_EMPIRE_COUNT, FRANCHISE_SHARE_BOOST_MIN, TOTAL_DAYS } from '../data/constants'
import type { GameAction, GameState, Region } from '../types/game'
import {
  applyEffects,
  buildDayResult,
  calculateDailyBrandValueGain,
  calculateDailyStats,
  calculateFranchiseCount,
  checkBossBattleUnlock,
  checkConquest,
  checkEnding,
  clamp,
  createInitialState,
  findChoice,
  getPlayerRanking,
  getRegionForDay,
  getUpgradeLevelForDay,
  pickRandomEvent,
  resolveBossBattle,
  simulateCompetitorActions,
} from '../utils/gameLogic'

interface GameContextValue {
  state: GameState
  dispatch: Dispatch<GameAction>
}

const GameContext = createContext<GameContextValue | null>(null)

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return { ...createInitialState(), screen: 'store-selection' }

    case 'SELECT_STORE': {
      return { ...createInitialState(), screen: 'day-progress', storeType: action.store }
    }

    case 'BEGIN_DAY': {
      if (!state.storeType) return state
      const event = pickRandomEvent(state)
      // 경쟁 경고는 DayProgressScreen에서 보여주고 영업 시작 시 초기화
      return { ...state, screen: 'event', currentEvent: event, competitorWarnings: [] }
    }

    case 'RESOLVE_EVENT': {
      if (!state.storeType || !state.currentEvent) return state

      const choice = findChoice(state.currentEvent, action.choiceId)
      if (!choice) return state

      // 1. 일일 매출/손님/비용 계산
      const { revenue, customers, expenses } = calculateDailyStats(
        state.storeType,
        state.reputation,
        state.stress,
        state.placeScore,
        state.upgradeLevel,
        state.franchiseCount,
        state.brandValue,
      )

      // 2. 이벤트 효과 적용
      const afterChoice = applyEffects(state, choice.effects)

      // 3. 일 결과 빌드
      const dayResult = buildDayResult(
        state.day,
        revenue,
        expenses,
        customers,
        state.currentEvent.title,
        choice.label,
      )

      // 4. 기본 수치 갱신
      const newCash = afterChoice.cash + dayResult.netChange
      const newTotalRevenue = state.revenue + revenue
      const newTotalCustomers = state.customers + customers
      const baseShareGrowth = state.reputation >= 80 ? 2.0 : state.reputation >= 60 ? 1.5 : state.reputation >= 40 ? 0.5 : 0
      const franchiseShareBoost = state.franchiseCount >= FRANCHISE_SHARE_BOOST_MIN ? baseShareGrowth * 0.1 : 0
      const naturalShareGrowth = baseShareGrowth + franchiseShareBoost
      let newMarketShare = clamp(afterChoice.marketShare + naturalShareGrowth, 0, 100)

      // 5. 경쟁 브랜드 행동 시뮬레이션
      const { warnings, updatedCompetitors, playerShareDelta } = simulateCompetitorActions({
        ...state,
        marketShare: newMarketShare,
      })
      newMarketShare = clamp(newMarketShare + playerShareDelta, 0, 100)

      // 6. 브랜드 가치 갱신
      const brandValueGain = calculateDailyBrandValueGain(
        state.reputation,
        revenue,
        state.conqueredRegions.length,
        state.franchiseCount,
      )
      const newBrandValue = state.brandValue + brandValueGain

      // 7. 장악전 트래킹
      const newConsecutiveDays =
        newMarketShare >= CONQUEST_HIGH_SHARE_THRESHOLD
          ? state.consecutiveHighShareDays + 1
          : 0

      // 8. 지역 장악 체크
      let newConqueredRegions = [...state.conqueredRegions]
      const isNewConquest = checkConquest(
        state.region,
        state.conqueredRegions,
        newMarketShare,
        newConsecutiveDays,
      )
      const newDefeatedRivalsCount = state.defeatedRivalsCount + (isNewConquest ? 1 : 0)
      if (isNewConquest) {
        newConqueredRegions = [...newConqueredRegions, state.region]
        warnings.unshift(`🏆 ${state.region} 지역을 장악했습니다! 브랜드 가치 +200`)
      }

      // 9. 보스 최종전 해금 체크
      const tempStateForBoss: GameState = {
        ...state,
        marketShare: newMarketShare,
        brandValue: isNewConquest ? newBrandValue + 100 : newBrandValue,
        conqueredRegions: newConqueredRegions,
        defeatedRivalsCount: newDefeatedRivalsCount,
      }
      const newBossBattleUnlocked = state.isBossBattleUnlocked || checkBossBattleUnlock(tempStateForBoss)
      if (newBossBattleUnlocked && !state.isBossBattleUnlocked) {
        warnings.unshift(`🔓 황회장과의 최종 결전이 열렸습니다!`)
      }

      // 10. 최종 브랜드 가치 (장악 보너스 포함)
      const finalBrandValue = isNewConquest ? newBrandValue + 200 : newBrandValue

      // 11. 보스 제압 여부 (fight 선택 시 4라운드 판정)
      const isBossFightChosen =
        state.currentEvent.isBossFinalBattle === true && action.choiceId === 'fight'
      const bossBattleWon = isBossFightChosen
        ? resolveBossBattle({ ...state, brandValue: finalBrandValue, marketShare: newMarketShare })
        : false
      const isBossDefeated = state.isBossDefeated || bossBattleWon

      // 보스 패배 페널티
      let postBattleCash = newCash
      let postBattleReputation = clamp(afterChoice.reputation, 0, 100)
      let postBattleMarketShare = newMarketShare
      let postBattleBrandValue = finalBrandValue
      let postBattleStress = clamp(afterChoice.stress, 0, 100)
      if (isBossFightChosen && !bossBattleWon) {
        postBattleCash = newCash - 3000
        postBattleReputation = Math.max(0, postBattleReputation - 15)
        postBattleMarketShare = Math.max(0, postBattleMarketShare - 10)
        postBattleBrandValue = Math.max(0, postBattleBrandValue - 100)
        postBattleStress = Math.min(100, postBattleStress + 20)
        warnings.unshift('💀 황회장 그룹과의 최종 결전에서 패배했습니다. 브랜드가 크게 흔들렸습니다.')
      }

      // 가맹점 제국 달성 처리 (최초 1회)
      const newFranchiseCountFinal = calculateFranchiseCount(postBattleBrandValue)
      let empireBoostBrandValue = postBattleBrandValue
      let empireBoostReputation = postBattleReputation
      let empireBoostMarketShare = postBattleMarketShare
      const hasReachedFranchiseEmpire =
        state.hasReachedFranchiseEmpire ||
        (!state.hasReachedFranchiseEmpire && newFranchiseCountFinal >= FRANCHISE_EMPIRE_COUNT)
      if (!state.hasReachedFranchiseEmpire && newFranchiseCountFinal >= FRANCHISE_EMPIRE_COUNT) {
        empireBoostBrandValue = Math.max(0, empireBoostBrandValue + 100)
        empireBoostReputation = Math.min(100, empireBoostReputation + 10)
        empireBoostMarketShare = Math.min(100, empireBoostMarketShare + 5)
        warnings.unshift('🏰 가맹점 10개를 달성했습니다. 당신의 브랜드는 이제 안양의 브랜드 제국이 되었습니다.')
      }

      // 12. 랭킹 계산
      const newRanking = getPlayerRanking(empireBoostMarketShare, empireBoostBrandValue, updatedCompetitors, state.region)

      // 13. recentEventIds 갱신 (3일 반복 금지)
      const recentEventIds = [state.currentEvent.id, ...state.recentEventIds].slice(0, 3)

      const nextState: GameState = {
        ...state,
        ...afterChoice,
        cash: postBattleCash,
        reputation: empireBoostReputation,
        stress: postBattleStress,
        revenue: newTotalRevenue,
        customers: newTotalCustomers,
        marketShare: empireBoostMarketShare,
        brandValue: empireBoostBrandValue,
        franchiseCount: newFranchiseCountFinal,
        competitors: updatedCompetitors,
        competitorWarnings: warnings,
        conqueredRegions: newConqueredRegions,
        consecutiveHighShareDays: newConsecutiveDays,
        defeatedRivalsCount: newDefeatedRivalsCount,
        isBossBattleUnlocked: newBossBattleUnlocked,
        isBossDefeated,
        hasReachedFranchiseEmpire,
        ranking: newRanking,
        lastDayResult: dayResult,
        history: [...state.history, dayResult],
        currentEvent: null,
        recentEventIds,
        screen: 'result',
      }

      const ending = checkEnding({ ...nextState, day: state.day })
      if (ending) {
        return { ...nextState, endingType: ending, screen: 'ending' }
      }

      return nextState
    }

    case 'CONTINUE_FROM_RESULT': {
      const nextDay = state.day + 1

      const ending = checkEnding({ ...state, day: nextDay })
      if (ending) {
        return { ...state, day: nextDay, endingType: ending, screen: 'ending' }
      }

      if (nextDay > TOTAL_DAYS) {
        const finalEnding = checkEnding({ ...state, day: nextDay })
        return { ...state, day: nextDay, endingType: finalEnding ?? 'survival', screen: 'ending' }
      }

      const nextRegion = getRegionForDay(nextDay)
      const nextUpgradeLevel = getUpgradeLevelForDay(nextDay)

      // 지역 변경 시 consecutiveHighShareDays 리셋
      const resetConsecutive = nextRegion !== (state.region as Region) ? 0 : state.consecutiveHighShareDays

      return {
        ...state,
        day: nextDay,
        region: nextRegion,
        upgradeLevel: nextUpgradeLevel,
        consecutiveHighShareDays: resetConsecutive,
        screen: 'day-progress',
        lastDayResult: null,
        // competitorWarnings는 DayProgressScreen에서 보여줄 수 있도록 유지 → BEGIN_DAY에서 클리어
      }
    }

    case 'REWARD_AD_BONUS': {
      // 광고 시청 보상: 스트레스 -10 (최솟값 0)
      return { ...state, stress: Math.max(0, state.stress - 10) }
    }
    case 'RESTART':
      return createInitialState()

    default:
      return state
  }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState)
  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGame must be used within GameProvider')
  return context
}

export function useGameState() {
  return useGame().state
}

export function useGameDispatch() {
  return useGame().dispatch
}
