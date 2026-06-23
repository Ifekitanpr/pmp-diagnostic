export default function Landing({ onStart }) {
  const features = [
    { icon: '🎯', label: 'PMP Baseline Readiness Score' },
    { icon: '📊', label: 'Strongest & Weakest Domain' },
    { icon: '🏷️', label: 'Readiness Band Classification' },
    { icon: '⚠️', label: 'False-Confidence Risk Flag' },
    { icon: '🚀', label: 'Recommended Next Sprint' },
    { icon: '✅', label: "Today's First Action" },
  ]

  const steps = [
    { n: '1', title: 'Select Your Type', desc: 'Tell us where you are in your PMP journey.' },
    { n: '2', title: 'Take the Assessment', desc: '30 questions + 15 recall checks. Timed, confidence-rated.' },
    { n: '3', title: 'Get Your Report', desc: 'Full score breakdown with your personalised sprint plan.' },
  ]

  const trustStats = [
    { value: '30', label: 'PMP-Style Questions' },
    { value: '15', label: 'Active Recall Checks' },
    { value: '4', label: 'Score Components' },
    { value: '25–30', label: 'Minutes to Complete' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">

      {/* ── Navbar ─────────────────────────────────────────────── */}
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CS</span>
          </div>
          <span className="font-bold text-gray-900 text-lg">CertSprints</span>
        </div>
        <span className="text-xs bg-brand-100 text-brand-700 font-semibold px-3 py-1 rounded-full">
          Free Diagnostic
        </span>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pt-12 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-2 rounded-full mb-6">
          <span>⚡</span> Grounded in PMBOK® 8 &amp; ECO 2026
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Are you ready for<br />
          <span className="text-brand-600">the PMP® exam?</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
          Take CertSprints' free PMP Diagnostic Assessment and discover exactly
          where you stand, what is holding you back, and what sprint to start next.
        </p>
        <p className="text-sm text-gray-500 mb-10">
          This is <strong>not</strong> a simple quiz. It measures how you perform, retrieve,
          pace, and calibrate your confidence — just like the real exam.
        </p>

        <button
          onClick={onStart}
          className="inline-flex items-center gap-3 bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200"
        >
          Take the Free PMP Diagnostic
          <span className="text-2xl">→</span>
        </button>

        <p className="mt-4 text-sm text-gray-400">Free · No account required · 25–30 min</p>
      </section>

      {/* ── What you'll discover ───────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">
          What you'll discover
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.label} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3 shadow-sm">
              <span className="text-2xl">{f.icon}</span>
              <span className="text-sm font-semibold text-gray-700">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="bg-brand-600 rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {trustStats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold text-white">{s.value}</p>
              <p className="text-sm text-brand-200 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">How it works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-brand-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {s.n}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Scoring explainer ────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">How your score is built</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { pct: '65%', label: 'Performance', desc: 'Difficulty-weighted accuracy across People, Process & Business Environment domains.' },
              { pct: '15%', label: 'Recall',       desc: 'Active retrieval — not passive recognition. Can you explain it, not just recognise it?' },
              { pct: '10%', label: 'Pacing',        desc: 'Can you answer under real PMP exam timing pressure?' },
              { pct: '10%', label: 'Confidence Calibration', desc: 'Do you know when you know — and when you\'re guessing?' },
            ].map(c => (
              <div key={c.label} className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-brand-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{c.pct}</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">{c.label}</p>
                  <p className="text-sm text-gray-500">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-gray-400 text-center">
            Domain scores are ECO 2026 weighted: People 33% · Process 41% · Business Environment 26%
          </p>
        </div>
      </section>

      {/* ── Honesty note ─────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
          <p className="text-amber-800 font-semibold">
            🔒 Honest by design: No learner is ever told "you are exam-ready" from this diagnostic alone.
            The strongest output is "ready for readiness validation."
          </p>
          <p className="text-amber-700 text-sm mt-2">
            A 30-question diagnostic cannot honestly predict a 180-question outcome.
            This score is always <strong>Provisional</strong>.
          </p>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────── */}
      <section className="bg-brand-700 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-4">
          Ready to find out where you really stand?
        </h2>
        <p className="text-brand-200 mb-8">Free · 25–30 minutes · Instant results</p>
        <button
          onClick={onStart}
          className="inline-flex items-center gap-3 bg-white text-brand-700 font-bold text-lg px-10 py-4 rounded-2xl shadow-lg hover:bg-brand-50 active:scale-95 transition-all duration-200"
        >
          Take the Free PMP Diagnostic →
        </button>
      </section>
    </div>
  )
}
