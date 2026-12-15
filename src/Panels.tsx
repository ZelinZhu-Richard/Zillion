import { useEffect, useRef, useState } from 'react'
import { Icon } from './art/Icon'
import { Rocket, ships } from './art/Rocket'
import { points, rarity } from './content'
import { deck } from './deck'
import { best, type Game, total } from './game'
import { currentStreak, type Profile } from './progress'

export type Panel = 'quit' | 'stats' | 'help' | 'hangar'
const panelTitles = { quit: 'End flight?', stats: 'Your stats', help: 'How to play', hangar: 'Hangar' }

type ModalProps = {
  panel: Panel
  profile: Profile
  close: () => void
  quit: () => void
  toggleMotion: () => void
  equip: (n: number) => void
}
export function Modal({ panel, profile, close, quit, equip, toggleMotion }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const finds = Object.values(profile.discoveries).reverse()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <section className="window">
        <button className="key dismiss" aria-label="Close" onClick={close}>
          <Icon name="close" />
        </button>
        <h2 id="dialog-title">{panelTitles[panel]}</h2>
        {panel === 'quit' && (
          <>
            <p>Your current score will count as final. The clock is still running.</p>
            <button className="action gold" onClick={close}>
              Keep playing
            </button>
            <button className="plain" onClick={quit}>
              End &amp; return home
            </button>
          </>
        )}
        {panel === 'help' && (
          <>
            <p>
              You'll get <b>5 categories</b> and <b>20 seconds</b> each. Type as many answers as you can. Only
              your best one counts!
            </p>
            <div className="tiers">
              {points.map((n, i) => (
                <div className={'rank-' + n} key={n}>
                  <span className="tier">{rarity[n]}</span>
                  <span>{['France', 'Thailand', 'Mongolia', 'Kiribati', 'Tuvalu'][i]}</span>
                  <b>{n} pts</b>
                </div>
              ))}
            </div>
            <p>A Legendary answer ends the round instantly. Misses and repeats cost nothing.</p>
            <p className="note">
              We assign tiers to answers on curated lists. Some valid answers may be missing. The daily game
              resets at midnight UTC.
            </p>
            <label className="motion-toggle">
              <input type="checkbox" checked={!!profile.reduced} onChange={toggleMotion} />
              Reduce motion
            </label>
            <button className="action gold" onClick={close}>
              Got it
            </button>
          </>
        )}
        {panel === 'stats' && (
          <>
            <div className="records">
              <div>
                <strong>{profile.record}</strong>Best score
              </div>
              <div>
                <strong>{profile.games}</strong>Flights
              </div>
              <div>
                <strong>{currentStreak(profile, Date.now())}</strong>Daily streak
              </div>
            </div>
            <h3>Discoveries · {finds.length}</h3>
            {finds.length > 0 ? (
              <div className="finds">
                {finds.map((hit, i) => (
                  <div key={i}>
                    <span>
                      {hit.name}
                      <small>{hit.category}</small>
                    </span>
                    <span className={'tier rank-' + hit.score}>{rarity[hit.score]}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p>Find Rare, Epic or Legendary answers to fill your collection and unlock new rockets.</p>
            )}
          </>
        )}
        {panel === 'hangar' && (
          <>
            <p>
              Discover Rare or better answers to unlock rockets. You’ve collected <b>{finds.length}</b>.
            </p>
            <div className="ships">
              {ships.map((s, i) => (
                <button
                  key={s.name}
                  disabled={s.needs > finds.length}
                  aria-pressed={i === profile.ship}
                  onClick={() => equip(i)}
                >
                  <Rocket model={i} fire={false} />
                  <b>{s.name}</b>
                  <span>
                    {i === profile.ship
                      ? 'Equipped'
                      : s.needs > finds.length
                        ? finds.length + ' / ' + s.needs + ' finds'
                        : 'Equip'}
                  </span>
                </button>
              ))}
            </div>
            <button className="action gold" onClick={close}>
              Done
            </button>
          </>
        )}
      </section>
    </dialog>
  )
}

type ResultProps = {
  game: Game
  profile: Profile
  start: () => void
  newRecord: boolean
  unlocked: typeof ships
  openHangar: () => void
}

export function Results({ game, profile, start, newRecord, unlocked, openHangar }: ResultProps) {
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState(false)
  const score = total(game)
  const target = game.target
  const link = location.origin + location.pathname + '#race=' + game.seed + '.' + score
  async function share() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch {
      setFallback(true)
    }
  }
  const title =
    target !== undefined
      ? score === target
        ? 'It’s a tie!'
        : score > target
          ? 'You won!'
          : 'Nice try!'
      : game.mode === 'daily'
        ? 'Daily results'
        : 'Flight complete!'
  return (
    <section className="results window">
      <h2>{title}</h2>
      <div className="final-score">
        {score}
        <span> / 500</span>
      </div>
      <p className="meta">
        {newRecord ? 'New personal best!' : 'Personal best · ' + profile.record}
        {target !== undefined
          ? '  •  Friend · ' + target
          : game.mode === 'daily'
            ? '  •  Streak · ' + profile.streak
            : ''}
      </p>
      {unlocked.length > 0 && (
        <button className="unlock" onClick={openHangar}>
          New rocket · {unlocked.map((u) => u.name).join(' + ')} →
        </button>
      )}
      <ol>
        {deck(game.seed).map((p, i) => {
          const hits = game.guesses[i]
          const top = best(hits)
          const missed = p.answers.find((h) => h.score === 100 && !hits.some((g) => g.name === h.name))
          return (
            <li key={p.id}>
              <div>
                <strong>{p.text}</strong>
                <span className={'rank-' + top?.score}>
                  {top?.name ?? 'Skipped'} · {top?.score ?? 0}
                </span>
              </div>
              {missed && <small>Legendary pick · {missed.name}</small>}
            </li>
          )
        })}
      </ol>
      <button className="action gold" onClick={start}>
        <Icon name="infinity" />
        Play unlimited
      </button>
      <button className="action blue" onClick={share} aria-live="polite">
        {copied ? 'Link copied!' : 'Challenge a friend'}
      </button>
      {fallback && (
        <label>
          Copy this link
          <input aria-label="Challenge link" readOnly onFocus={(e) => e.target.select()} value={link} />
        </label>
      )}
    </section>
  )
}
