import { computeScores, getBand, getRiskLevel, getReliabilityLadder } from '../utils/scoring'

const DOMAIN_LABELS = { people: 'People', process: 'Process', business: 'Business Environment' }

export default function Report({ answers, recallAnswers, userType, onRetake }) {
  const scores = computeScores(answers, recallAnswers)
  const rawBand = getBand(scores.composite, userType.category)
  const BAND_CLASSES = {
    red:    'bg-red-50 border-red-300 text-red-900',
    orange: 'bg-orange-50 border-orange-300 text-orange-900',
    yellow: 'bg-yellow-50 border-yellow-300 text-yellow-900',
    blue:   'bg-blue-50 border-blue-300 text-blue-900',
    green:  'bg-green-50 border-green-300 text-green-900',
  }
  const band = { ...rawBand, color: BAND_CLASSES[rawBand.color] || BAND_CLASSES.blue }
  const risks  = getRiskLevel(scores)
  const ladder = getReliabilityLadder()

  const COMPONENTS = [
    { key: 'performance', label: 'Performance',            weight: '65%', value: scores.performance, color: 'bg-blue-500' },
    { key: 'recall',      label: 'Recall',                 weight: '15%', value: scores.recall,      color: 'bg-violet-500' },
    { key: 'pacing',      label: 'Pacing',                 weight: '10%', value: scores.pacing,      color: 'bg-amber-500' },
    { key: 'confidence',  label: 'Confidence Calibration', weight: '10%', value: scores.confidence,  color: 'bg-rose-500' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pb-24">

      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">CS</span>
          </div>
          <span className="font-bold text-gray-900">CertSprints</span>
          <span className="ml-auto text-xs bg-brand-100 text-brand-700 font-semibold px-2.5 py-1 rounded-full">
            Diagnostic Report
          </span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-8 space-y-6">

        {/* ── Hero score ─────────────────────────────────────── */}
        <div className={`rounded-2xl p-6 text-center border-2 ${band.color}`}>
          <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-70">Your Readiness Band</p>
          <p className="text-3xl font-extrabold mb-1">{band.title}</p>
          <p className="text-sm opacity-80 max-w-md mx-auto">{band.meaning}</p>
          <div className="mt-4 inline-flex items-center justify-center gap-3">
            <div className="text-5xl font-extrabold">{Math.round(scores.composite)}</div>
            <div className="text-left">
              <p className="text-xs opacity-60 font-semibold uppercase">Composite</p>
              <p className="text-xs opacity-60">out of 100</p>
            </div>
          </div>
        </div>

        {/* ── Risk flags ────────────────────────────────────── */}
        {risks.length > 0 && (
          <div className="space-y-3">
            {risks.map((r, i) => (
              <div key={i} className={`rounded-xl p-4 border ${r.level === 'high' ? 'bg-red-50 border-red-200' : r.level === 'low' ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                <p className={`font-bold text-sm ${r.level === 'high' ? 'text-red-800' : r.level === 'low' ? 'text-green-800' : 'text-amber-800'}`}>
                  {r.level === 'high' ? '🚨' : r.level === 'low' ? '✅' : '⚠️'} {r.label}
                </p>
                <p className={`text-xs mt-1 ${r.level === 'high' ? 'text-red-700' : r.level === 'low' ? 'text-green-700' : 'text-amber-700'}`}>{r.detail}</p>
              </div>
            ))}
          </div>
        )}

        {/* ── Score components ──────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-5">Score Breakdown</h2>
          <div className="space-y-4">
            {COMPONENTS.map(c => (
              <div key={c.key}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-800">{c.label}</span>
                    <span className="text-xs text-gray-400 font-semibold">{c.weight}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900 tabular-nums">{Math.round(c.value)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className={`${c.color} h-2.5 rounded-full transition-all duration-700`}
                    style={{ width: `${c.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Domain breakdown ──────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-5">Domain Performance</h2>
          <div className="space-y-4">
            {scores.domains.map(d => {
              const isBest  = d.domain === scores.strongest?.domain
              const isWorst = d.domain === scores.weakest?.domain
              return (
                <div key={d.domain}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-800">{DOMAIN_LABELS[d.domain]}</span>
                      {isBest  && <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-semibold">Strongest</span>}
                      {isWorst && <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-semibold">Weakest</span>}
                    </div>
                    <span className="text-sm font-bold text-gray-900 tabular-nums">{Math.round(d.score)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-700 ${
                        isBest ? 'bg-green-500' : isWorst ? 'bg-red-400' : 'bg-brand-500'
                      }`}
                      style={{ width: `${d.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">ECO weight {d.ecoWeight}%</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── False confidence detail ───────────────────────── */}
        {scores.falseConfidenceCount > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
            <p className="font-bold text-red-800 mb-1">🎯 False Confidence: {scores.falseConfidenceCount} instance{scores.falseConfidenceCount > 1 ? 's' : ''}</p>
            <p className="text-sm text-red-700">
              You answered incorrectly while rating yourself as <strong>High</strong> confidence.
              This is the single most dangerous pattern for PMP candidates — you are most likely to fail on
              questions you feel certain about. These gaps must be targeted first.
            </p>
          </div>
        )}

        {/* ── Reliability ladder ────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-2">Reliability Ladder</h2>
          <p className="text-xs text-gray-400 mb-5">Where this result sits in the diagnostic reliability hierarchy</p>
          <div className="space-y-3">
            {ladder.map((l, i) => (
              <div key={l.level} className={`flex items-center gap-3 p-3 rounded-xl border ${
                i === 0 ? 'border-brand-300 bg-brand-50' : 'border-gray-100 bg-gray-50 opacity-50'
              }`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  i === 0 ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>{i + 1}</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{l.level}</p>
                  <p className="text-xs text-gray-500">{l.desc}</p>
                </div>
                {i === 0 && <span className="ml-auto text-xs bg-brand-600 text-white px-2 py-0.5 rounded-full font-semibold">You are here</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ── Recommended action ────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-2">Recommended Next Step</h2>
          <p className="text-gray-600 text-sm mb-4">{band.action}</p>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-4">
            <p className="text-xs font-bold text-brand-700 uppercase tracking-wide mb-1">Today's first action</p>
            <p className="text-brand-900 font-semibold text-sm">{band.message}</p>
          </div>
        </div>

        {/* ── Weakest domain sprint ─────────────────────────── */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <p className="font-bold text-amber-900 mb-1">
            📌 Focus Domain: {DOMAIN_LABELS[scores.weakest?.domain]}
          </p>
          <p className="text-sm text-amber-800">
            Your weakest domain based on ECO-weighted performance. Start your sprint here before addressing
            other knowledge gaps.
          </p>
        </div>

        {/* ── CTA ──────────────────────────────────────────── */}
        <div className="bg-brand-700 rounded-2xl p-6 text-center">
          <p className="text-white font-extrabold text-xl mb-1">{band.cta}</p>
          <p className="text-brand-200 text-sm mb-5">
            Your score is Provisional — validated only after full mock exams.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onRetake}
              className="px-6 py-3 rounded-xl bg-white text-brand-700 font-bold text-sm hover:bg-brand-50 active:scale-95 transition-all"
            >
              Retake Diagnostic
            </button>
            <button
              className="px-6 py-3 rounded-xl bg-brand-500 text-white font-bold text-sm hover:bg-brand-400 active:scale-95 transition-all"
            >
              Start My Sprint Plan →
            </button>
          </div>
        </div>

        {/* ── Honesty note ─────────────────────────────────── */}
        <p className="text-center text-xs text-gray-400 pb-4">
          This is a Provisional result. No diagnostic can predict a 180-question exam outcome.
          CertSprints never tells a learner they are "exam-ready" from a diagnostic alone.
        </p>
      </div>
    </div>
  )
}
