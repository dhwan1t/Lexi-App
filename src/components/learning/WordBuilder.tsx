'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Volume2, RotateCcw, Sparkles } from 'lucide-react'
import { getWordsForDifficulty } from '@/data/learningData'
import { useLearningStore } from '@/store/learningStore'
import { motion, AnimatePresence } from 'framer-motion'

interface WordBuilderProps {
  difficulty: number
  onComplete?: () => void
}

export default function WordBuilder({ difficulty, onComplete }: WordBuilderProps) {
  const { completeWord, addStar } = useLearningStore()
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [userWord, setUserWord] = useState<string[]>([])
  const [availableLetters, setAvailableLetters] = useState<string[]>([])
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [showHint, setShowHint] = useState(false)
  
  const words = getWordsForDifficulty(difficulty)
  const currentWord = words[currentWordIndex]?.word || ''
  const totalWords = Math.min(words.length, 10) // Limit to 10 words per difficulty

  useEffect(() => {
    if (currentWord) {
      // Shuffle letters
      const letters = currentWord.split('').sort(() => Math.random() - 0.5)
      setAvailableLetters(letters)
      setUserWord([])
      setIsCorrect(null)
      setShowHint(false)
    }
  }, [currentWord])

  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word)
      utterance.rate = 0.7
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleLetterClick = (letter: string, index: number) => {
    setUserWord([...userWord, letter])
    setAvailableLetters(availableLetters.filter((_, i) => i !== index))
  }

  const handleRemoveLetter = (index: number) => {
    const letter = userWord[index]
    setAvailableLetters([...availableLetters, letter])
    setUserWord(userWord.filter((_, i) => i !== index))
  }

  const handleCheck = () => {
    const userAnswer = userWord.join('')
    const correct = userAnswer === currentWord
    setIsCorrect(correct)

    if (correct) {
      setScore(score + 1)
      addStar()
      completeWord(currentWord, difficulty)
      speakWord('Excellent! ' + currentWord)

      setTimeout(() => {
        if (currentWordIndex < totalWords - 1) {
          setCurrentWordIndex(currentWordIndex + 1)
        } else {
          onComplete?.()
        }
      }, 2000)
    } else {
      speakWord('Try again')
    }
  }

  const handleReset = () => {
    const letters = currentWord.split('').sort(() => Math.random() - 0.5)
    setAvailableLetters(letters)
    setUserWord([])
    setIsCorrect(null)
  }

  const handleShowHint = () => {
    setShowHint(true)
    speakWord(currentWord)
  }

  if (!currentWord) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">No words available for this difficulty level.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Word {currentWordIndex + 1} of {totalWords}</span>
        <span>Score: {score}/{totalWords}</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${((currentWordIndex + 1) / totalWords) * 100}%` }}
        />
      </div>

      {/* Main card */}
      <Card className="shadow-xl border-2">
        <CardContent className="p-6 md:p-10">
          <div className="space-y-8">
            {/* Instructions */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold font-lexend">
                Build the Word
              </h2>
              <p className="text-muted-foreground">
                Tap the letters below to form the word
              </p>
              <Button onClick={handleShowHint} variant="ghost" size="sm">
                <Volume2 className="h-4 w-4 mr-2" />
                Hear the word
              </Button>
            </div>

            {/* User's word area */}
            <div className="min-h-24 flex items-center justify-center gap-2 p-4 bg-muted/50 rounded-xl border-2 border-dashed border-border">
              <AnimatePresence>
                {userWord.length === 0 ? (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-muted-foreground"
                  >
                    Tap letters to build your word
                  </motion.p>
                ) : (
                  userWord.map((letter, index) => (
                    <motion.button
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      onClick={() => handleRemoveLetter(index)}
                      className="w-14 h-14 md:w-16 md:h-16 bg-primary text-primary-foreground rounded-lg text-2xl md:text-3xl font-bold font-lexend hover:bg-primary/80 transition-colors"
                    >
                      {letter}
                    </motion.button>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Available letters */}
            <div className="flex flex-wrap gap-3 justify-center">
              {availableLetters.map((letter, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleLetterClick(letter, index)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 md:w-16 md:h-16 bg-background border-2 border-border rounded-lg text-2xl md:text-3xl font-bold font-lexend hover:border-primary hover:bg-primary/5 transition-all"
                >
                  {letter}
                </motion.button>
              ))}
            </div>

            {/* Hint */}
            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center bg-blue-500/10 border border-blue-500/20 rounded-lg p-3"
              >
                <p className="text-blue-700 dark:text-blue-300 text-sm">
                  <Sparkles className="h-4 w-4 inline mr-1" />
                  Hint: The word is "{currentWord}"
                </p>
              </motion.div>
            )}

            {/* Feedback */}
            {isCorrect !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`text-center p-4 rounded-lg border-2 ${
                  isCorrect
                    ? 'bg-green-500/10 border-green-500'
                    : 'bg-red-500/10 border-red-500'
                }`}
              >
                <div className={`flex items-center justify-center gap-2 text-lg font-semibold ${
                  isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                }`}>
                  {isCorrect ? (
                    <>
                      <Check className="h-6 w-6" />
                      Perfect! You spelled "{currentWord}" correctly!
                    </>
                  ) : (
                    <>Try again!</>
                  )}
                </div>
              </motion.div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={handleReset}
                variant="outline"
                size="lg"
                className="h-12"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Reset
              </Button>
              <Button
                onClick={handleCheck}
                disabled={userWord.length !== currentWord.length}
                size="lg"
                className="h-12"
              >
                <Check className="h-5 w-5 mr-2" />
                Check Answer
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
