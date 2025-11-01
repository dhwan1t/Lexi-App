'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Volume2, Check, X } from 'lucide-react'
import { ALPHABET_DATA } from '@/data/learningData'
import { useLearningStore } from '@/store/learningStore'
import { motion, AnimatePresence } from 'framer-motion'

interface AlphabetCardProps {
  onComplete?: () => void
}

export default function AlphabetCard({ onComplete }: AlphabetCardProps) {
  const { completeAlphabet, alphabetProgress } = useLearningStore()
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)
  const [showCase, setShowCase] = useState<'upper' | 'lower'>('upper')

  const speakLetter = (letter: string, description: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `This is the letter ${letter}. ${description}`
      )
      utterance.rate = 0.8
      utterance.pitch = 1.1
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleCardClick = (letterData: typeof ALPHABET_DATA[0]) => {
    setSelectedLetter(letterData.letter)
    speakLetter(letterData.letter, letterData.description)
  }

  const handleMarkComplete = (letter: string) => {
    completeAlphabet(letter)
  }

  const handleCloseModal = () => {
    setSelectedLetter(null)
  }

  const selectedData = ALPHABET_DATA.find(d => d.letter === selectedLetter)
  const completedCount = alphabetProgress.filter(p => p.completed).length

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{completedCount} of {ALPHABET_DATA.length} letters learned</span>
        <span>{Math.round((completedCount / ALPHABET_DATA.length) * 100)}% Complete</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${(completedCount / ALPHABET_DATA.length) * 100}%` }}
        />
      </div>

      {/* Case toggle */}
      <div className="flex justify-center gap-2">
        <Button
          onClick={() => setShowCase('upper')}
          variant={showCase === 'upper' ? 'default' : 'outline'}
          size="sm"
        >
          Uppercase
        </Button>
        <Button
          onClick={() => setShowCase('lower')}
          variant={showCase === 'lower' ? 'default' : 'outline'}
          size="sm"
        >
          Lowercase
        </Button>
      </div>

      {/* Alphabet Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4">
        {ALPHABET_DATA.map((letterData, index) => {
          const isCompleted = alphabetProgress[index]?.completed
          const letter = showCase === 'upper' ? letterData.uppercase : letterData.lowercase
          
          return (
            <motion.div
              key={letterData.letter}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card
                className={`
                  cursor-pointer transition-all duration-200 aspect-square relative
                  ${isCompleted 
                    ? 'bg-green-500/10 border-2 border-green-500 shadow-lg' 
                    : 'border-2 border-border hover:border-primary hover:shadow-md'
                  }
                `}
                onClick={() => handleCardClick(letterData)}
                role="button"
                tabIndex={0}
                aria-label={`Letter ${letterData.letter}, ${letterData.description}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCardClick(letterData)
                  }
                }}
              >
                <CardContent className="p-0 h-full flex items-center justify-center relative">
                  {/* Completion checkmark */}
                  {isCompleted && (
                    <div className="absolute top-2 right-2 z-10">
                      <Check className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
                    </div>
                  )}
                  
                  {/* Large centered letter */}
                  <span className="text-[4.5rem] sm:text-[5rem] md:text-[5.5rem] lg:text-[6rem] font-bold font-lexend text-foreground leading-none select-none">
                    {letter}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedLetter && selectedData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg"
            >
              <Card className="shadow-2xl border-2">
                <CardContent className="p-6 md:p-8">
                  <div className="space-y-6">
                    {/* Close button */}
                    <button
                      onClick={handleCloseModal}
                      className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors"
                      aria-label="Close"
                    >
                      <X className="h-5 w-5" />
                    </button>

                    {/* Letter display */}
                    <div className="flex justify-center gap-6">
                      <div className="flex flex-col items-center">
                        <span className="text-xs text-muted-foreground mb-2">Uppercase</span>
                        <div className="w-28 h-28 flex items-center justify-center bg-primary/10 rounded-xl border-2 border-primary/30">
                          <span className="text-7xl font-bold font-lexend text-primary leading-none">
                            {selectedData.uppercase}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-xs text-muted-foreground mb-2">Lowercase</span>
                        <div className="w-28 h-28 flex items-center justify-center bg-secondary/50 rounded-xl border-2 border-secondary">
                          <span className="text-7xl font-bold font-lexend text-foreground leading-none">
                            {selectedData.lowercase}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="text-center space-y-2">
                      <h2 className="text-2xl font-bold font-lexend">
                        {selectedData.description}
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        {selectedData.word}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3">
                      <Button
                        onClick={() => speakLetter(selectedData.letter, selectedData.description)}
                        variant="outline"
                        className="w-full"
                      >
                        <Volume2 className="h-5 w-5 mr-2" />
                        Listen Again
                      </Button>
                      
                      {!alphabetProgress.find(p => p.letter === selectedLetter)?.completed ? (
                        <Button
                          onClick={() => {
                            handleMarkComplete(selectedLetter)
                            setTimeout(handleCloseModal, 1000)
                          }}
                          className="w-full"
                        >
                          <Check className="h-5 w-5 mr-2" />
                          Mark as Learned
                        </Button>
                      ) : (
                        <div className="text-center text-green-600 dark:text-green-400 flex items-center justify-center gap-2 py-2">
                          <Check className="h-5 w-5" />
                          <span className="font-semibold">Already learned!</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
