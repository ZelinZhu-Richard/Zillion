import { useEffect, useState } from 'react'
import { Icon } from './art/Icon'
import { Logo } from './art/Logo'
import { Rocket, ships } from './art/Rocket'
import { Sky } from './art/Sky'
import { newSeed, readChallenge } from './deck'
import { type Mode, type Game, advance, begin, total, utcDay } from './game'
import { load, save, update } from './progress'
import { play } from './sound'
import { Flight } from './Flight'
import { Modal, type Panel, Results } from './Panels'

function useViewport() {
  useEffect(() => {
    const vp = window.visualViewport
    if (!vp) return
    function resize() {
      document.documentElement.style.setProperty('--visible', vp!.height + 'px')
      document.documentElement.style.setProperty('--offset', vp!.offsetTop + 'px')
    }
    resize()
    vp.addEventListener('resize', resize)
    vp.addEventListener('scroll', resize)
    return () => {
      vp.removeEventListener('resize', resize)
      vp.removeEventListener('scroll', resize)
    }
  }, [])
}

export function App() {
  const [initial] = useState(() => load(Date.now()))
  const [game, setGame] = useState(initial.game)
  const [profile, setProfile] = useState(initial.profile)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [saved, setSaved] = useState(true)
  const [previous, setPrevious] = useState({
    record: profile.record,
    count: Object.keys(profile.discoveries).length,
  })
  const [day, setDay] = useState(() => utcDay())
  const [invite, setInvite] = useState(() => readChallenge(location.hash))
  const playing = !!game && game.phase !== 'done'
  const score = game ? total(game) : 0
  const today = profile.daily?.seed === day ? profile.daily : null
  const sound = profile.sound
  useViewport()

  useEffect(() => {
    const timer = setInterval(() => setDay(utcDay()), 1000)
    const listen = () => {
      const nextInvite = readChallenge(location.hash)
      setInvite(nextInvite)
      if (nextInvite) setGame((current) => (current?.phase === 'done' ? null : current))
    }
    window.addEventListener('hashchange', listen)
    return () => {
      clearInterval(timer)
      window.removeEventListener('hashchange', listen)
    }
  }, [])
  useEffect(() => {
    setSaved(save(profile))
  }, [profile])
  useEffect(() => {
    if (!game) return
    setProfile((p) => update(p, game))
    if (game.phase === 'done') setPanel(null)
  }, [game])

  function dismissInvite() {
    if (invite) {
      setInvite(null)
      history.replaceState(null, '', location.pathname + location.search)
    }
  }
  function start(mode: Mode) {
    const date = utcDay()
    setDay(date)
    setPanel(null)
    const target = mode === 'challenge' ? invite?.target : undefined
    const seed =
      mode === 'challenge' && invite ? invite.seed : mode === 'daily' ? date : newSeed(profile.previous)
    dismissInvite()
    setPrevious({ record: profile.record, count: Object.keys(profile.discoveries).length })
    if (mode === 'daily' && profile.daily?.seed === date) {
      setGame(profile.daily)
      play('tap', sound)
    } else {
      setGame(begin(seed, mode, Date.now(), target))
      play('start', sound)
    }
  }
  function open(panel: Panel) {
    play('tap', sound)
    setPanel(panel)
  }
  function home() {
    setPanel(null)
    setGame(null)
    play('tap', sound)
  }
  function finishEarly() {
    if (!game) return
    setProfile((p) => update(p, advance(game, Infinity)))
    home()
  }
  function change(next: Game) {
    if (next.phase === 'done') play('finish', sound)
    setGame(next)
  }
  return (
    <main
      className={
        'app ' + (profile.reduced ? 'reduced ' : '') + (playing ? 'in-game' : game ? 'end-game' : 'home')
      }
    >
      <Sky score={score} playing={!!game} />
      <header className="topbar">
        {game ? (
          <button
            className="key"
            aria-label={playing ? 'End flight' : 'Home'}
            onClick={() => (playing ? open('quit') : home())}
          >
            <Icon name="back" />
          </button>
        ) : (
          <button className="key hangar-key" onClick={() => open('hangar')}>
            <Rocket model={profile.ship} fire={false} />
            Hangar
          </button>
        )}
        <div className="top-actions">
          {!playing && (
            <button className="key" aria-label="Statistics" title="Statistics" onClick={() => open('stats')}>
              <Icon name="stats" />
            </button>
          )}
          <button
            className="key"
            aria-label={sound ? 'Mute sound' : 'Enable sound'}
            title={sound ? 'Mute sound' : 'Enable sound'}
            onClick={() => {
              play('tap', !sound)
              setProfile({ ...profile, sound: !sound })
            }}
          >
            <Icon name={sound ? 'volume' : 'muted'} />
          </button>
        </div>
      </header>
      {!game && (
        <section className="launch">
          <div className="branding">
            <Logo />
            <p className="tagline">The rarer your answer, the higher you fly!</p>
          </div>
          <div className="hero">
            <div className="rocket-bob">
              <Rocket model={profile.ship} />
              <div className="embers">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="menu">
            {invite ? (
              <>
                <div className="invite">
                  Friend challenge · {invite.target === 500 ? 'Match' : 'Beat'} {invite.target} pts
                </div>
                <button className="action gold" onClick={() => start('challenge')}>
                  <Icon name="play" />
                  Accept challenge
                </button>
                <button className="action blue" onClick={dismissInvite}>
                  Main menu
                </button>
              </>
            ) : (
              <>
                <button className="action gold" onClick={() => start('daily')}>
                  <Icon name="play" />
                  {today ? 'Daily results' : 'Daily challenge'}
                </button>
                <button className="action blue" onClick={() => start('unlimited')}>
                  <Icon name="infinity" />
                  Unlimited
                </button>
              </>
            )}
            <button className="how" onClick={() => open('help')}>
              <Icon name="help" />
              How to play
            </button>
          </div>
        </section>
      )}
      {game &&
        (playing ? (
          <Flight game={game} change={change} profile={profile} panelOpen={!!panel} />
        ) : (
          <Results
            game={game}
            profile={profile}
            start={() => start('unlimited')}
            newRecord={score > previous.record}
            unlocked={ships.filter(
              (s) => s.needs > previous.count && s.needs <= Object.keys(profile.discoveries).length,
            )}
            openHangar={() => open('hangar')}
          />
        ))}
      {panel && (
        <Modal
          panel={panel}
          profile={profile}
          close={() => setPanel(null)}
          quit={finishEarly}
          toggleMotion={() => setProfile({ ...profile, reduced: !profile.reduced })}
          equip={(ship) => {
            setProfile({ ...profile, ship })
            play('best', sound)
          }}
        />
      )}
      {!saved && !playing && (
        <div className="storage-warning">Storage unavailable · Progress lasts for this tab</div>
      )}
    </main>
  )
}
