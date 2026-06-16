import { GameProvider, useGameState } from './context/GameContext'
import { StartScreen } from './components/screens/StartScreen'
import { StoreTypeSelectionScreen } from './components/screens/StoreTypeSelectionScreen'
import { DayProgressScreen } from './components/screens/DayProgressScreen'
import { EventScreen } from './components/screens/EventScreen'
import { ResultScreen } from './components/screens/ResultScreen'
import { EndingScreen } from './components/screens/EndingScreen'

function GameRouter() {
  const { screen } = useGameState()

  switch (screen) {
    case 'start':
      return <StartScreen />
    case 'store-selection':
      return <StoreTypeSelectionScreen />
    case 'day-progress':
      return <DayProgressScreen />
    case 'event':
      return <EventScreen />
    case 'result':
      return <ResultScreen />
    case 'ending':
      return <EndingScreen />
    default:
      return <StartScreen />
  }
}

function App() {
  return (
    <GameProvider>
      <GameRouter />
    </GameProvider>
  )
}

export default App
