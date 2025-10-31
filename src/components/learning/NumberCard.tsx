'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Volume2, Check, X } from 'lucide-react'
import { NUMBER_DATA } from '@/data/learningData'
import { useLearningStore } from '@/store/learningStore'
import { motion, AnimatePresence } from 'framer-motion'

interface NumberCardProps {
  onComplete?: () => void
}

export default function NumberCard({ onComplete }: NumberCardProps) {
  const { completeNumber, numberProgress } = useLearningStore()
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null)

  const speakNumber = (number: string, description: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `This is the number ${number}. ${description}`
      )
      utterance.rate = 0.8
      utterance.pitch = 1.1
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleCardClick = (numberData: typeof NUMBER_DATA[0]) => {
    setSelectedNumber(numberData.number)
    speakNumber(numberData.number, numberData.description)
  }

  const handleMarkComplete = (number: string) => {
    completeNumber(number)
  }

  const handleCloseModal = () => {
    setSelectedNumber(null)
  }

  const selectedData = NUMBER_DATA.find(d => d.number === selectedNumber)
  const completedCount = numberProgress.filter(p => p.completed).length

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{completedCount} of {NUMBER_DATA.length} numbers learned</span>
        <span>{Math.round((completedCount / NUMBER_DATA.length) * 100)}% Complete</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${(completedCount / NUMBER_DATA.length) * 100}%` }}
        />
      </div>

      {/* Number Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
        {NUMBER_DATA.map((numberData, index) => {
          const isCompleted = numberProgress.find(p => p.number === numberData.number)?.completed || false
          
          return (
            <motion.div
              key={numberData.number}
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
                onClick={() => handleCardClick(numberData)}
                role="button"
                tabIndex={0}
                aria-label={`Number ${numberData.number}, ${numberData.description}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCardClick(numberData)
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
                  
                  {/* Large centered number */}
                  <span className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 text-center leading-none select-none">
                    {numberData.number}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedNumber && selectedData && (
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
              <Card className="shadow-2xl border-2 bg-white dark:bg-gray-800">
                <CardContent className="p-6 md:p-8">
                  <div className="space-y-6">
                    {/* Close button */}
                    <button
                      onClick={handleCloseModal}
                      className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      aria-label="Close"
                    >
                      <X className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                    </button>

                    {/* Number display */}
                    <div className="flex justify-center">
                      <div className="flex flex-col items-center space-y-4">
                        <span className="text-xs text-gray-600 dark:text-gray-300 uppercase tracking-wide font-semibold">Number</span>
                        <div className="w-32 h-32 flex items-center justify-center bg-primary/10 rounded-xl border-2 border-primary/30">
                          <span className="text-8xl font-bold font-lexend text-primary leading-none">
                            {selectedData.number}
                          </span>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                            {selectedData.number}
                          </div>
                          <div className="text-2xl text-gray-700 dark:text-gray-200 mt-2 font-semibold">
                            {selectedData.word}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="text-center space-y-2">
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        {selectedData.description}
                      </h2>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3">
                      <Button
                        onClick={() => speakNumber(selectedData.number, selectedData.description)}
                        variant="outline"
                        className="w-full"
                      >
                        <Volume2 className="h-5 w-5 mr-2" />
                        Listen Again
                      </Button>
                      
                      {!numberProgress.find(p => p.number === selectedNumber)?.completed ? (
                        <Button
                          onClick={() => {
                            handleMarkComplete(selectedNumber)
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

