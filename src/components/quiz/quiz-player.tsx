'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain,
  Timer,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Flag,
  Loader2,
  BookOpenText,
  Lightbulb,
  Award,
  BookOpen,
  Globe,
  Sigma,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { MathText } from '@/components/quiz/math-text'
import { api, SUBJECT_THEME, LEVEL_LABEL, OPTION_LETTERS } from '@/lib/client'
import type { PublicQuestion, AnswerFeedback, QuizMode } from '@/lib/types'
import { toast } from 'sonner'

const LETTERS = OPTION_LETTERS
const SUBJECT_ICONS = { Sigma, BookOpen, Globe } as const

export function QuizPlayer({
  sessionId,
  mode,
  subject,
  school,
  onExit,
  onFinished,
}: {
  sessionId: string
  mode: QuizMode
  subject: string
  school: string
  onExit: () => void
  onFinished: () => void
}) {
  const [question, setQuestion] = useState<PublicQuestion | null>(null)
  const [index, setIndex] = useState(0)
  const [total, setTotal] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null)
  const [checking, setChecking] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [confirmExit, setConfirmExit] = useState(false)
  const [imageOk, setImageOk] = useState(true)

  const theme = SUBJECT_THEME[subject]
  const SubjectIcon = SUBJECT_ICONS[theme.icon]

  const applyCurrent = useCallback(
    (res: Awaited<ReturnType<typeof api.current>>) => {
      if (res.finished || !res.question) {
        onFinished()
        return
      }
      setQuestion(res.question)
      setIndex(res.index ?? 0)
      setTotal(res.total ?? 10)
      setCorrectCount(res.correctCount ?? 0)
      setSelected(null)
      setFeedback(null)
      setImageOk(true)
    },
    [onFinished]
  )

  const loadCurrent = useCallback(async () => {
    try {
      applyCurrent(await api.current(sessionId))
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Greška pri učitavanju pitanja.')
    }
  }, [sessionId, applyCurrent])

  useEffect(() => {
    api
      .current(sessionId)
      .then(applyCurrent)
      .catch(err => {
        toast.error(err instanceof Error ? err.message : 'Greška pri učitavanju pitanja.')
      })
  }, [sessionId, applyCurrent])

  const canConfirm = selected !== null && !feedback && !checking && !transitioning
  const isLast = index === total - 1

  async function confirmAnswer() {
    if (selected === null || !question) return
    setChecking(true)
    try {
      const res = await api.answer(sessionId, selected)
      if (mode === 'UCENJE' && res.isCorrect !== undefined) {
        setFeedback({
          isCorrect: res.isCorrect,
          correctIndex: res.correctIndex!,
          options: res.options ?? question.options,
          solution: res.solution ?? [],
          solutionImages: res.solutionImages ?? [],
          index: res.progress?.index ?? index,
          total: res.progress?.total ?? total,
          answered: res.progress?.answered ?? index + 1,
          correctCount: res.progress?.correctCount ?? correctCount,
          finished: res.progress?.finished ?? false,
        })
        setCorrectCount(res.progress?.correctCount ?? correctCount)
      } else {
        // TEST: bez feedbacka — kratka animacija pa sljedeće
        setTransitioning(true)
        setTimeout(() => {
          if ((res.progress?.index ?? index + 1) >= total) {
            onFinished()
          } else {
            loadCurrent().finally(() => setTransitioning(false))
          }
        }, 420)
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Greška pri slanju odgovora.')
      setSelected(null)
    } finally {
      setChecking(false)
    }
  }

  function nextQuestion() {
    if (feedback?.finished) {
      onFinished()
      return
    }
    loadCurrent()
  }

  // tastatura: A-E / 1-5 za odabir, Enter za potvrdu
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (confirmExit) return
      const k = e.key.toUpperCase()
      let idx = -1
      if ((OPTION_LETTERS as readonly string[]).includes(k)) idx = (OPTION_LETTERS as readonly string[]).indexOf(k)
      if (['1', '2', '3', '4', '5'].includes(k)) idx = parseInt(k) - 1
      if (idx >= 0 && idx < (question?.options.length ?? 0) && !feedback && !transitioning) {
        setSelected(idx)
      }
      if (e.key === 'Enter') {
        if (feedback) nextQuestion()
        else if (canConfirm) confirmAnswer()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
     
  }, [question, feedback, transitioning, selected, canConfirm, confirmExit])

  const progressPct = total ? ((index + (feedback ? 1 : 0)) / total) * 100 : 0
  const modeLabel = mode === 'UCENJE' ? 'Mod učenja' : 'Mod testiranja'

  return (
    <main className="relative isolate mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-3xl flex-col px-4 pb-2 pt-5 sm:px-6">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] overflow-hidden">
        <div className={`hero-blob -top-28 left-1/2 h-64 w-64 -translate-x-1/2 bg-gradient-to-br ${theme.gradient}`} />
        <div className="quiz-grid absolute inset-0" />
      </div>

      <header className="mb-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.gradient} text-white shadow-lg shadow-black/10`}
            >
              <SubjectIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold leading-tight">
                {theme.label}{' '}
                <span className="font-medium text-muted-foreground/50">·</span>{' '}
                <span className="text-xs font-semibold text-muted-foreground">
                  {school === 'SREDNJA' ? 'Srednja škola' : 'Osnovna škola'}
                </span>
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground/70">
                {mode === 'UCENJE' ? <Brain className="h-3 w-3" /> : <Timer className="h-3 w-3" />}
                {modeLabel}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {mode === 'UCENJE' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Award className="h-3.5 w-3.5" />
                {correctCount} tačno
              </span>
            )}
            <button
              onClick={() => setConfirmExit(true)}
              aria-label="Prekini kviz"
              className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-2.5 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-border hover:bg-secondary hover:text-foreground"
            >
              <Flag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Prekini</span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div
            className="flex h-1.5 flex-1 gap-1 overflow-hidden"
            role="progressbar"
            aria-label="Napredak kviza"
            aria-valuenow={Math.round(progressPct)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            {Array.from({ length: Math.max(total, 1) }).map((_, i) => {
              const done = i < index || (i === index && !!feedback)
              const active = i === index && !feedback
              return (
                <span
                  key={i}
                  className={`h-full flex-1 rounded-full transition-colors duration-300 ${
                    active ? 'bg-primary' : done ? `bg-gradient-to-r ${theme.gradient}` : 'bg-secondary'
                  }`}
                />
              )
            })}
          </div>
          <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">
            <span className="text-sm font-extrabold text-foreground">{index + 1}</span>/{total || '—'}
          </span>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {question && (
          <motion.div
            key={`${question.id}-${index}`}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.28 }}
            className="flex flex-1 flex-col"
          >
            {question.passage && (
              <div className="mb-3.5 overflow-hidden rounded-2xl border border-amber-200/70 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/20">
                <div className="flex items-start gap-3 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                    <BookOpenText className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-amber-700/90 dark:text-amber-400">
                      Tekst za čitanje
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/85">{question.passage}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="relative overflow-hidden rounded-[26px] border bg-card shadow-[0_24px_60px_-40px_rgba(6,60,40,0.55)]">
              <div className={`h-1.5 w-full bg-gradient-to-r ${theme.gradient}`} />
              <div className="relative p-5 sm:p-7">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-5 right-2 select-none font-heading text-[110px] font-extrabold leading-none tracking-tighter text-foreground/[0.035] sm:right-4 sm:text-[132px]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="relative mb-4 flex flex-wrap items-center gap-1.5">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${theme.chip}`}>
                    {question.topic}
                  </span>
                  <span className="rounded-full border border-border/70 bg-background/60 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                    {LEVEL_LABEL[question.level] ?? question.level}
                  </span>
                  <span className="ml-auto hidden text-[11px] font-semibold text-muted-foreground/60 sm:inline">
                    Pitanje {index + 1} od {total}
                  </span>
                </div>
                <h2 className="relative text-[17px] font-semibold leading-[1.6] sm:text-lg sm:leading-[1.65]">
                  <MathText text={question.text} />
                </h2>
                {question.image && imageOk && (
                  <div className="relative mt-4 flex justify-center">
                    <img
                      src={question.image}
                      alt={`Grafik uz pitanje ${index + 1}`}
                      className="max-h-72 rounded-xl border bg-white object-contain shadow-sm dark:bg-white/95"
                      onError={() => setImageOk(false)}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 px-1">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground/70">
                Odaberi odgovor
              </p>
              {!feedback && (
                <p className="hidden text-[10.5px] font-medium text-muted-foreground/50 sm:block">
                  Tipke A–E ili 1–5
                </p>
              )}
            </div>

            <div className="mt-2 grid gap-2.5" role="radiogroup" aria-label="Odgovori" aria-busy={checking}>
              {question.options.map((opt, i) => {
                const isSelected = selected === i
                const isCorrectOpt = feedback && feedback.correctIndex === i
                const isWrongPicked = feedback && isSelected && !feedback.isCorrect
                return (
                  <button
                    key={i}
                    role="radio"
                    aria-checked={isSelected}
                    disabled={!!feedback || checking || transitioning}
                    onClick={() => setSelected(i)}
                    className={`group relative flex min-h-14 w-full items-center gap-3.5 rounded-2xl border-2 px-3.5 py-3 text-left transition-all duration-150 sm:px-4 ${
                      isCorrectOpt
                        ? 'border-emerald-500 bg-emerald-50/80 dark:border-emerald-500 dark:bg-emerald-950/35'
                        : isWrongPicked
                          ? 'shake border-red-400 bg-red-50/80 dark:border-red-500 dark:bg-red-950/25'
                          : isSelected
                            ? 'border-primary bg-primary/[0.055] shadow-md shadow-primary/10'
                            : 'border-border/80 bg-card hover:border-primary/35 hover:bg-primary/[0.03] active:scale-[0.995]'
                    } ${feedback ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold transition-colors ${
                        isCorrectOpt
                          ? 'bg-emerald-500 text-white'
                          : isWrongPicked
                            ? 'bg-red-500 text-white'
                            : isSelected
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary'
                      }`}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed sm:text-[15px]">
                      <MathText text={typeof opt === 'string' ? opt : opt.text} />
                      {typeof opt !== 'string' && opt.image && (
                        <img
                          src={opt.image}
                          alt={`Opcija ${LETTERS[i]}`}
                          className="mt-2 max-h-40 rounded-lg border bg-white object-contain dark:bg-white/95"
                        />
                      )}
                    </span>
                    {isCorrectOpt ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                    ) : isWrongPicked ? (
                      <XCircle className="h-5 w-5 shrink-0 text-red-500" />
                    ) : isSelected && !feedback ? (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-primary">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                      </span>
                    ) : (
                      <kbd className="hidden h-5 w-5 shrink-0 items-center justify-center rounded-md border border-border/70 bg-background/70 text-[10px] font-semibold text-muted-foreground/50 sm:flex">
                        {i + 1}
                      </kbd>
                    )}
                  </button>
                )
              })}
            </div>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4"
                  aria-live="polite"
                >
                  <div
                    className={`pop-in overflow-hidden rounded-2xl border-2 ${
                      feedback.isCorrect
                        ? 'border-emerald-400/80 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/25'
                        : 'border-red-300/80 bg-red-50/70 dark:border-red-700 dark:bg-red-950/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 p-4">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
                          feedback.isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                      >
                        {feedback.isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`font-bold ${
                            feedback.isCorrect
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-red-700 dark:text-red-300'
                          }`}
                        >
                          {feedback.isCorrect ? 'Tačno! Odličan odgovor.' : 'Netačno.'}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {feedback.isCorrect
                            ? 'Nastavi u istom ritmu — rješenje je ispod.'
                            : `Tačan odgovor je ${LETTERS[feedback.correctIndex]} — pogledaj rješenje.`}
                        </p>
                      </div>
                    </div>

                    {(feedback.solution.length > 0 || feedback.solutionImages.length > 0) && (
                      <div className="mx-4 mb-4 rounded-xl bg-white/80 p-4 dark:bg-black/20">
                        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                          <Lightbulb className="h-4 w-4" /> Rješenje
                        </p>
                        {feedback.solution.map((s, i) => (
                          <p key={i} className="mb-2 text-sm leading-relaxed last:mb-0">
                            <MathText text={s} />
                          </p>
                        ))}
                        {feedback.solutionImages.map(img => (
                          <img
                            key={img}
                            src={img}
                            alt="Slika uz rješenje"
                            className="mt-2 max-h-60 rounded-lg border bg-white object-contain dark:bg-white/95"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="sticky bottom-0 z-10 -mx-4 mt-5 border-t border-border/50 bg-background/85 px-4 pb-[calc(env(safe-area-inset-bottom)+0.85rem)] pt-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
              {mode === 'UCENJE' && !feedback ? (
                <Button
                  onClick={confirmAnswer}
                  disabled={!canConfirm}
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-base font-semibold shadow-xl shadow-emerald-600/20 transition-transform hover:scale-[1.005]"
                >
                  {checking ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Provjera...
                    </>
                  ) : (
                    <>
                      Provjeri odgovor
                      <ArrowRight className="ml-1 h-5 w-5" />
                    </>
                  )}
                </Button>
              ) : mode === 'UCENJE' && feedback ? (
                <Button
                  onClick={nextQuestion}
                  size="lg"
                  className="h-12 w-full rounded-2xl bg-foreground text-base font-semibold text-background shadow-xl transition-transform hover:scale-[1.005]"
                >
                  {feedback.finished ? 'Vidi rezultate' : 'Sljedeće pitanje'}
                  <ArrowRight className="ml-1 h-5 w-5" />
                </Button>
              ) : (
                !transitioning && (
                  <Button
                    onClick={confirmAnswer}
                    disabled={!canConfirm}
                    size="lg"
                    className="h-12 w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-base font-semibold text-white shadow-xl shadow-amber-600/20 transition-transform hover:scale-[1.005]"
                  >
                    {checking ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sljedeće...
                      </>
                    ) : isLast ? (
                      <>
                        Završi test
                        <Flag className="ml-1 h-5 w-5" />
                      </>
                    ) : (
                      <>
                        Sljedeće pitanje
                        <ArrowRight className="ml-1 h-5 w-5" />
                      </>
                    )}
                  </Button>
                )
              )}
              <p className="mt-2 hidden text-center text-[10.5px] text-muted-foreground/55 sm:block">
                Tipke A–E / 1–5 za odabir · Enter za potvrdu
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!question && (
        <div className="flex flex-1 items-center justify-center py-24">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Učitavam pitanje…</p>
          </div>
        </div>
      )}

      <Dialog open={confirmExit} onOpenChange={setConfirmExit}>
        <DialogContent className="rounded-3xl sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
                <Flag className="h-4.5 w-4.5" />
              </span>
              Prekini kviz?
            </DialogTitle>
            <DialogDescription>
              Trenutni progres neće biti sačuvan i rezultat neće biti evidentiran.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-row gap-2 sm:justify-center">
            <Button variant="outline" onClick={() => setConfirmExit(false)} className="flex-1 rounded-xl">
              Nastavi kviz
            </Button>
            <Button variant="destructive" onClick={onExit} className="flex-1 rounded-xl">
              Prekini
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {transitioning && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-20 flex justify-center px-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-foreground/90 px-4 py-2 text-sm font-medium text-background shadow-lg">
            <Loader2 className="h-4 w-4 animate-spin" /> Učitavam sljedeće pitanje...
          </span>
        </div>
      )}
    </main>
  )
}
