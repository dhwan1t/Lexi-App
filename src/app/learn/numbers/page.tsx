'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Brain, Award, ArrowLeft } from 'lucide-react'
import { useLearningStore } from '@/store/learningStore'
import NumberCard from '@/components/learning/NumberCard'
import NumberQuiz from '@/components/learning/NumberQuiz'
import NumberProgressTracker, { AchievementsOnly } from '@/components/learning/NumberProgressTracker'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NumbersPage() {
  const [currentMode, setCurrentMode] = useState<'numbers' | 'quiz' | 'menu'>('menu')

  useEffect(() => {
    document.title = 'Learn Numbers | Lexi - Smart Reading Companion'
  }, [])

  const handleStartNumbers = () => {
    setCurrentMode('numbers')
  }

  const handleStartQuiz = () => {
    setCurrentMode('quiz')
  }

  const handleBackToMenu = () => {
    setCurrentMode('menu')
  }

  if (currentMode === 'numbers') {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <Button onClick={handleBackToMenu} variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
          <NumberCard onComplete={handleBackToMenu} />
        </main>
      </div>
    )
  }

  if (currentMode === 'quiz') {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <Button onClick={handleBackToMenu} variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
          <NumberQuiz onComplete={handleBackToMenu} />
        </main>
      </div>
    )
  }

  // Main menu
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-6 sm:py-8 md:py-10 max-w-6xl">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 font-lexend">
            Numbers Learning
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Master numbers 0-9, practice number recognition, and distinguish numbers from similar-looking letters
          </p>
        </motion.div>

        {/* Achievements under heading */}
        <div className="mb-6 sm:mb-8">
          <AchievementsOnly />
        </div>

        {/* Number progress (without achievements) */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <NumberProgressTracker showAchievements={false} />
        </div>

        {/* Learning Modes (below grid) */}
        <div className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Choose Your Activity</h2>
          
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {/* Number Quiz */}
            <LearningModeCard
              icon={<Brain className="h-8 w-8" />}
              title="Number Recognition Quiz"
              description="Practice identifying numbers and distinguish them from similar-looking letters"
              color="purple"
              onClick={handleStartQuiz}
            />

            {/* Numbers Learning Card */}
            <LearningModeCard
              icon={<Award className="h-8 w-8" />}
              title="Learn Numbers"
              description="Discover each number with audio pronunciation and visual examples"
              color="blue"
              onClick={handleStartNumbers}
            />
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-10 sm:mt-12 text-center">
          <Link href="/">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}

interface LearningModeCardProps {
  icon: React.ReactNode
  title: string
  description: string
  color: 'blue' | 'purple' | 'green'
  onClick: () => void
  disabled?: boolean
}

function LearningModeCard({ icon, title, description, color, onClick, disabled }: LearningModeCardProps) {
  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 border-blue-500/30',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20 border-purple-500/30',
    green: 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20 border-green-500/30',
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className={`border-2 transition-all hover:shadow-lg ${colorClasses[color]} ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
        onClick={() => { if (!disabled) onClick() }}
        aria-disabled={disabled}
      >
        <CardContent className="p-5 sm:p-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className={`p-2.5 sm:p-3 rounded-lg ${colorClasses[color]} flex-shrink-0`}>
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">{title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

