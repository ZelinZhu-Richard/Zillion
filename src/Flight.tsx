import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './art/Icon'
import { Rocket } from './art/Rocket'
import { match, rarity } from './content'
import { deck, rounds } from './deck'
import { type Game, best, total, accept, advance, reveal, roundTime } from './game'
import type { Profile } from './progress'
import { play } from './sound'

function region(score: number) {
  return score >= 350
    ? 'Deep space'
    : score >= 210
      ? 'Moon'
      : score >= 100
        ? 'Orbit'
        : score >= 40
          ? 'Stratosphere'
          : 'Clouds'
}
type Props = { game: Game; change: (game: Game) => void; profile: Profile; panelOpen: boolean }
export function Flight({ game, change, profile, panelOpen }: Props) {
  const prompts = useMemo(() => deck(game.seed), [game.seed])
  const p = prompts[game.index]
  const [time, setTime] = useState(Date.now)
  const [value, setValue] = useState('')
  const [feedback, setFeedback] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const tick = useRef(20)
  const [gain, setGain] = useState(0)
  const hits = game.guesses[game.index]
  const high = best(hits)
  const score = total(game)
  const revealed = game.phase === 'reveal'
  const seconds = Math.max(0, Math.ceil((game.deadline - time) / 1000))
  const sound = profile.sound

  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now()
      setTime(now)
      const next = advance(game, now)
      if (next !== game) {
        if (next.phase === 'reveal') play('time', sound)
        change(next)
      }
    }, 50)
    return () => clearInterval(id)
  }, [game, change, sound])

  useEffect(() => {
    if (!revealed && seconds > 0 && seconds <= 3 && seconds !== tick.current) play('tick', sound)
    tick.current = seconds
  }, [seconds, revealed, sound])
  useLayoutEffect(() => {
    setValue('')
    setFeedback('')
  }, [p])
  useLayoutEffect(() => {
    if (!panelOpen) field.current?.focus({ preventScroll: true })
  }, [p, panelOpen, revealed])

  function submit(raw: string) {
    if (!raw.trim() || revealed) return
    const now = Date.now()
    if (now >= game.deadline) return change(advance(game, now))
    const result = match(p, raw, hits)
    field.current?.focus({ preventScroll: true })
    setValue('')
    if (result.kind === 'unknown') {
      setFeedback('Not on this list. Try another!')
      play('repeat', sound)
    } else if (result.kind === 'repeat') {
      setFeedback('Already tried ' + result.hit.name + '!')
      play('repeat', sound)
    } else {
      const hit = result.hit
      const higher = hit.score > (high?.score ?? 0)
      if (higher) setGain(hit.score - (high?.score ?? 0))
      play(higher ? (hit.score === 100 ? 'legend' : hit.score === 80 ? 'epic' : 'best') : 'find', sound)
      setFeedback(higher ? 'New best!' : hit.name + ' · ' + hit.score + ' pts · Best kept')
      change(accept(game, hit, now))
    }
  }
  const legend = high?.score === 100
  return (
    <section className="flight">
      <div className="hud">
        <span>
          Round {game.index + 1} / {rounds}
        </span>
        <strong>{score} pts</strong>
        {game.target !== undefined && (
          <small>
            {game.target === 500 ? 'Match' : 'Beat'} {game.target}
          </small>
        )}
      </div>
      <div className="track">
        <div className="position" style={{ bottom: Math.min(36, score * 0.09) + '%' }}>
          <div key={score} className={'lift ' + (legend ? 'super' : '')}>
            <Rocket model={profile.ship} />
            {high && gain > 0 && (
              <div className={'burst rank-' + high.score} aria-hidden="true">
                <b>+{gain}</b>
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
        </div>
        <div className="zone">{region(score)}</div>
      </div>
      <div className={'board ' + (revealed ? 'reveal' : '')}>
        <div className={'clock ' + (seconds <= 5 && !revealed ? 'urgent' : '')}>
          <div>
            <div
              style={{
                width: revealed ? '100%' : Math.min(100, (100 * (game.deadline - time)) / roundTime) + '%',
              }}
            />
          </div>
          <span>{revealed ? '✓' : seconds + 's'}</span>
        </div>
        <h2 key={p.id} aria-live="polite">
          {p.text}
        </h2>
        <div className={'bank rank-' + high?.score} aria-live="polite">
          {high ? (
            <>
              <span className="tier">{rarity[high.score]}</span>
              <b>{high.name}</b>
              <span>{high.score} pts</span>
            </>
          ) : (
            <span>{revealed ? 'No answer this round' : 'Your best answer counts'}</span>
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            submit(value)
          }}
          autoComplete="off"
        >
          <input
            ref={field}
            value={value}
            aria-label="Your answer"
            autoCapitalize="off"
            maxLength={90}
            spellCheck={false}
            autoCorrect="off"
            enterKeyHint="send"
            placeholder="Type an answer…"
            onChange={(e) => {
              if (!revealed) {
                setValue(e.target.value)
                setFeedback('')
              }
            }}
          />
          <button
            disabled={revealed}
            className="action gold"
            aria-label="Submit answer"
            onMouseDown={(e) => e.preventDefault()}
          >
            <Icon name="send" />
          </button>
        </form>
        <div className="message" role="status">
          {revealed ? (
            <strong className={'rank-' + high?.score}>
              {legend ? '★ Legendary find! ★' : high ? 'Round complete · +' + high.score : 'Round complete'}
            </strong>
          ) : (
            feedback || (high ? 'Keep going for a rarer answer!' : 'Try as many answers as you like!')
          )}
        </div>
      </div>
      <button
        className="how skip"
        disabled={revealed}
        onClick={() => {
          play('tap', sound)
          change(reveal(game, Date.now()))
        }}
      >
        {high ? (game.index === rounds - 1 ? 'Finish' : 'Next round') : 'Skip round'} <Icon name="next" />
      </button>
    </section>
  )
}
