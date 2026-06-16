import { useState } from 'react'
import { useGameDispatch, useGameState } from '../../context/GameContext'
import { getGrowthStage } from '../../utils/gameLogic'
import { GameLayout, ScreenContainer } from '../layout/GameLayout'
import type { CharacterId, CharacterEmotion } from '../../types/game'

// ── 캐릭터 이모지 fallback ───────────────────────────────────
const CHARACTER_EMOJI: Record<CharacterId, string> = {
  player:        '🧑‍🍳',
  hwang:         '👴',
  staff:         '👦',
  influencer:    '🎬',
  regular:       '🙋',
  inspector:     '🔍',
  rival:         '😏',
  'tax-officer': '📋',
  'hwang-staff': '🕴️',
}

const EMOTION_BORDER: Record<CharacterEmotion, string> = {
  normal:     'border-white/20',
  happy:      'border-game-success/50',
  angry:      'border-game-danger/50',
  sad:        'border-blue-400/40',
  surprised:  'border-game-gold/50',
  confident:  'border-purple-400/50',
}

const EMOTION_BG: Record<CharacterEmotion, string> = {
  normal:     'bg-white/5',
  happy:      'bg-game-success/5',
  angry:      'bg-game-danger/5',
  sad:        'bg-blue-400/5',
  surprised:  'bg-game-gold/5',
  confident:  'bg-purple-400/5',
}

