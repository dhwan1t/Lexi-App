'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card'
import { useContestStore } from '@/store/contestStore'
import { sampleQuestions } from '@/lib/contests/sampleQuestions'
import ContestCard from '@/components/contest/ContestCard'
import Leaderboard from '@/components/contest/Leaderboard'
import { Trophy, Clock, Target, Share2, RotateCcw, Play, Lock } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { useUserStore } from '@/store/userStore'
import { hasAccess } from '@/utils/planHelpers'
import UsageLimitModal from '@/components/UsageLimitModal'
import Link from 'next/link'

const CONTEST_DURATION = 600 // 10 minutes in seconds

export default function ContestPage() {
  const {
    questions,
    currentIndex,
    remainingTime,
    isRunning,
    score,
    lexPointsEarned,
    answers,
    loadQuestions,
    startContest,
    answerQuestion,
    nextQuestion,
    finishContest,
    resetContest,
    tick,
    skipQuestion,
  } = useContestStore()

  const [showResults, setShowResults] = useState(false)
  const [shareMessage, setShareMessage] = useState('')
  const { userPlan, checkContestLimit, incrementDailyContest, incrementWeeklyContest, checkAndResetDaily } = useUserStore()
  const [showLimitModal, setShowLimitModal] = useState(false)
  
  // Check daily reset on mount
  useEffect(() => {
    checkAndResetDaily()
  }, [checkAndResetDaily])

  // Load questions on mount
  useEffect(() => {
    if (questions.length === 0) {
      loadQuestions(sampleQuestions)
    }
  }, [questions.length, loadQuestions])

  // Timer tick
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      tick()
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, tick])

  // Check if contest finished
  useEffect(() => {
    if (!isRunning && currentIndex > 0) {
      setShowResults(true)
    }
  }, [isRunning, currentIndex])

  const handleStartContest = () => {
    // Check plan-based restrictions
    checkAndResetDaily()
    
    if (userPlan === 'base') {
      // Base plan: 1 contest per week
      if (!checkContestLimit()) {
        setShowLimitModal(true)
        return
      }
      incrementWeeklyContest()
    } else if (userPlan === 'plus') {
      // Plus plan: 5 contests per day
      if (!checkContestLimit()) {
        setShowLimitModal(true)
        return
      }
      incrementDailyContest()
    }
    // Premium: unlimited, no checks needed
    
    loadQuestions(sampleQuestions)
    startContest(CONTEST_DURATION)
    setShowResults(false)
  }
  
  const canJoinContest = () => {
    checkAndResetDaily()
    return checkContestLimit()
  }
  
  const getContestButtonText = () => {
    if (userPlan === 'base') {
      if (!canJoinContest()) {
        return 'Upgrade to Plus or Premium to unlock contests!'
      }
    }
    return 'Join Contest'
  }

  const handleAnswer = (answerIndex: number) => {
    answerQuestion(answerIndex)
  }

  const handleNext = () => {
    nextQuestion()
  }

  const handleSkip = () => {
    skipQuestion()
  }

  const handleFinishEarly = () => {
    finishContest()
  }

  const handleRetry = () => {
    resetContest()
    setShowResults(false)
  }

  const handleShare = () => {
    const message = `I scored ${score}/${questions.length} in Lexi Learning Contest — earned ${lexPointsEarned} Lex Points! 🏆`
    navigator.clipboard.writeText(message)
    setShareMessage('Results copied to clipboard!')
    setTimeout(() => setShareMessage(''), 3000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progressPercentage = questions.length > 0
    ? ((currentIndex + 1) / questions.length) * 100
    : 0

  const timeProgressPercentage = CONTEST_DURATION > 0
    ? (remainingTime / CONTEST_DURATION) * 100
    : 0

  // Landing view - before contest starts
  if (!isRunning && !showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-6">
              <Trophy className="h-10 w-10 text-purple-600 dark:text-purple-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Learning Contests
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Participate & compete with other learners—earn Lex Points and climb the ranks.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Main Contest Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="p-6 sm:p-8 shadow-lg rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
                    Ready to Test Your Skills?
                  </CardTitle>
                  <CardDescription className="text-base">
                    Challenge yourself with a timed learning contest
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20">
                      <Clock className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">10</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Minutes</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                      <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{sampleQuestions.length}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Questions</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20">
                      <Trophy className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                      <div>
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">10x</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Points</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">What to Expect:</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li className="flex items-start">
                        <span className="text-purple-600 dark:text-purple-400 mr-2">✓</span>
                        <span>Mix of alphanumeric sequences, synonyms, antonyms, and patterns</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-600 dark:text-purple-400 mr-2">✓</span>
                        <span>Earn 10 Lex Points for each correct answer</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-600 dark:text-purple-400 mr-2">✓</span>
                        <span>Compete for a spot on the leaderboard</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-600 dark:text-purple-400 mr-2">✓</span>
                        <span>Track your progress and improve your skills</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="pt-6">
                  {userPlan === 'base' && !canJoinContest() ? (
                    <Button
                      onClick={() => setShowLimitModal(true)}
                      disabled
                      className="w-full bg-gray-400 hover:bg-gray-400 text-white font-bold text-lg py-6 rounded-xl shadow-lg opacity-50 cursor-not-allowed pointer-events-auto"
                      size="lg"
                    >
                      <Lock className="mr-2 h-6 w-6" />
                      Upgrade to Plus or Premium to unlock contests!
                    </Button>
                  ) : (
                    <Button
                      onClick={handleStartContest}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      size="lg"
                    >
                      <Play className="mr-2 h-6 w-6" />
                      Join Contest
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>

            {/* Leaderboard */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <Leaderboard />
            </motion.div>
          </div>
        </div>
      </div>
    )
  }

  // Results view
  if (showResults) {
    const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0
    
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-5xl mx-auto px-4 py-8 md:py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-8 shadow-2xl rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader className="text-center pb-6">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-purple-100 dark:bg-purple-900/30 mx-auto mb-6">
                  <Trophy className="h-12 w-12 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Contest Complete! 🎉
                </CardTitle>
                <CardDescription className="text-lg">
                  Great job on completing the challenge!
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-8">
                {/* Score Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
                    <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">{score}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Correct Answers</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">out of {questions.length}</p>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20">
                    <p className="text-4xl font-bold text-yellow-600 dark:text-yellow-400">{lexPointsEarned}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Lex Points</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">earned</p>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                    <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">{percentage}%</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Accuracy</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">score</p>
                  </div>
                </div>

                {/* Performance Message */}
                <div className={`p-4 rounded-xl text-center ${
                  percentage >= 80
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                    : percentage >= 60
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                    : 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
                }`}>
                  <p className="font-semibold">
                    {percentage >= 80
                      ? '🌟 Outstanding! You\'re a learning champion!'
                      : percentage >= 60
                      ? '👍 Good job! Keep practicing to improve!'
                      : '💪 Nice try! Practice makes perfect!'}
                  </p>
                </div>

                {shareMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-center font-semibold"
                  >
                    {shareMessage}
                  </motion.div>
                )}
              </CardContent>

              <CardFooter className="flex flex-col sm:flex-row gap-3 pt-6">
                <Button
                  onClick={handleRetry}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl"
                  size="lg"
                >
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Try Again
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="flex-1 rounded-xl font-semibold"
                  size="lg"
                >
                  <Share2 className="mr-2 h-5 w-5" />
                  Share Results
                </Button>
              </CardFooter>
            </Card>

            {/* Updated Leaderboard */}
            <div className="mt-8">
              <Leaderboard />
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // Contest in progress
  const currentQuestion = questions[currentIndex]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header - Timer and Progress */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="p-4 shadow-lg rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Time Remaining</p>
                  <p className={`text-2xl font-bold ${
                    remainingTime < 60 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'
                  }`}>
                    {formatTime(remainingTime)}
                  </p>
                </div>
              </div>

              <div className="flex-1 max-w-md w-full">
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>Progress</span>
                  <span>{currentIndex + 1} / {questions.length}</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Score</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {score} / {questions.length}
                </p>
              </div>
            </div>

            {/* Time Progress Bar */}
            <div className="mt-4">
              <motion.div
                className="h-2 bg-purple-200 dark:bg-purple-900/30 rounded-full overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className={`h-full ${
                    timeProgressPercentage < 20
                      ? 'bg-red-500'
                      : timeProgressPercentage < 50
                      ? 'bg-yellow-500'
                      : 'bg-green-500'
                  }`}
                  initial={{ width: '100%' }}
                  animate={{ width: `${timeProgressPercentage}%` }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Question Card */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {currentQuestion && (
                <ContestCard
                  key={currentQuestion.id}
                  question={currentQuestion}
                  questionNumber={currentIndex + 1}
                  totalQuestions={questions.length}
                  onAnswer={handleAnswer}
                  onNext={handleNext}
                  onSkip={handleSkip}
                />
              )}
            </AnimatePresence>

            {/* Finish Early Button */}
            <div className="mt-6">
              <Button
                onClick={handleFinishEarly}
                variant="outline"
                className="w-full rounded-xl"
              >
                Finish Early
              </Button>
            </div>
          </div>

          {/* Leaderboard Sidebar */}
          <div className="lg:col-span-1">
            <Leaderboard />
          </div>
        </div>
      </div>
      
      <UsageLimitModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        message={
          userPlan === 'base' 
            ? "You've reached your weekly contest limit. Upgrade to Plus or Premium to unlock more contests!"
            : "You've reached your daily contest limit. Upgrade to Premium for unlimited contests!"
        }
      />
    </div>
  )
}

