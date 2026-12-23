import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { Ghost } from './Ghost'
import { RuneStone } from './RuneStone'
import { Villager } from './Villager'
import { choices, type GhostId } from './encounters'
import { logs, type VillagerLog } from './logs'
import type { Game } from './progress'
import { runeById, runes, type RuneId } from './runes'
import { criteria, score, type CriterionId, type ReframeScores } from './scoring'

type Grade = ReframeScores & { feedback: string; personalCrisis: boolean }

type Step =
  | { name: 'read' }
  | { name: 'ghosts' }
  | { name: 'runes' }
  | { name: 'reframe' }
  | { name: 'grading' }
  | { name: 'self-check' }
  | { name: 'crisis' }
  | { name: 'result'; scores: ReframeScores; feedback?: string }

const ghostChoices = choices.flatMap((choice) =>
  choice.id === 'no-ghost' ? [] : [{ ...choice, id: choice.id }],
)
const MAX_RUNES = 2

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((other) => other !== item) : [...list, item]
}

function LogCard({ log, calm }: { log: VillagerLog; calm: boolean }) {
  return (
    <section className="log">
      <Villager name={log.villager} mood={calm ? 'calm' : 'haunted'} />
      <div className="card">
        <p>
          {log.entry[0]} {log.entry[1]} <mark>{log.entry[2]}</mark>
        </p>
        <dl>
          <dt>Body</dt>
          <dd>{log.sensations.join(', ')}</dd>
          <dt>Feelings</dt>
          <dd>{log.emotions.join(', ')}</dd>
          <dt>Intensity</dt>
          <dd>{log.rating} out of 100</dd>
        </dl>
      </div>
    </section>
  )
}

function GhostStep({ log, onDone }: { log: VillagerLog; onDone: (picks: GhostId[]) => void }) {
  const [picks, setPicks] = useState<GhostId[]>([])
  const [checked, setChecked] = useState(false)
  return (
    <section className="step">
      <h2>Which ghosts are haunting {log.villager}?</h2>
      <p>There may be more than one. Look at the highlighted thought.</p>
      <div className="choices">
        {ghostChoices.map(({ id, name, ghostName, definition }) => {
          const present = log.ghosts.includes(id)
          return (
            <button
              key={id}
              type="button"
              className="choice"
              aria-pressed={picks.includes(id)}
              disabled={checked}
              onClick={() => setPicks(toggle(picks, id))}
            >
              <Ghost id={id} />
              <span>
                <strong>{name}</strong>
                <em>{ghostName}</em>
                <span className="definition">
                  {checked ? `${present ? 'Yes. ' : 'Not quite. '}${log.ghostNotes[id]}` : definition}
                </span>
              </span>
            </button>
          )
        })}
      </div>
      {checked ? (
        <button type="button" className="primary" onClick={() => onDone(picks)}>
          Open your backpack
        </button>
      ) : (
        <button
          type="button"
          className="primary"
          disabled={picks.length === 0}
          onClick={() => setChecked(true)}
        >
          Check
        </button>
      )}
    </section>
  )
}