// ── 캐릭터 아바타 ────────────────────────────────────────────
function CharacterAvatar({
  id,
  emotion,
  size = 'md',
}: {
  id: CharacterId
  emotion: CharacterEmotion
  size?: 'sm' | 'md' | 'lg'
}) {
  const sizeClass =
    size === 'lg' ? 'h-28 w-28 rounded-3xl text-5xl' :
    size === 'sm' ? 'h-10 w-10 rounded-xl text-2xl' :
    'h-16 w-16 rounded-2xl text-4xl'
  const dotClass =
    size === 'lg' ? 'h-5 w-5 -bottom-1.5 -right-1.5' :
    size === 'sm' ? 'h-3 w-3 -bottom-0.5 -right-0.5' :
    'h-4 w-4 -bottom-1 -right-1'
  const dotColor =
    emotion === 'happy'     ? 'bg-game-success' :
    emotion === 'angry'     ? 'bg-game-danger'  :
    emotion === 'sad'       ? 'bg-blue-400'      :
    emotion === 'surprised' ? 'bg-game-gold'     :
    emotion === 'confident' ? 'bg-purple-400'    :
    'bg-white/30'

  return (
    <div className="relative flex-shrink-0">
      <div
        className={`flex items-center justify-center overflow-hidden border border-white/10 bg-game-card ${sizeClass}`}
        style={{
          backgroundImage: `url(/assets/characters/${id}_${emotion}.svg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <span style={{ opacity: 0 }}>{CHARACTER_EMOJI[id]}</span>
      </div>
      <div className={`absolute rounded-full border-2 border-game-surface ${dotClass} ${dotColor}`} />
    </div>
  )
}

// ── 황회장 결전 4라운드 미리보기 ────────────────────────────
function BattlePreview({ state }: { state: ReturnType<typeof useGameState> }) {
  const boss = state.competitors.find((c) => c.isBoss)
  if (!boss) return null

  const rounds = [
    { label: '브랜드 가치', mine: state.brandValue,                       boss: boss.brandValue,       win: state.brandValue > boss.brandValue },
    { label: '평판',         mine: state.reputation,                       boss: 70,                    win: state.reputation > 70 },
    { label: '점유율',       mine: parseFloat(state.marketShare.toFixed(1)), boss: parseFloat(boss.marketShare.toFixed(1)), win: state.marketShare > boss.marketShare },
    { label: '가맹점 수',    mine: state.franchiseCount,                   boss: boss.franchiseCount,   win: state.franchiseCount >= boss.franchiseCount },
  ]
  const winCount = rounds.filter((r) => r.win).length

  return (
    <div className="mb-5 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-bold text-purple-300">⚔️ 4라운드 판정 미리보기</p>
        <span className={`text-xs font-bold ${winCount >= 2 ? 'text-game-success' : 'text-game-danger'}`}>
          {winCount}승 {4 - winCount}패
        </span>
      </div>
      <div className="space-y-2">
        {rounds.map((r) => (
          <div key={r.label} className="flex items-center gap-2 text-xs">
            <span className={`w-4 text-center ${r.win ? 'text-game-success' : 'text-game-danger'}`}>
              {r.win ? '✓' : '✗'}
            </span>
            <span className="w-20 text-game-muted">{r.label}</span>
            <span className={`flex-1 font-bold ${r.win ? 'text-game-success' : 'text-white'}`}>나 {r.mine}</span>
            <span className="text-game-muted">vs</span>
            <span className={`flex-1 text-right font-bold ${!r.win ? 'text-game-danger' : 'text-white'}`}>황회장 {r.boss}</span>
          </div>
        ))}
      </div>
      <p className={`mt-3 text-center text-[11px] font-semibold ${winCount >= 2 ? 'text-game-success' : 'text-game-danger'}`}>
        {winCount >= 2 ? '✦ 지금 싸우면 이길 수 있습니다' : `✦ 2승 필요 — 현재 ${winCount}승, 협력도 고려해보세요`}
      </p>
    </div>
  )
}

// ── 황회장 결전 전용 풀스크린 ───────────────────────────────
function BossBattleScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const event = state.currentEvent!
  const [phase, setPhase] = useState<'intro' | 'choice'>('intro')

  if (phase === 'intro') {
    return (
      <GameLayout>
        <div className="relative flex h-full flex-col overflow-hidden bg-game-bg">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-950/60 via-game-bg to-game-bg" />
            <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/10 blur-3xl" />
          </div>
          <div className="relative z-10 flex justify-center pt-14">
            <div className="rounded-full border border-purple-500/40 bg-purple-500/15 px-4 py-1.5 text-xs font-bold tracking-widest text-purple-300 uppercase">
              Final Battle
            </div>
          </div>
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
            <div className="mb-6">
              <CharacterAvatar id="hwang" emotion="confident" size="lg" />
            </div>
            <p className="mb-2 text-sm font-bold text-purple-300">황회장</p>
            <div className="mb-8 w-full max-w-xs rounded-2xl border border-purple-500/30 bg-purple-500/10 px-5 py-4">
              <p className="text-center text-sm leading-relaxed text-white/90">
                "{event.character?.dialogue ?? '내 제안을 받아들이시오. 굳이 맞서겠다면... 각오는 됐겠지?'}"
              </p>
            </div>
            {(() => {
              const boss = state.competitors.find((c) => c.isBoss)
              if (!boss) return null
              return (
                <div className="w-full max-w-xs rounded-2xl border border-white/5 bg-game-card p-3">
                  <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-wider text-game-muted">황회장 그룹 현황</p>
                  <div className="grid grid-cols-4 gap-1 text-center text-xs">
                    {[
                      { label: '브랜드', val: boss.brandValue },
                      { label: '평판',   val: 70 },
                      { label: '점유율', val: `${boss.marketShare.toFixed(1)}%` },
                      { label: '가맹점', val: `${boss.franchiseCount}개` },
                    ].map((item) => (
                      <div key={item.label}>
                        <p className="text-[10px] text-game-muted">{item.label}</p>
                        <p className="font-bold text-red-300">{item.val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}
          </div>
          <div className="relative z-10 px-6 pb-12">
            <button
              type="button"
              onClick={() => setPhase('choice')}
              className="w-full rounded-2xl bg-purple-600 py-4 text-base font-bold text-white shadow-lg shadow-purple-600/30 transition-all active:scale-[0.98] hover:bg-purple-500"
            >
              결전에 임한다 →
            </button>
          </div>
        </div>
      </GameLayout>
    )
  }

  return (
    <GameLayout>
      <div className="relative flex h-full flex-col overflow-hidden bg-game-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/30 to-game-bg" />
        <div className="relative z-10 flex flex-1 flex-col overflow-y-auto px-5 py-8">
          <div className="mb-5 text-center">
            <div className="mb-1 inline-block rounded-full border border-purple-500/40 bg-purple-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-300">
              ⚔️ 황회장 그룹 최종 결전
            </div>
            <h2 className="mt-3 text-xl font-black">결단의 순간</h2>
            <p className="mt-1 text-xs text-game-muted">당신의 선택이 안양의 역사를 바꿉니다</p>
          </div>
          <div className="mb-5 flex items-center justify-center gap-4">
            <div className="flex flex-col items-center gap-1.5">
              <CharacterAvatar id="player" emotion="confident" size="md" />
              <p className="text-xs font-bold text-game-gold">나 (사장)</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl font-black text-purple-400">VS</span>
              <span className="text-[10px] text-game-muted">안양의 패권</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <CharacterAvatar id="hwang" emotion="angry" size="md" />
              <p className="text-xs font-bold text-red-400">황회장</p>
            </div>
          </div>
          <BattlePreview state={state} />
          <div className="space-y-3">
            {event.choices.map((choice) => {
              const isFight = choice.id === 'fight'
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => dispatch({ type: 'RESOLVE_EVENT', choiceId: choice.id })}
                  className={`w-full rounded-2xl border p-4 text-left transition-all active:scale-[0.98] ${
                    isFight
                      ? 'border-purple-500/50 bg-purple-500/10 hover:border-purple-400/70'
                      : 'border-white/10 bg-game-card hover:border-game-accent/50'
                  }`}
                >
                  <p className={`font-bold ${isFight ? 'text-purple-200' : 'text-white'}`}>
                    {isFight ? '⚔️ ' : '🤝 '}{choice.label}
                  </p>
                  <p className="mt-1 text-sm text-game-muted">{choice.description}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    {choice.effects.cash !== undefined && (
                      <span className={choice.effects.cash >= 0 ? 'text-game-success' : 'text-game-danger'}>
                        {choice.effects.cash >= 0 ? '+' : ''}{choice.effects.cash.toLocaleString('ko-KR')}원
                      </span>
                    )}
                    {choice.effects.reputation !== undefined && (
                      <span className={choice.effects.reputation >= 0 ? 'text-game-success' : 'text-game-danger'}>
                        평판 {choice.effects.reputation >= 0 ? '+' : ''}{choice.effects.reputation}
                      </span>
                    )}
                    {choice.effects.marketShare !== undefined && (
                      <span className={choice.effects.marketShare >= 0 ? 'text-purple-300' : 'text-game-danger'}>
                        점유율 {choice.effects.marketShare >= 0 ? '+' : ''}{choice.effects.marketShare}%
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </GameLayout>
  )
}

// ── 메인 EventScreen ────────────────────────────────────────
export function EventScreen() {
  const state = useGameState()
  const dispatch = useGameDispatch()
  const event = state.currentEvent!
  const growthStage = getGrowthStage(state)

  if (event.isBossFinalBattle) return <BossBattleScreen />

  return (
    <GameLayout>
      <ScreenContainer>
        <div className="mb-4 flex items-center justify-between text-xs text-game-muted">
          <span>DAY {state.day} · {state.region}</span>
          <span className="text-game-gold">{growthStage}</span>
        </div>
        {event.isHwangGroup && (
          <div className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400">
            ⚠️ 황회장 그룹 이벤트
          </div>
        )}
        <header className="mb-4 text-center">
          <div className="my-3 text-5xl">{event.emoji}</div>
          <h2 className="text-xl font-bold">{event.title}</h2>
        </header>
        {event.character ? (
          <div className="mb-5 flex items-start gap-3">
            <CharacterAvatar id={event.character.id} emotion={event.character.emotion} />
            <div className="flex-1">
              <p className="mb-1 text-xs font-semibold text-game-gold">{event.character.name}</p>
              <div className={`relative rounded-2xl rounded-tl-sm border p-3 ${EMOTION_BORDER[event.character.emotion]} ${EMOTION_BG[event.character.emotion]}`}>
                <div className="absolute -left-1.5 top-3 h-3 w-3 rotate-45 border-b border-l border-white/20 bg-game-card" />
                <p className="text-sm leading-relaxed">{event.character.dialogue}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-5 rounded-2xl bg-game-card p-4">
            <p className="text-center text-sm leading-relaxed text-game-muted">{event.description}</p>
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3">
          {event.choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => dispatch({ type: 'RESOLVE_EVENT', choiceId: choice.id })}
              className="rounded-2xl border border-white/10 bg-game-card p-4 text-left transition-all active:scale-[0.98] hover:border-game-accent/50"
            >
              <p className="font-semibold">{choice.label}</p>
              <p className="mt-1 text-sm text-game-muted">{choice.description}</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {choice.effects.cash !== undefined && (
                  <span className={choice.effects.cash >= 0 ? 'text-game-success' : 'text-game-danger'}>
                    {choice.effects.cash >= 0 ? '+' : ''}{choice.effects.cash.toLocaleString('ko-KR')}원
                  </span>
                )}
                {choice.effects.reputation !== undefined && (
                  <span className={choice.effects.reputation >= 0 ? 'text-game-success' : 'text-game-danger'}>
                    평판 {choice.effects.reputation >= 0 ? '+' : ''}{choice.effects.reputation}
                  </span>
                )}
                {choice.effects.stress !== undefined && (
                  <span className={choice.effects.stress <= 0 ? 'text-game-success' : 'text-game-danger'}>
                    스트레스 {choice.effects.stress >= 0 ? '+' : ''}{choice.effects.stress}
                  </span>
                )}
                {choice.effects.customers !== undefined && (
                  <span className={choice.effects.customers >= 0 ? 'text-blue-300' : 'text-game-danger'}>
                    손님 {choice.effects.customers >= 0 ? '+' : ''}{choice.effects.customers}
                  </span>
                )}
                {choice.effects.marketShare !== undefined && (
                  <span className={choice.effects.marketShare >= 0 ? 'text-purple-300' : 'text-game-danger'}>
                    점유율 {choice.effects.marketShare >= 0 ? '+' : ''}{choice.effects.marketShare}%
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </ScreenContainer>
    </GameLayout>
  )
}
