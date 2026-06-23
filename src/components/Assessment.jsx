import { useState, useEffect, useRef, useCallback } from 'react'

const TIMING_TARGETS = { easy: 60, moderate: 90, difficult: 120 }
const DOMAIN_LABELS  = { people: 'People', process: 'Process', business: 'Business Environment' }
const DOMAIN_COLORS  = { people: 'bg-blue-100 text-blue-700', process: 'bg-purple-100 text-purple-700', business: 'bg-amber-100 text-amber-700' }

export default function Assessment({ questions, onComplete }) {
  const [qIndex,      setQIndex]      = useState(0)
  const [selected,    setSelected]    = useState(null)
  const [showResult,  setShowResult]  = useState(false)
  const [showConf,    setShowConf]    = useState(false)
  const [elapsed,     setElapsed]     = useState(0)
  const [answers,     setAnswers]     = useState([])
  const startRef = useRef(Date.now())

  const q = questions[qIndex]
  const target = TIMING_TARGETS[q.difficulty]

  // Reset timer each question
  useEffect(() => {
    startRef.current = Date.now()
    setElapsed(0)
    setSelected(null)
    setShowResult(false)
    setShowConf(false)
  }, [qIndex])

  // Tick every second
  useEffect(() => {
    if (showConf || showResult) return
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 1000)
    return () => clearInterval(id)
  }, [qIndex, showConf, showResult])

  const handleAnswer = useCallback((idx) => {
    if (showResult) return
    const timeSpent = Math.floor((Date.now() - startRef.current) / 1000)
    setSelected(idx)
    setShowResult(true)
    setElapsed(timeSpent)

    // Brief pause then show confidence prompt
    setTimeout(() => setShowConf(true), 800)
  }, [showResult])

  const handleConfidence = (conf) => {
    const timeSpent = elapsed
    const isCorrect = selected === q.correct
    const answer = {
      questionId:  q.id,
      domain:      q.domain,
      difficulty:  q.difficulty,
      weight:      q.weight,
      isCorrect,
      timeSpent,
      confidence:  conf,
      skipped:     false,
    }
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)

    if (qIndex + 1 < questions.length) {
      setQIndex(qIndex + 1)
    } else {
      onComplete(newAnswers)
    }
  }

  // Timer colour
  const timerPct   = Math.min(elapsed / (target * 1.5), 1)
  const timerColor = elapsed <= target ? 'text-green-600' : elapsed <= target * 1.3 ? 'text-amber-500' : 'text-red-500'

  const domains  = ['people','process','business']
  const domainOf = (d) => domains.indexOf(d)
  const donePerDomain = (d) => answers.filter(a => a.domain === d).length
  const currentDomainIdx = domainOf(q.domain)

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">Question {qIndex + 1} of {questions.length}</span>
            <span className={`text-sm font-bold tabular-nums ${timerColor}`}>{elapsed}s</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-brand-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((qIndex) / questions.length) * 100}%` }}
            />
          </div>
          {/* Domain mini-progress */}
          <div className="flex gap-2 mt-2">
            {domains.map((d, i) => (
              <div key={d} className="flex items-center gap-1 text-xs text-gray-400">
                <span className={`font-semibold ${i === currentDomainIdx ? 'text-gray-700' : ''}`}>
                  {DOMAIN_LABELS[d].split(' ')[0]}
                </span>
                <span>{donePerDomain(d)}/10</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6">

        {/* Question card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 fade-in">
          {/* Meta */}
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DOMAIN_COLORS[q.domain]}`}>
              {DOMAIN_LABELS[q.domain]}
            </span>
            <span className="text-xs text-gray-400 capitalize">
              {q.difficulty} · {target}s target
            </span>
            {/* Timer ring */}
            <div className="ml-auto">
              <TimerRing elapsed={elapsed} target={target} />
            </div>
          </div>

          <p className="text-base md:text-lg font-semibold text-gray-900 leading-relaxed mb-6">{q.text}</p>

          {/* Options */}
          <div className="space-y-3">
            {q.options.map((opt, i) => {
              let base = 'answer-option w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm font-medium transition-all duration-150 flex items-start gap-3'
              let variant = 'border-gray-200 bg-white hover:border-brand-400 hover:bg-brand-50 text-gray-700'

              if (showResult) {
                if (i === q.correct)                     variant = 'border-green-400 bg-green-50 text-green-800'
                else if (i === selected && !showResult)  variant = 'border-red-400 bg-red-50 text-red-800'
                else if (i === selected)                 variant = 'border-red-400 bg-red-50 text-red-800'
                else                                     variant = 'border-gray-100 bg-gray-50 text-gray-400'
              } else if (selected === i) {
                variant = 'border-brand-500 bg-brand-50 text-brand-800 selected'
              }

              return (
                <button key={i} onClick={() => handleAnswer(i)} className={`${base} ${variant}`} disabled={showResult}>
                  <span className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 ${
                    showResult
                      ? i === q.correct
                        ? 'border-green-500 bg-green-500 text-white'
                        : i === selected
                        ? 'border-red-400 bg-red-400 text-white'
                        : 'border-gray-300 text-gray-400'
                      : selected === i
                      ? 'border-brand-500 bg-brand-500 text-white'
                      : 'border-gray-300 text-gray-500'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{opt}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Result explanation */}
        {showResult && !showConf && (
          <div className={`rounded-xl p-4 mb-4 text-sm fade-in ${
            selected === q.correct ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            <p className="font-bold mb-1">{selected === q.correct ? '✅ Correct!' : '❌ Incorrect'}</p>
            <p>{q.explanation}</p>
          </div>
        )}

        {/* Confidence prompt */}
        {showConf && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 fade-in">
            <p className="font-bold text-gray-900 mb-1">How confident were you in that answer?</p>
            <p className="text-xs text-gray-500 mb-4">
              Be honest — this calibration data is as important as your answer. It reveals false confidence patterns.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { level: 'low',    label: 'Low',    emoji: '😅', desc: 'Guessing or unsure' },
                { level: 'medium', label: 'Medium', emoji: '🤔', desc: 'Some confidence' },
                { level: 'high',   label: 'High',   emoji: '💪', desc: 'Very confident' },
              ].map(c => (
                <button
                  key={c.level}
                  onClick={() => handleConfidence(c.level)}
                  className="flex flex-col items-center gap-1 py-4 px-2 rounded-xl border-2 border-gray-200 hover:border-brand-400 hover:bg-brand-50 transition-all duration-150 active:scale-95"
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <span className="font-bold text-gray-900 text-sm">{c.label}</span>
                  <span className="text-xs text-gray-400">{c.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function TimerRing({ elapsed, target }) {
  const size   = 36
  const stroke = 3
  const r      = (size - stroke) / 2
  const circ   = 2 * Math.PI * r
  const fill   = Math.min(elapsed / (target * 1.5), 1)
  const offset = circ * (1 - fill)
  const color  = elapsed <= target ? '#16a34a' : elapsed <= target * 1.3 ? '#f59e0b' : '#ef4444'

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        className="timer-ring"
      />
    </svg>
  )
}
