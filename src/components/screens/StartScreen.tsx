import { useGameDispatch } from '../../context/GameContext'
import { Button } from '../ui/Button'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'

export function StartScreen() {
  const dispatch = useGameDispatch()

  return (
    <GameLayout>
      <ScreenContainer className="items-center justify-center text-center">
        <div className="mb-8 animate-pulse text-7xl">🏪</div>
        <h1 className="mb-3 text-3xl font-bold leading-tight">
          30일 안에
          <br />
          <span className="text-game-accent">폐업</span>을 피하라
        </h1>
        <p className="mb-10 max-w-xs text-game-muted">
          작은 가게를 운영하며 30일 동안 살아남으세요.
          <br />
          매일의 선택이 운명을 바꿉니다.
        </p>
        <div className="w-full max-w-xs space-y-3">
          <Button onClick={() => dispatch({ type: 'START_GAME' })}>게임 시작</Button>
        </div>
        <p className="mt-8 text-xs text-game-muted/60">모바일 세로 모드에 최적화</p>
      </ScreenContainer>
    </GameLayout>
  )
}
