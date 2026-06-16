import { useState } from 'react'
import { useGameDispatch } from '../../context/GameContext'
import { Button } from '../ui/Button'
import { GameLayout } from '../layout/GameLayout'

// ── 인트로 슬라이드 데이터 ──────────────────────────────────
const INTRO_SLIDES = [
  {
    characterId: 'player',
    emoji: '🧑‍🍳',
    name: '나 (예비 사장)',
    emotion: 'normal' as const,
    dialogue: '퇴사하고 범계에 작은 가게를 차렸어. 전 재산 500원이 전부지만... 해볼 만하지 않겠어?',
    bg: 'from-game-surface to-game-bg',
  },
  {
    characterId: 'rival',
    emoji: '😏',
    name: '범계푸드 사장',
    emotion: 'confident' as const,
    dialogue: '새로 생긴 가게? 이 동네 30년 됐는데. 한 달은 버티나 두고 봅시다.',
    bg: 'from-red-950/40 to-game-bg',
  },
  {
    characterId: 'hwang',
    emoji: '👴',
    name: '황회장',
    emotion: 'confident' as const,
    dialogue: '안양 상권은 내 것이오. 30일 안에 폐업하면 조용히 사라지시오.',
    bg: 'from-purple-950/40 to-game-bg',
  },
  {
    characterId: 'player',
    emoji: '🧑‍🍳',
    name: '나 (사장)',
    emotion: 'confident' as const,
    dialogue: '두고 봐. 30일 뒤엔 내가 안양 최고의 브랜드가 될 테니까.',
    bg: 'from-game-surface to-game-bg',
  },
]

// ── 감정 인디케이터 색상 ─────────────────────────────────────
const EMOTION_DOT: Record<string, string> = {
  normal:    'bg-white/40',
  happy:     'bg-game-success',
  angry:     'bg-game-danger',
  sad:       'bg-blue-400',
  surprised: 'bg-game-gold',
  confident: 'bg-purple-400',
}

// ── 인트로 말풍선 슬라이드 ──────────────────────────────────
function IntroSlide({
  slide,
  isActive,
}: {
  slide: (typeof INTRO_SLIDES)[number]
  isActive: boolean
}) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-500 ${
        isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
      }`}
    >
      {/* 캐릭터 영역 */}
      <div className="mb-6 flex flex-col items-center">
        {/* 이미지 or 이모지 */}
        <div className="relative mb-3">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-game-card shadow-2xl">
            <div
              className="h-full w-full"
              style={{
                backgroundImage: `url(/assets/characters/${slide.characterId}_${slide.emotion}.svg)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          </div>
          {/* 감정 인디케이터 */}
          <div
            className={`absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-game-surface ${
              EMOTION_DOT[slide.emotion] ?? 'bg-white/40'
            }`}
          />
        </div>
        <p className="text-xs font-semibold text-game-gold">{slide.name}</p>
      </div>

      {/* 말풍선 */}
      <div className="w-full max-w-xs rounded-3xl border border-white/10 bg-game-card px-5 py-4 shadow-xl">
        <p className="text-center text-sm leading-relaxed text-white">{slide.dialogue}</p>
      </div>
    </div>
  )
}

// ── 메인 StartScreen ─────────────────────────────────────────
export function StartScreen() {
  const dispatch = useGameDispatch()
  const [phase, setPhase] = useState<'intro' | 'title'>('intro')
  const [slideIndex, setSlideIndex] = useState(0)

  const isLastSlide = slideIndex === INTRO_SLIDES.length - 1

  function handleNext() {
    if (isLastSlide) {
      setPhase('title')
    } else {
      setSlideIndex((i) => i + 1)
    }
  }

  function handleSkip() {
    setPhase('title')
  }

  // ── 인트로 화면 ────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <GameLayout>
        <div className="relative flex h-full flex-col bg-game-bg">
          {/* 배경 그라디언트 */}
          <div
            className={`absolute inset-0 bg-gradient-to-b ${INTRO_SLIDES[slideIndex].bg} transition-all duration-700`}
          />

          {/* 스킵 버튼 */}
          <div className="relative z-10 flex justify-end px-5 pt-12">
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-game-muted transition-all hover:bg-white/20"
            >
              건너뛰기
            </button>
          </div>

          {/* 슬라이드 영역 */}
          <div className="relative z-10 flex flex-1 items-center justify-center">
            {INTRO_SLIDES.map((slide, i) => (
              <IntroSlide key={i} slide={slide} isActive={i === slideIndex} />
            ))}
          </div>

          {/* 하단 컨트롤 */}
          <div className="relative z-10 px-5 pb-12">
            {/* 페이지 인디케이터 */}
            <div className="mb-6 flex justify-center gap-2">
              {INTRO_SLIDES.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === slideIndex
                      ? 'w-6 bg-game-accent'
                      : i < slideIndex
                      ? 'w-1.5 bg-white/40'
                      : 'w-1.5 bg-white/15'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-full rounded-2xl bg-game-accent py-4 text-base font-semibold text-white shadow-lg shadow-game-accent/25 transition-all active:scale-[0.98] hover:bg-game-accent-hover"
            >
              {isLastSlide ? '게임 시작하기 →' : '다음 →'}
            </button>
          </div>
        </div>
      </GameLayout>
    )
  }

  // ── 타이틀 화면 ────────────────────────────────────────────
  return (
    <GameLayout>
      <div className="flex h-full flex-col bg-game-bg">
        {/* 배경 장식 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-game-accent/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-purple-500/5 blur-3xl" />
        </div>

        <div className="relative flex flex-1 flex-col items-center justify-between px-6 py-16">
          {/* 상단: 타이틀 */}
          <div className="flex flex-col items-center text-center">
            {/* 타이틀 이모지 */}
            <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-3xl border border-white/10 bg-game-card shadow-2xl">
              <span className="text-6xl">🏪</span>
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-game-muted">
              안양 상권 경영 시뮬레이션
            </p>
            <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight">
              30일 안에
              <br />
              <span className="text-game-accent">폐업</span>을 피하라
            </h1>
            <p className="max-w-xs text-sm leading-relaxed text-game-muted">
              범계에서 시작해 평촌, 인덕원까지.
              <br />
              황회장 그룹을 무너뜨리고 안양 최고의 브랜드가 되세요.
            </p>
          </div>

          {/* 중단: 핵심 지표 미리보기 */}
          <div className="w-full max-w-xs">
            <div className="mb-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/5 bg-game-card p-3">
              {[
                { label: '30일', desc: '생존 기간' },
                { label: '8종', desc: '엔딩 분기' },
                { label: '안양', desc: '로컬 스토리' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center py-1">
                  <span className="text-lg font-bold text-game-gold">{item.label}</span>
                  <span className="text-[10px] text-game-muted">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 하단: 버튼 */}
          <div className="w-full max-w-xs space-y-3">
            <Button onClick={() => dispatch({ type: 'START_GAME' })}>게임 시작</Button>
            <button
              type="button"
              onClick={() => setPhase('intro')}
              className="w-full rounded-2xl py-3 text-sm text-game-muted transition-all hover:text-white"
            >
              ← 스토리 다시 보기
            </button>
          </div>
        </div>
      </div>
    </GameLayout>
  )
}
