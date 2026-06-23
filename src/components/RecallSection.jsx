import { useState, useEffect } from 'react'

const DOMAIN_COLORS = {
  people:   'bg-blue-100 text-blue-700',
  process:  'bg-purple-100 text-purple-700',
  business: 'bg-amber-100 text-amber-700',
}
const DOMAIN_LABELS = { people: 'People', process: 'Process', business: 'Business Environment' }

const TYPE_INFO = {
  recognition: { label: 'Recognition Recall', badge: 'bg-sky-100 text-sky-700',    desc: 'Select the correct concept.' },
  prompted:    { label: 'Prompted Recall',     badge: 'bg-violet-100 text-violet-700', desc: 'Produce the answer from a clue.' },
  active:      { label: 'Active Recall',       badge: 'bg-rose-100 text-rose-700',  desc: 'Explain or apply the concept.' },
}

export default function RecallSection({ checks, onComplete }) {
  const [idx,           setIdx]           = useState(0)
  const [phase,         setPhase]         = useState('answer') // 'answer' | 'reveal' | 'rate'
  const [mcqSelected,   setMcqSelected]   = useState(null)
  const [textInput,     setTextInput]     = useState('')
  const [answers,       setAnswers]       = useState([])
  const check = checks[idx]

  useEffect(() => {
    setPhase('answer')
    setMcqSelected(null)
    setTextInput('')
  }, [idx])

  const handleMCQ = (i) => {
    if (phase !== 'answer') return
    setMcqSelected(i)
    setTimeout(() => setPhase('reveal'), 600)
  }

  const handleReveal = () => setPhase('reveal')

  const handleRate = (selfScore) => {
    const ans = {
      checkId: check.id,
      domain:  check.domain,
      type:    check.type,
      score:   selfScore,
    }
    const newAnswers = [...answers, ans]
    setAnswers(newAnswers)
    if (idx + 1 < checks.length) {
      setIdx(idx + 1)
    } else {
      onComplete(newAnswers)
    }
  }

  const typeInfo = TYPE_INFO[check.type]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Recall Check {idx + 1} of {checks.length}
            </span>
            <span className="text-xs bg-indigo-100 text-indigo-700 font-semibold px-2 py-0.5 rounded-full">
              Active Recall
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(idx / checks.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6">

        {/* Context card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 fade-in">
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DOMAIN_COLORS[check.domain]}`}>
              {DOMAIN_LABELS[check.domain]}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeInfo.badge}`}>
              {typeInfo.label}
            </span>
          </div>

          <p className="text-base md:text-lg font-semibold text-gray-900 mb-2">{check.question}</p>
          <p className="text-xs text-gray-400 mb-5">{typeInfo.desc}</p>

          {/* Recognition MCQ */}
          {check.type === 'recognition' && phase === 'answer' && (
            <div className="space-y-3">
              {check.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleMCQ(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-150 flex items-center gap-3 ${
                    mcqSelected === i ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-brand-300 hover:bg-gray-50'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    mcqSelected === i ? 'border-brand-500 bg-brand-500 text-white' : 'border-gray-300 text-gray-500'
                  }`}>{String.fromCharCode(65+i)}</span>
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Recognition result */}
          {check.type === 'recognition' && phase === 'reveal' && (
            <div className="space-y-3">
              {check.options.map((opt, i) => (
                <div key={i} className={`px-4 py-3 rounded-xl border-2 text-sm font-medium flex items-center gap-3 ${
                  i === check.correct
                    ? 'border-green-400 bg-green-50 text-green-800'
                    : i === mcqSelected
                    ? 'border-red-300 bg-red-50 text-red-700'
                    : 'border-gray-100 bg-gray-50 text-gray-400'
                }`}>
                  <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    i === check.correct ? 'border-green-500 bg-green-500 text-white' : i === mcqSelected ? 'border-red-400 bg-red-400 text-white' : 'border-gray-300 text-gray-400'
                  }`}>{String.fromCharCode(65+i)}</span>
                  {opt}
                </div>
              ))}
              <div className="bg-gray-50 rounded-xl p-4 mt-3 text-sm text-gray-600">
                <strong>Model answer:</strong> {check.modelAnswer}
              </div>
              <SelfRateButtons onRate={handleRate} isRecognition mcqCorrect={mcqSelected === check.correct} />
            </div>
          )}

          {/* Prompted / Active — answer phase */}
          {(check.type === 'prompted' || check.type === 'active') && phase === 'answer' && (
            <div>
              <div className="bg-gray-50 rounded-xl p-4 mb-4 text-sm text-gray-600">
                <span className="font-semibold">Hint: </span>{check.prompt}
              </div>
              <textarea
                value={textInput}
                onChange={e => setTextInput(e.target.value)}
                placeholder="Type your answer here... Be as detailed as you can."
                rows={4}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none"
              />
              <button
                onClick={handleReveal}
                disabled={textInput.trim().length < 3}
                className={`w-full mt-3 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                  textInput.trim().length >= 3
                    ? 'bg-brand-600 text-white hover:bg-brand-700'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Reveal Model Answer
              </button>
            </div>
          )}

          {/* Prompted / Active — reveal phase */}
          {(check.type === 'prompted' || check.type === 'active') && phase === 'reveal' && (
            <div className="space-y-4">
              {textInput && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm">
                  <p className="font-semibold text-blue-800 mb-1">Your answer:</p>
                  <p className="text-blue-700 whitespace-pre-wrap">{textInput}</p>
                </div>
              )}
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm">
                <p className="font-semibold text-green-800 mb-1">Model answer:</p>
                <p className="text-green-700">{check.modelAnswer}</p>
                {check.keywords && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="text-xs text-green-600 font-semibold">Key terms:</span>
                    {check.keywords.map(k => (
                      <span key={k} className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{k}</span>
                    ))}
                  </div>
                )}
              </div>
              <SelfRateButtons onRate={handleRate} isRecognition={false} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SelfRateButtons({ onRate, isRecognition, mcqCorrect }) {
  if (isRecognition) {
    // Auto-score based on correctness
    const score = mcqCorrect ? 100 : 0
    return (
      <button
        onClick={() => onRate(score)}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl transition-all duration-200"
      >
        Continue →
      </button>
    )
  }

  return (
    <div>
      <p className="text-sm font-semibold text-gray-800 mb-3 text-center">
        How well did your answer cover the key points?
      </p>
      <div className="grid grid-cols-3 gap-3">
        {[
          { score: 90,  label: 'Got it',      emoji: '💯', sub: 'Covered most key points' },
          { score: 60,  label: 'Partial',      emoji: '🤔', sub: 'Missed some key points' },
          { score: 20,  label: 'Struggled',   emoji: '😬', sub: 'Mostly off-track' },
        ].map(r => (
          <button
            key={r.label}
            onClick={() => onRate(r.score)}
            className="flex flex-col items-center gap-1 py-3 rounded-xl border-2 border-gray-200 hover:border-brand-400 hover:bg-brand-50 transition-all duration-150 active:scale-95"
          >
            <span className="text-2xl">{r.emoji}</span>
            <span className="font-bold text-gray-900 text-xs">{r.label}</span>
            <span className="text-xs text-gray-400 text-center leading-tight">{r.sub}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
