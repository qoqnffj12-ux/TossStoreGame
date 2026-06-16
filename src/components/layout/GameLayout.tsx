import type { ReactNode } from 'react'

interface GameLayoutProps {
  children: ReactNode
  className?: string
}

export function GameLayout({ children, className = '' }: GameLayoutProps) {
  return (
    <div className="flex h-full min-h-dvh items-center justify-center bg-game-bg">
      <div
        className={`relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-game-surface shadow-2xl ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

interface ScreenContainerProps {
  children: ReactNode
  className?: string
}

export function ScreenContainer({ children, className = '' }: ScreenContainerProps) {
  return (
    <div className={`flex flex-1 flex-col safe-top safe-bottom overflow-y-auto px-5 py-6 ${className}`}>
      {children}
    </div>
  )
}
