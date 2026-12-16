'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { PRICE_KM } from '@/lib/pricing'

type Question = {
  subject: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

const QUESTIONS: Question[] = [
  {
    subject: 'Matematika',
    question: 'Kolika je vrijednost izraza 2³ + 4 · 3?',
    options: ['20', '24', '28', '32'],
    correctIndex: 0,
    explanation: '2³ = 8, a 4 · 3 = 12. Saberemo: 8 + 12 = 20.',
  },
  {
    subject: 'Matematika',
    question: 'Riješi jednačinu 3x − 7 = 8.',
    options: ['x = 3', 'x = 5', 'x = 7', 'x = 15'],
    correctIndex: 1,
    explanation: 'Dodaj 7 na obje strane: 3x = 15. Podijeli sa 3: x = 5.',
  },
  {
    subject: 'Bosanski jezik',
    question: 'Koja je rečenica pravilno napisana?',
    options: [
      'Ne znam da li ću doći.',
      'Neznam da li ću doći.',
      'Ne znam dali ću doći.',
      'Neznam dali ću doći.',
    ],
    correctIndex: 0,
    explanation: 'Riječca „ne“ piše se odvojeno od glagola, a veznik „da li“ također odvojeno.',
  },
  {
    subject: 'Bosanski jezik',
    question: 'Ko je autor romana „Zmaj od Bosne“?',
    options: ['Ivan Mažuranić', 'Josip Eugen Tomić', 'Petar Kočić', 'Branko Ćopić'],
    correctIndex: 1,
    explanation: 'Roman „Zmaj od Bosne“ napisao je Josip Eugen Tomić.',
  },
  {
    subject: 'Engleski jezik',
    question: 'Choose the correct sentence.',
    options: [
      "She don't like coffee.",
      "She doesn't likes coffee.",
      "She doesn't like coffee.",
      'She not like coffee.',
    ],
    correctIndex: 2,
    explanation: 'Treće lice jednine u negaciji koristi „doesn’t“ + osnovni glagol: She doesn’t like coffee.',
  },
]

export function DemoQuiz() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = QUESTIONS[current]
  const isCorrect = selected === question.correctIndex

  function choose(index: number) {
    if (selected !== null) return
    setSelected(index)
    if (index === question.correctIndex) setScore(value => value + 1)
  }

  function next() {
    if (current === QUESTIONS.length - 1) {
      setFinished(true)
      return
    }
    setCurrent(value => value + 1)
    setSelected(null)
  }

  function restart() {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  const message =
    score === QUESTIONS.length
      ? 'Odlično! Ovo je odličan početak — uz redovnu vježbu rezultat može samo rasti.'
      : score >= 3
        ? 'Solidan početak. Fokusiraj se na oblasti u kojima gubiš bodove i vježbaj pod vremenom.'
        : 'Ne brini — cilj je da naučiš. Kreni od osnova, vježbaj malo svaki dan i prati napredak.'

  return (
    <section className="mt-12 rounded-3xl border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Probni kviz</p>
          <h2 className="mt-1 font-heading text-xl font-extrabold tracking-tight sm:text-2xl">
            Provjeri se u 5 pitanja
          </h2>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-secondary-foreground">
          Bez prijave
        </span>
      </div>

      {finished ? (
        <div className="mt-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Rezultat</p>
          <div className="mt-1 flex items-end gap-2">
            <span className="font-heading text-5xl font-extrabold leading-none">{score}</span>
            <span className="pb-1 text-sm font-bold text-muted-foreground">/ {QUESTIONS.length}</span>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{message}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild className="rounded-xl">
              <Link href="/">
                Napravi nalog i vježbaj dalje
                <ArrowRight />
              </Link>
            </Button>
            <Button type="button" variant="outline" className="rounded-xl" onClick={restart}>
              <RotateCcw />
              Pokušaj ponovo
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Prvih 24 sata je probno. Puni pristup je {PRICE_KM} KM do kraja školske godine.
          </p>
        </div>
      ) : (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>{question.subject}</span>
            <span>
              {current + 1} / {QUESTIONS.length}
            </span>
          </div>
          <div className="mt-2 flex gap-1.5" aria-hidden="true">
            {QUESTIONS.map((item, index) => (
              <span
                key={item.question}
                className={cn(
                  'h-1.5 flex-1 rounded-full',
                  index < current ? 'bg-primary' : index === current ? 'bg-primary/50' : 'bg-border'
                )}
              />
            ))}
          </div>

          <p className="mt-4 text-base font-bold leading-snug">{question.question}</p>

          <div className="mt-3 grid gap-2">
            {question.options.map((option, index) => {
              const showAnswer = selected !== null
              const optionCorrect = index === question.correctIndex
              const optionSelected = index === selected
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(index)}
                  disabled={showAnswer}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left text-sm font-semibold transition-colors disabled:cursor-default',
                    !showAnswer && 'border-border bg-background hover:border-primary/40 hover:bg-secondary/40',
                    showAnswer && optionCorrect && 'border-emerald-500 bg-emerald-50 text-emerald-950',
                    showAnswer && optionSelected && !optionCorrect && 'border-red-400 bg-red-50 text-red-950',
                    showAnswer && !optionCorrect && !optionSelected && 'border-border bg-background opacity-60'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold',
                      showAnswer && optionCorrect
                        ? 'bg-emerald-500 text-white'
                        : showAnswer && optionSelected
                          ? 'bg-red-500 text-white'
                          : 'bg-secondary text-muted-foreground'
                    )}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {showAnswer && optionCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {showAnswer && optionSelected && !optionCorrect && <XCircle className="h-4 w-4 shrink-0 text-red-500" />}
                </button>
              )
            })}
          </div>

          {selected !== null && (
            <div className="mt-3 rounded-xl border bg-secondary/40 p-3" aria-live="polite">
              <p className={cn('text-sm font-bold', isCorrect ? 'text-emerald-700' : 'text-red-600')}>
                {isCorrect ? 'Tačno!' : 'Nije tačno.'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{question.explanation}</p>
              <Button type="button" size="sm" className="mt-3 rounded-lg" onClick={next}>
                {current === QUESTIONS.length - 1 ? 'Pogledaj rezultat' : 'Sljedeće pitanje'}
                <ArrowRight />
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
