import { createContext, useContext } from 'react'
import { GameProvider, useGameState } from './context/GameContext'
import { StartScreen } from './components/screens/StartScreen'
import { StoreTypeSelectionScreen } from './components/screens/StoreTypeSelectionScreen'
import { DayProgressScreen } from './components/screens/DayProgressScreen'
import { EventScreen } from './components/screens/EventScreen'
import { ResultScreen } from './components/screens/ResultScreen'
import { EndingScreen } from './components/screens/EndingScreen'
import { useTossInit } from './lib/useTossSDK'

// ── SDK Context: userKey를 하위 컴포넌트에 공유 ──────────────
interface SDKContextValue {
  userKey: string | null
}
const SDKContext = createContext<SDKContextValue>({ userKey: null })
export const useSDKContext = () => useContext(SDKContext)

// ── 라우터 ───────────────────────────────────────────────────
function GameRouter() {
  const { screen } = useGameState()

  switch (screen) {
    case 'start':           return <StartScreen />
    case 'store-selection': return <StoreTypeSelectionScreen />
    case 'day-progress':    return <DayProgressScreen />
    case 'event':           return <EventScreen />
    case 'result':          return <ResultScreen />
    case 'ending':          return <EndingScreen />
    default:                return <StartScreen />
  }
}

// ── SDK 초기화 래퍼 ──────────────────────────────────────────
function AppWithSDK() {
  const { userKey } = useTossInit()

  return (
    <SDKContext.Provider value={{ userKey }}>
      <GameRouter />
    </SDKContext.Provider>
  )
}

// ── 루트 ─────────────────────────────────────────────────────
function App() {
  return (
    <GameProvider>
      <AppWithSDK />
    </GameProvider>
  )
}

export default App
