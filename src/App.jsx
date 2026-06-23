import { useState, useEffect, useCallback, useRef } from 'react'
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
  const reportTimeoutRef = useRef(null)

  // Push a real history entry per step so the browser back/forward
  // buttons walk through the flow instead of doing nothing (SPA == one URL).
  const goTo = useCallback((nextView) => {
    window.history.pushState({ view: nextView }, '')
    setView(nextView)
  }, [])

  useEffect(() => {
    window.history.replaceState({ view: VIEWS.LANDING }, '')

    const onPopState = (e) => {
      // A pending "calculating -> report" transition is no longer valid
      // once the user has navigated elsewhere via back/forward.
      if (reportTimeoutRef.current) {
        clearTimeout(reportTimeoutRef.current)
        reportTimeoutRef.current = null
      }
      setView(e.state?.view || VIEWS.LANDING)
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleStart = () => goTo(VIEWS.USER_TYPE)

  const handleUserType = (ut) => {
    setUserType(ut)
    setQuestions(getQuestions(ut.category))
    goTo(VIEWS.INSTRUCTIONS)
  }

  const handleBegin = () => goTo(VIEWS.ASSESSMENT)

  const handleAssessmentComplete = (answers) => {
    setMcqAnswers(answers)
    goTo(VIEWS.RECALL)
  }

  const handleRecallComplete = (rAnswers) => {
    setRecallAnswers(rAnswers)
    // Calculating is a transient screen, not a real step: keep it off the
    // history stack so "back" from the report skips straight to recall.
    setView(VIEWS.CALCULATING)
    reportTimeoutRef.current = setTimeout(() => {
      reportTimeoutRef.current = null
      goTo(VIEWS.REPORT)
    }, 1800)
  }

  const handleRetake = () => {
    setUserType(null)
    setQuestions([])
    setMcqAnswers([])
    setRecallAnswers([])
    goTo(VIEWS.LANDING)
  }

  if (view === VIEWS.LANDING)
    return <Landing onStart={handleStart} />

  if (view === VIEWS.USER_TYPE)
    return <UserTypeSelection onSelect={handleUserType} />

  if (view === VIEWS.INSTRUCTIONS)
    return userType
      ? <Instructions userType={userType} onBegin={handleBegin} />
      : <Landing onStart={handleStart} />

  if (view === VIEWS.ASSESSMENT)
    return questions.length > 0
      ? <Assessment questions={questions} onComplete={handleAssessmentComplete} />
      : <Landing onStart={handleStart} />

  if (view === VIEWS.RECALL)
    return <RecallSection checks={RECALL_CHECKS} onComplete={handleRecallComplete} />

  if (view === VIEWS.CALCULATING)
    return <CalculatingScreen />

  if (view === VIEWS.REPORT)
    return userType && mcqAnswers.length > 0
      ? (
        <Report
          answers={mcqAnswers}
          recallAnswers={recallAnswers}
          userType={userType}
          onRetake={handleRetake}
        />
      )
      : <Landing onStart={handleStart} />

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
