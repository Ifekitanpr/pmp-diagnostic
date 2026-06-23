import { useState } from 'react'
import Landing          from './components/Landing'
import UserTypeSelection from './components/UserTypeSelection'
import Instructions     from './components/Instructions'
import Assessment       from './components/Assessment'
import RecallSection    from './components/RecallSection'
import Report           from './components/Report'
import { getQuestions } from './data/questions'
import { RECALL_CHECKS } from './data/recallChecks'

const VIEWS = {
  LANDING:     'landing',
  USER_TYPE:   'userType',
  INSTRUCTIONS:'instructions',
  ASSESSMENT:  'assessment',
  RECALL:      'recall',
  CALCULATING: 'calculating',
  REPORT:      'report',
}

export default function App() {
  const [view,          setView]          = useState(VIEWS.LANDING)
  const [userType,      setUserType]      = useState(null)
  const [questions,     setQuestions]     = useState([])
  const [mcqAnswers,    setMcqAnswers]    = useState([])
  const [recallAnswers, setRecallAnswers] = useState([])

  const handleStart = () => setView(VIEWS.USER_TYPE)

  const handleUserType = (ut) => {
    setUserType(ut)
    setQuestions(getQuestions(ut.category))
    setView(VIEWS.INSTRUCTIONS)
  }

  const handleBegin = () => setView(VIEWS.ASSESSMENT)

  const handleAssessmentComplete = (answers) => {
    setMcqAnswers(answers)
    setView(VIEWS.RECALL)
  }

  const handleRecallComplete = (rAnswers) => {
    setRecallAnswers(rAnswers)
    setView(VIEWS.CALCULATING)
    setTimeout(() => setView(VIEWS.REPORT), 1800)
  }

  const handleRetake = () => {
    setUserType(null)
    setQuestions([])
    setMcqAnswers([])
    setRecallAnswers([])
    setView(VIEWS.LANDING)
  }

  if (view === VIEWS.LANDING)
    return <Landing onStart={handleStart} />

  if (view === VIEWS.USER_TYPE)
    return <UserTypeSelection onSelect={handleUserType} />

  if (view === VIEWS.INSTRUCTIONS)
    return <Instructions userType={userType} onBegin={handleBegin} />

  if (view === VIEWS.ASSESSMENT)
    return <Assessment questions={questions} onComplete={handleAssessmentComplete} />

  if (view === VIEWS.RECALL)
    return <RecallSection checks={RECALL_CHECKS} onComplete={handleRecallComplete} />

  if (view === VIEWS.CALCULATING)
    return <CalculatingScreen />

  if (view === VIEWS.REPORT)
    return (
      <Report
        answers={mcqAnswers}
        recallAnswers={recallAnswers}
        userType={userType}
        onRetake={handleRetake}
      />
    )

  return null
}

function CalculatingScreen() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-6 px-4">
      <div className="w-16 h-16 rounded-2xl bg-brand-600 flex items-center justify-center animate-pulse">
        <span className="text-white font-bold text-xl">CS</span>
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Calculating your results…</h2>
        <p className="text-gray-500 text-sm">Applying ECO-weighted scoring, confidence calibration, and pacing analysis.</p>
      </div>
      <div className="flex gap-2 mt-2">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-brand-500 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
