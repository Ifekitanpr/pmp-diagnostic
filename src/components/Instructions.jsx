export default function Instructions({ userType, onBegin }) {
  const isCatB = userType.category === 'B'

  const rules = [
    { icon: '📝', text: '30 PMP-style questions split evenly across People, Process & Business Environment domains.' },
    { icon: '⏱️', text: 'A timer tracks how long you spend on each question. Answer at exam pace — easy (45–60s), moderate (60–90s), difficult (90–120s).' },
    { icon: '🎯', text: 'After each question, rate your confidence: Low, Medium, or High. This is critical — honest self-assessment is as important as the answer.' },
    { icon: '🧠', text: '15 active recall checks follow the MCQ section — testing whether you can retrieve and explain concepts, not just recognise them.' },
    { icon: '📊', text: 'Your score is built from Performance (65%), Recall (15%), Pacing (10%), and Confidence Calibration (10%).' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">CS</span>
          </div>
          <span className="font-bold text-gray-900">CertSprints</span>
          <span className="ml-auto text-xs text-gray-400">Step 2 of 3</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-10">
        {/* Learner type badge */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-8 flex items-center gap-4">
          <span className="text-3xl">{userType.emoji}</span>
          <div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Your learner type</p>
            <p className="font-bold text-gray-900">{userType.label}</p>
            <p className="text-sm text-brand-700 italic">{userType.quote}</p>
          </div>
          <span className={`ml-auto text-xs font-bold px-3 py-1 rounded-full ${
            userType.category === 'A' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
          }`}>
            Category {userType.category} · {userType.difficulty}
          </span>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
            Before you begin
          </h1>
          <p className="text-gray-500">
            This is a <strong>diagnostic instrument</strong>, not a quiz.
            It is designed to tell you where you really are — not where you hope to be.
          </p>
        </div>

        {/* Rules */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 space-y-4">
          <h2 className="font-bold text-gray-900 mb-4">How this works</h2>
          {rules.map((r, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-xl flex-shrink-0">{r.icon}</span>
              <p className="text-sm text-gray-600">{r.text}</p>
            </div>
          ))}
        </div>

        {/* Category-specific note */}
        {isCatB ? (
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 mb-8">
            <p className="font-bold text-orange-800 mb-1">⚠️ Category B — Difficult Scenario Mode</p>
            <p className="text-sm text-orange-700">
              Your assessment includes difficult PMP scenario questions that test PMI mindset, not just
              real-world instincts. Many experienced project managers are surprised by how the PMI
              "right answer" differs from what they would do in practice. This is intentional — and
              the most valuable insight the diagnostic can give you.
            </p>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-8">
            <p className="font-bold text-green-800 mb-1">✅ Category A — Foundation Assessment Mode</p>
            <p className="text-sm text-green-700">
              Your assessment uses easy-to-moderate concept and terminology questions calibrated for
              learners new to PMP. The goal is to understand your current baseline, not to overwhelm you.
              Be honest with your confidence ratings — that data is just as valuable as the answers.
            </p>
          </div>
        )}

        {/* Honesty note */}
        <div className="bg-gray-100 rounded-xl p-4 mb-8 text-center">
          <p className="text-sm text-gray-600">
            <strong>Honest by design:</strong> No learner is ever told "exam-ready" from this diagnostic alone.
            Your score is always <strong>Provisional</strong>. The goal is to find the right next sprint — not to inflate your confidence.
          </p>
        </div>

        {/* Begin button */}
        <button
          onClick={onBegin}
          className="w-full bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200"
        >
          Begin Assessment →
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">≈ 25–30 minutes · Answer at exam pace</p>
      </div>
    </div>
  )
}
