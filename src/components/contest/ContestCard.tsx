'use client'

import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Question } from '@/lib/contests/sampleQuestions'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Check, X } from 'lucide-react'

interface ContestCardProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  onAnswer: (answerIndex: number) => void
  onNext: () => void
  onSkip: () => void
  disabled?: boolean
}

export default function ContestCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onNext,
  onSkip,
  disabled = false,
}: ContestCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [hasAnswered, setHasAnswered] = useState(false)

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null)
    setIsCorrect(null)
    setHasAnswered(false)
  }, [question.id])

  const handleSelectAnswer = (index: number) => {
    if (hasAnswered || disabled) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null || hasAnswered || disabled) return
    
    const correct = selectedAnswer === question.correctIndex
    setIsCorrect(correct)
    setHasAnswered(true)
    onAnswer(selectedAnswer)

    // Auto-advance after showing feedback
    setTimeout(() => {
      onNext()
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleSelectAnswer(index)
    }
  }

  const getQuestionTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      alphanumeric: 'Sequence',
      synonym: 'Synonym',
      antonym: 'Antonym',
      pattern: 'Pattern',
      mcq: 'Multiple Choice',
    }
    return labels[type] || type
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <Card className="w-full shadow-lg rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
              {getQuestionTypeLabel(question.type)}
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Question {questionNumber} of {totalQuestions}
            </span>
          </div>
          <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">
            {question.prompt}
          </CardTitle>
          {question.difficulty && (
            <CardDescription className="text-sm">
              Difficulty: <span className="capitalize font-medium">{question.difficulty}</span>
            </CardDescription>
          )}
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Options */}
          <div className="grid gap-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrectAnswer = index === question.correctIndex
              const showFeedback = hasAnswered

              return (
                <motion.button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  disabled={hasAnswered || disabled}
                  whileHover={!hasAnswered && !disabled ? { scale: 1.02 } : {}}
                  whileTap={!hasAnswered && !disabled ? { scale: 0.98 } : {}}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                    showFeedback
                      ? isCorrectAnswer
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : isSelected
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50'
                      : isSelected
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-purple-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  } ${hasAnswered || disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  aria-label={`Option ${index + 1}: ${option}`}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex-1 ${
                      showFeedback && isCorrectAnswer
                        ? 'font-semibold text-green-700 dark:text-green-300'
                        : showFeedback && isSelected
                        ? 'font-semibold text-red-700 dark:text-red-300'
                        : 'text-gray-900 dark:text-gray-100'
                    }`}>
                      {option}
                    </span>
                    {showFeedback && isCorrectAnswer && (
                      <Check className="h-5 w-5 text-green-600 dark:text-green-400 ml-2" />
                    )}
                    {showFeedback && isSelected && !isCorrectAnswer && (
                      <X className="h-5 w-5 text-red-600 dark:text-red-400 ml-2" />
                    )}
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Feedback Message */}
          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-lg text-center font-semibold ${
                isCorrect
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                  : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
              }`}
            >
              {isCorrect ? '✅ Correct! Well done!' : '❌ Incorrect. The correct answer is highlighted.'}
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSubmit}
              disabled={selectedAnswer === null || hasAnswered || disabled}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl"
              size="lg"
            >
              Submit Answer
            </Button>
            <Button
              onClick={onSkip}
              disabled={hasAnswered || disabled}
              variant="outline"
              className="rounded-xl"
              size="lg"
            >
              Skip
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

