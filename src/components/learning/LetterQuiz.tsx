'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { useSettingsStore } from '@/store/settingsStore'
import { Button } from '@/components/ui/button'
import { Check, X, Volume2, RotateCcw } from 'lucide-react'
import { ALPHABET_DATA, getRandomConfusableLetter } from '@/data/learningData'
import { useLearningStore } from '@/store/learningStore'
import { motion, AnimatePresence } from 'framer-motion'

interface LetterQuizProps {
  onComplete?: () => void
}

export default function LetterQuiz({ onComplete }: LetterQuizProps) {
  const { recordQuizAttempt, alphabetProgress, addStar } = useLearningStore()
  const { text } = useSettingsStore()
  const [selectedFont, setSelectedFont] = useState<'default' | 'lexend' | 'opendyslexic' | 'comic-neue' | 'arial' | 'georgia'>(text?.font || 'lexend')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)
  const [options, setOptions] = useState<string[]>([])
  const [targetLetter, setTargetLetter] = useState('')
  const [confusableLetter, setConfusableLetter] = useState('')
  
  const TOTAL_QUESTIONS = 10
  
  // Get letters with confusable pairs
  const lettersWithConfusables = ALPHABET_DATA.filter(d => d.confusableWith && d.confusableWith.length > 0)

  // Generate new question with confusable pair
  const generateNewQuestion = () => {
    if (lettersWithConfusables.length === 0) return
    
    // Pick a random letter that has confusables
    const randomLetter = lettersWithConfusables[Math.floor(Math.random() * lettersWithConfusables.length)]
    const target = randomLetter.lowercase
    
    // Get a confusable letter
    const confusables = randomLetter.confusableWith || []
    const confusable = confusables[Math.floor(Math.random() * confusables.length)]
    
    setTargetLetter(target)
    setConfusableLetter(confusable)
    
    // Randomize order
    const opts = [target, confusable].sort(() => Math.random() - 0.5)
    setOptions(opts)
  }

  useEffect(() => {
    generateNewQuestion()
  }, [currentQuestionIndex])

  const speakQuestion = () => {
    if ('speechSynthesis' in window && targetLetter) {
      const utterance = new SpeechSynthesisUtterance(
        `Select the letter ${targetLetter.toUpperCase()}`
      )
      utterance.rate = 0.8
      window.speechSynthesis.speak(utterance)
    }
  }

  useEffect(() => {
    if (targetLetter) {
      speakQuestion()
    }
  }, [targetLetter])

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    const correct = answer === targetLetter
    setIsCorrect(correct)
    
    // Record attempt for the target letter
    const letterData = ALPHABET_DATA.find(d => d.lowercase === targetLetter)
    if (letterData) {
      recordQuizAttempt(letterData.letter, correct)
    }
    
    if (correct) {
      setScore(score + 1)
      addStar()
      
      // Speak encouragement
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance('Correct! Well done!')
        utterance.rate = 0.9
        window.speechSynthesis.speak(utterance)
      }
    } else {
      // Speak correction with the wrong letter identified
      if ('speechSynthesis' in window) {
        const wrongLetter = answer.toUpperCase()
        const utterance = new SpeechSynthesisUtterance(
          `That's the letter ${wrongLetter}. Try again!`
        )
        utterance.rate = 0.9
        window.speechSynthesis.speak(utterance)
      }
    }

    // Move to next question after delay
    setTimeout(() => {
      if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setSelectedAnswer(null)
        setIsCorrect(null)
      } else {
        setQuizComplete(true)
      }
    }, correct ? 1500 : 2000) // Longer delay for wrong answers
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsCorrect(null)
    setScore(0)
    setQuizComplete(false)
    generateNewQuestion()
  }

  const handleFinish = () => {
    onComplete?.()
  }

  if (quizComplete) {
    const percentage = (score / TOTAL_QUESTIONS) * 100
    const passed = percentage >= 70

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="shadow-xl border-2">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <div className={`text-6xl ${passed ? 'text-green-500' : 'text-orange-500'}`}>
              {passed ? '🎉' : '💪'}
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">
                {passed ? 'Excellent Work!' : 'Keep Practicing!'}
              </h2>
              <p className="text-xl text-muted-foreground">
                You got {score} out of {TOTAL_QUESTIONS} correct
              </p>
              <div className="text-4xl font-bold text-primary">
                {percentage}%
              </div>
            </div>

            {passed && (
              <div className="bg-green-500/10 border-2 border-green-500 rounded-lg p-4">
                <p className="text-green-700 dark:text-green-400 font-semibold">
                  Great job! You're getting better at recognizing confusable letters!
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleRestart} variant="outline" size="lg" className="h-12">
                <RotateCcw className="h-5 w-5 mr-2" />
                Try Again
              </Button>
              <Button onClick={handleFinish} size="lg" className="h-12">
                Continue Learning
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Font selector */}
      <div className="flex items-center justify-end gap-2">
        <label className="text-xs text-muted-foreground">Font</label>
        <select
          value={selectedFont}
          onChange={(e) => setSelectedFont(e.target.value as any)}
          className="h-7 rounded-md border px-2 text-xs bg-white shadow-sm border-gray-300 focus:ring-2 focus:ring-blue-500"
        >
          <option value="default">Default</option>
          <option value="lexend">Lexend-Regular</option>
          <option value="opendyslexic">OpenDyslexic-Regular</option>
          <option value="comic-neue">ComicNeue-Regular</option>
        </select>
      </div>
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Question {currentQuestionIndex + 1} of {TOTAL_QUESTIONS}</span>
        <span>Score: {score}/{TOTAL_QUESTIONS}</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100}%` }}
        />
      </div>

      {/* Quiz Info */}
      <div className="text-center bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          💡 This quiz focuses on letters that look similar (like <strong>b/d</strong>, <strong>p/q</strong>, <strong>m/n</strong>)
        </p>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="shadow-xl border-2">
            <CardContent className="p-8 md:p-12">
              <div className="text-center space-y-8">
                {/* Question */}
                <div className="space-y-4">
                  <h2 className={`text-2xl md:text-3xl font-bold ${selectedFont === 'default' ? '' : selectedFont === 'lexend' ? 'font-lexend' : selectedFont === 'opendyslexic' ? 'font-opendyslexic' : 'font-comic-neue'}`}>
                    Select the letter:
                  </h2>
                  <div className="text-6xl md:text-7xl font-bold text-primary">
                    {targetLetter.toUpperCase()}
                  </div>
                  
                  <Button
                    onClick={speakQuestion}
                    variant="ghost"
                    size="sm"
                  >
                    <Volume2 className="h-5 w-5 mr-2" />
                    Listen
                  </Button>
                </div>

                {/* Options */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-md mx-auto">
                  {options.map((option, index) => {
                    const isSelected = selectedAnswer === option
                    const showFeedback = isSelected && isCorrect !== null
                    const isWrongAnswer = selectedAnswer && !isSelected && isCorrect === false
                    
                    return (
                      <motion.button
                        key={index}
                        onClick={() => !selectedAnswer && handleAnswer(option)}
                        disabled={selectedAnswer !== null}
                        whileHover={!selectedAnswer ? { scale: 1.05 } : {}}
                        whileTap={!selectedAnswer ? { scale: 0.95 } : {}}
                        className={`
                          aspect-square rounded-2xl border-4 font-bold text-6xl md:text-7xl
                          transition-all duration-300 relative ${selectedFont === 'default' ? '' : selectedFont === 'lexend' ? 'font-lexend' : selectedFont === 'opendyslexic' ? 'font-opendyslexic' : 'font-comic-neue'}
                          ${!showFeedback && !isWrongAnswer && 'border-border bg-background hover:border-primary hover:bg-primary/5'}
                          ${showFeedback && isCorrect && 'border-green-500 bg-green-500/10'}
                          ${showFeedback && !isCorrect && 'border-red-500 bg-red-500/10'}
                          ${isWrongAnswer && option === targetLetter && 'border-green-500/50 bg-green-500/5'}
                          ${selectedAnswer && !isSelected && isCorrect && 'opacity-30'}
                          disabled:cursor-not-allowed
                        `}
                      >
                        {option}
                        
                        {showFeedback && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute inset-0 flex items-center justify-center bg-white/90 dark:bg-black/90 rounded-xl"
                          >
                            {isCorrect ? (
                              <Check className="h-16 w-16 text-green-500" />
                            ) : (
                              <X className="h-16 w-16 text-red-500" />
                            )}
                          </motion.div>
                        )}
                        
                        {/* Show correct answer hint when wrong */}
                        {isWrongAnswer && option === targetLetter && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute -top-2 -right-2"
                          >
                            <div className="bg-green-500 text-white rounded-full p-1">
                              <Check className="h-4 w-4" />
                            </div>
                          </motion.div>
                        )}
                      </motion.button>
                    )
                  })}
                </div>

                {/* Feedback message */}
                {isCorrect !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-lg md:text-xl font-semibold p-4 rounded-lg ${
                      isCorrect 
                        ? 'text-green-700 dark:text-green-400 bg-green-500/10' 
                        : 'text-red-700 dark:text-red-400 bg-red-500/10'
                    }`}
                  >
                    {isCorrect 
                      ? '✓ Correct! Well done!' 
                      : `✗ That's the letter "${selectedAnswer?.toUpperCase()}". The correct answer is "${targetLetter.toUpperCase()}"`
                    }
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