function RuneStep({ log, onDone }: { log: VillagerLog; onDone: (picks: RuneId[]) => void }) {
  const [picks, setPicks] = useState<RuneId[]>([])
  return (
    <section className="step">
      <h2>Which runes will you use?</h2>
      <p>Pick one or two that would help {log.villager} most.</p>
      <div className="choices">
        {runes.map(({ id, name, skill, question }) => (
          <button
            key={id}
            type="button"
            className="choice"
            aria-pressed={picks.includes(id)}
            disabled={picks.length === MAX_RUNES && !picks.includes(id)}
            onClick={() => setPicks(toggle(picks, id))}
          >
            <RuneStone id={id} />
            <span>
              <strong>{name}</strong>
              <em>{skill}</em>
              <span className="definition">{question}</span>
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="primary"
        disabled={picks.length === 0}
        onClick={() => onDone(picks)}
      >
        Use {picks.length === 2 ? 'these runes' : 'this rune'}
      </button>
    </section>
  )
}

function ReframeStep({
  log,
  picks,
  draft,
  setDraft,
  busy,
  onSubmit,
}: {
  log: VillagerLog
  picks: RuneId[]
  draft: string
  setDraft: (text: string) => void
  busy: boolean
  onSubmit: () => void
}) {
  const id = useId()
  return (
    <section className="step">
      <h2>Write a fairer thought</h2>
      <ul className="backpack">
        {picks.map((rune) => (
          <li key={rune}>
            <RuneStone id={rune} />
            <span>{runeById(rune).question}</span>
          </li>
        ))}
      </ul>
      <div className="facts">
        <div>
          <strong>Supports the thought</strong>
          <ul>{log.factsFor.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </div>
        <div>
          <strong>Doesn't fit it</strong>
          <ul>{log.factsAgainst.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </div>
      </div>
      <label htmlFor={id}>What could {log.villager} think instead? One to three sentences is plenty.</label>
      <textarea
        id={id}
        aria-describedby={`${id}-note`}
        rows={5}
        maxLength={500}
        value={draft}
        disabled={busy}
        onChange={(event) => setDraft(event.target.value)}
      />
      <p id={`${id}-note`} className="small">
        Write about {log.villager}, not yourself. Your answer goes to Claude, an AI, to be graded. This
        game doesn't save it, but the AI provider may keep it for a limited time.
      </p>
      <button type="button" className="primary" disabled={busy || !draft.trim()} onClick={onSubmit}>
        {busy ? 'Reading your reframe…' : `Send it to ${log.villager}`}
      </button>
    </section>
  )
}

function SelfCheckStep({ log, onDone }: { log: VillagerLog; onDone: (scores: ReframeScores) => void }) {
  const [answers, setAnswers] = useState<Partial<Record<CriterionId, number>>>({})
  const complete = criteria.every(({ id }) => answers[id] !== undefined)
  return (
    <section className="step">
      <h2>Check your own reframe</h2>
      <p>The AI grader can't be reached right now, so this one is yours to judge.</p>
      <div className="card">
        <strong>One way to put it</strong>
        <p>{log.exampleReframe}</p>
      </div>
      {criteria.map(({ id, question }) => (
        <fieldset key={id}>
          <legend>{question}</legend>
          {['Not yet', 'Partly', 'Yes'].map((label, points) => (
            <label key={label}>
              <input
                type="radio"
                name={id}
                checked={answers[id] === points}
                onChange={() => setAnswers({ ...answers, [id]: points })}
              />
              {label}
            </label>
          ))}
        </fieldset>
      ))}
      <button
        type="button"
        className="primary"
        disabled={!complete}
        onClick={() => onDone(answers as ReframeScores)}
      >
        See {log.villager}'s flame
      </button>
    </section>
  )
}

function LogScreen({ log, game, last, onNext }: { log: VillagerLog; game: Game; last: boolean; onNext: () => void }) {
  const [step, setStep] = useState<Step>({ name: 'read' })
  const [ghosts, setGhosts] = useState<GhostId[]>([])
  const [picks, setPicks] = useState<RuneId[]>([])
  const [draft, setDraft] = useState('')
  const stepRef = useRef<HTMLDivElement>(null)

  const result = step.name === 'result' ? score(log, ghosts, picks, step.scores) : null

  // 'grading' keeps the reframe on screen, so it isn't a move to a new step.
  const place = step.name === 'grading' ? 'reframe' : step.name
  useEffect(() => {
    if (place === 'read' || place === 'result') window.scrollTo(0, 0)
    else stepRef.current?.scrollIntoView({ block: 'start' })
    if (place !== 'read') stepRef.current?.focus({ preventScroll: true })
  }, [place])

  function finish(scores: ReframeScores, feedback?: string) {
    game.earn(log.id, score(log, ghosts, picks, scores).drop)
    setStep({ name: 'result', scores, feedback })
  }

  async function submit() {
    setStep({ name: 'grading' })
    try {
      const response = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logId: log.id, reframe: draft }),
      })
      if (!response.ok) throw new Error(`Grader answered ${response.status}`)
      const { feedback, personalCrisis, ...scores } = (await response.json()) as Grade
      if (personalCrisis) setStep({ name: 'crisis' })
      else finish(scores, feedback)
    } catch {
      setStep({ name: 'self-check' })
    }
  }

  return (
    <main>
      <h1>{log.villager}'s log</h1>
      <LogCard log={log} calm={result !== null && result.drop >= 25} />

      <div ref={stepRef} tabIndex={-1} className="step-holder">
        {step.name === 'read' && (
          <button type="button" className="primary" onClick={() => setStep({ name: 'ghosts' })}>
            Look for ghosts
          </button>
        )}
        {step.name === 'ghosts' && (
          <GhostStep
            log={log}
            onDone={(found) => {
              setGhosts(found)
              game.meet(...log.ghosts)
              setStep({ name: 'runes' })
            }}
          />
        )}
        {step.name === 'runes' && (
          <RuneStep
            log={log}
            onDone={(chosen) => {
              setPicks(chosen)
              setStep({ name: 'reframe' })
            }}
          />
        )}
        {(step.name === 'reframe' || step.name === 'grading') && (
          <ReframeStep
            log={log}
            picks={picks}
            draft={draft}
            setDraft={setDraft}
            busy={step.name === 'grading'}
            onSubmit={submit}
          />
        )}
        {step.name === 'self-check' && <SelfCheckStep log={log} onDone={finish} />}
        {step.name === 'crisis' && (
          <section className="step">
            <h2>Let's pause the game</h2>
            <p>
              It sounds like this might be about you, and that matters more than a score. If you're in
              danger or thinking about hurting yourself, please reach out to someone now.
            </p>
            <p>
              In the US, call or text <a href="tel:988">988</a>. Elsewhere, find a helpline at{' '}
              <a href="https://findahelpline.com">findahelpline.com</a>. In an emergency, call your local
              emergency number.
            </p>
            <button type="button" className="primary" onClick={() => setStep({ name: 'reframe' })}>
              Back to {log.villager}
            </button>
          </section>
        )}
        {step.name === 'result' && result && (
          <section className="step">
            <h2>
              {result.drop > 0
                ? `${log.villager}'s feeling eased by ${result.drop} points`
                : `${log.villager} still feels the same`}
            </h2>
            <div className="meter" role="img" aria-label={`Intensity went from ${log.rating} to ${result.after} out of 100`}>
              <div
                className="meter-fill"
                style={{ '--before': `${log.rating}%`, '--after': `${result.after}%` } as CSSProperties}
              />
              <span>
                {log.rating} → {result.after}
              </span>
            </div>
            <p className="xp">+{result.drop} XP</p>
            {step.feedback && <p>{step.feedback}</p>}
            <ul className="scores">
              <li>Ghosts named: {result.ghostPoints} of 8</li>
              <li>Runes chosen: {result.runePoints} of 7</li>
              <li>Reframe: {result.reframePoints} of 35</li>
            </ul>
            <ul className="scores">
              {criteria.map(({ id, label }) => (
                <li key={id}>
                  {label}: {['not yet', 'partly', 'yes'][step.scores[id]]}
                </li>
              ))}
            </ul>
            <p className="small">The feeling doesn't drop to zero. A fairer thought eases it without erasing it.</p>
            <div className="actions">
              <button type="button" className="primary" onClick={onNext}>
                {last ? 'Finish' : 'Next log'}
              </button>
              <button type="button" className="tab" onClick={() => setStep({ name: 'reframe' })}>
                Improve the reframe
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export function LogFlow({ game }: { game: Game }) {
  const [index, setIndex] = useState(0)
  const log = logs[index]

  if (!log) {
    return (
      <main>
        <h1>Three logs answered</h1>
        <div className="village">
          {logs.map(({ villager }) => (
            <Villager key={villager} name={villager} mood="calm" />
          ))}
        </div>
        <p>You've earned {game.xp} XP so far.</p>
        <p>
          What you just did is a full CBT thought log: notice the thought, name what's distorting it,
          weigh it, and answer it fairly. It works on your own thoughts too, whenever you want to try.
        </p>
        <a className="primary" href="#/">
          Back to the start
        </a>
      </main>
    )
  }

  return (
    <LogScreen
      key={log.id}
      log={log}
      game={game}
      last={index === logs.length - 1}
      onNext={() => setIndex(index + 1)}
    />
  )
}
