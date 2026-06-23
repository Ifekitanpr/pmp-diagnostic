import { useState } from 'react'

const USER_TYPES = [
  {
    id: 'explorer', label: 'Explorer', category: 'A', emoji: '🧭',
    quote: '"I know nothing about PMP."',
    desc: 'Completely new to PMP. Haven\'t read or studied anything yet.',
    difficulty: 'Easy–Moderate',
    diffColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'beginner', label: 'Beginner', category: 'A', emoji: '📖',
    quote: '"I started reading but I\'m confused."',
    desc: 'Have watched some videos or read a bit, but feel lost on many concepts.',
    difficulty: 'Easy–Moderate',
    diffColor: 'text-green-600 bg-green-50',
  },
  {
    id: 'builder', label: 'Builder', category: 'B', emoji: '🏗️',
    quote: '"I finished a class but haven\'t practised enough."',
    desc: 'Completed a PMP prep class or course, but haven\'t done enough practice questions.',
    difficulty: 'Difficult',
    diffColor: 'text-orange-600 bg-orange-50',
  },
  {
    id: 'experienced', label: 'Experienced Practitioner', category: 'B', emoji: '💼',
    quote: '"I\'ve managed projects for years. I don\'t think I need to read much."',
    desc: 'Strong real-world PM experience but limited formal PMP study.',
    difficulty: 'Difficult',
    diffColor: 'text-orange-600 bg-orange-50',
  },
  {
    id: 'validator', label: 'Validator', category: 'B', emoji: '📋',
    quote: '"I\'ve done a prep class and read the books & PMBOK."',
    desc: 'Studied thoroughly — prep class, PMBOK, study guides. Ready to validate.',
    difficulty: 'Difficult',
    diffColor: 'text-orange-600 bg-orange-50',
  },
  {
    id: 'almostready', label: 'Almost Ready', category: 'B', emoji: '⏱️',
    quote: '"My exam is soon and I\'ve done mocks."',
    desc: 'Exam date is approaching. Have completed at least one full mock exam.',
    difficulty: 'Difficult',
    diffColor: 'text-orange-600 bg-orange-50',
  },
  {
    id: 'recovery', label: 'Recovery Learner', category: 'B', emoji: '🔁',
    quote: '"I failed the PMP exam."',
    desc: 'Previously attempted the PMP and did not pass. Returning to prepare again.',
    difficulty: 'Difficult',
    diffColor: 'text-orange-600 bg-orange-50',
  },
]

export default function UserTypeSelection({ onSelect }) {
  const [selected, setSelected] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">CS</span>
          </div>
          <span className="font-bold text-gray-900">CertSprints</span>
          <span className="ml-auto text-xs text-gray-400">Step 1 of 3</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            Step 1 — Where are you in your PMP journey?
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
            Select your learner type
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            This sets the <strong>difficulty calibration</strong> of your assessment and the
            routing rules applied to your results. Choose the option that best describes you right now.
          </p>
        </div>

        {/* Category A */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-full">Category A</span>
            <span className="text-xs text-gray-400">Easy-to-Moderate concept questions</span>
          </div>
          <div className="grid gap-3">
            {USER_TYPES.filter(u => u.category === 'A').map(u => (
              <UserTypeCard key={u.id} ut={u} selected={selected} onSelect={setSelected} />
            ))}
          </div>
        </div>

        {/* Category B */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full">Category B</span>
            <span className="text-xs text-gray-400">Difficult PMP scenario questions with timing &amp; confidence calibration</span>
          </div>
          <div className="grid gap-3">
            {USER_TYPES.filter(u => u.category === 'B').map(u => (
              <UserTypeCard key={u.id} ut={u} selected={selected} onSelect={setSelected} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="sticky bottom-6">
          <button
            disabled={!selected}
            onClick={() => onSelect(USER_TYPES.find(u => u.id === selected))}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-200 shadow-lg ${
              selected
                ? 'bg-brand-600 hover:bg-brand-700 text-white hover:shadow-xl active:scale-95'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {selected
              ? `Continue as ${USER_TYPES.find(u => u.id === selected)?.label} →`
              : 'Select a learner type to continue'}
          </button>
        </div>
      </div>
    </div>
  )
}

function UserTypeCard({ ut, selected, onSelect }) {
  const isSelected = selected === ut.id
  return (
    <button
      onClick={() => onSelect(ut.id)}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-150 answer-option ${
        isSelected
          ? 'border-brand-500 bg-brand-50 shadow-md'
          : 'border-gray-200 bg-white hover:border-brand-300 hover:bg-gray-50'
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="text-2xl mt-0.5">{ut.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-gray-900">{ut.label}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ut.diffColor}`}>
              {ut.difficulty}
            </span>
          </div>
          <p className="text-sm text-brand-700 font-medium italic mt-0.5">{ut.quote}</p>
          <p className="text-xs text-gray-500 mt-1">{ut.desc}</p>
        </div>
        <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 transition-all ${
          isSelected ? 'border-brand-500 bg-brand-500' : 'border-gray-300'
        }`}>
          {isSelected && (
            <svg className="w-full h-full text-white" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M5 10l3.5 3.5L15 7"/>
            </svg>
          )}
        </div>
      </div>
    </button>
  )
}
