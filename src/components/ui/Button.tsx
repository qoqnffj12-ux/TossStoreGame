import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-game-accent text-white hover:bg-game-accent-hover active:scale-[0.98] shadow-lg shadow-game-accent/25',
  secondary:
    'bg-game-card text-white hover:bg-game-card/80 border border-white/10 active:scale-[0.98]',
  ghost: 'bg-transparent text-game-muted hover:text-white hover:bg-white/5',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`w-full rounded-2xl px-6 py-4 text-base font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-40 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
