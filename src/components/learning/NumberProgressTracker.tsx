'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Target, TrendingUp, Star, Trophy, Award } from 'lucide-react'
import { useLearningStore } from '@/store/learningStore'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { NUMBER_DATA } from '@/data/learningData'
import { useTTS } from '@/hooks/useTTS'
import { useSettingsStore } from '@/store/settingsStore'
import { LearningModal } from './common/LearningModal'

interface NumberProgressTrackerProps {
  showAchievements?: boolean
}

export default function NumberProgressTracker({ showAchievements = true }: NumberProgressTrackerProps) {
  const { numberProgress, stats } = useLearningStore()
  const { completeNumber, unlearnNumber } = useLearningStore()
  const { speak } = useTTS()
  const { tts, updateTTSSettings } = useSettingsStore()
  const { userPlan } = useUserStore()

  const [selectedFont, setSelectedFont] = useState<'default' | 'lexend' | 'opendyslexic' | 'comic-neue'>('lexend')
  const [activeNumber, setActiveNumber] = useState<string | null>(null)

  const numbersCompleted = numberProgress.filter(l => l.completed).length
  const totalNumbers = numberProgress.length
  const numberProgressPercent = (numbersCompleted / totalNumbers) * 100

  const badges = [
    { id: 'first-number', name: 'First Number', icon: '🎯', unlocked: numbersCompleted >= 1 },
    { id: 'number-master', name: 'Number Master', icon: '📚', unlocked: numbersCompleted === totalNumbers },
    { id: 'star-collector', name: 'Star Collector', icon: '⭐', unlocked: stats.stars >= 50 },
    { id: 'quiz-champion', name: 'Quiz Champion', icon: '🏆', unlocked: numberProgress.some(l => l.quizCorrect >= 5) },
  ]

  const handleNumberSelect = (num: string) => {
    const numberData = NUMBER_DATA.find(n => n.number === num)
    if (numberData) {
      speak(`Number ${num}. ${numberData.word}`)
      setActiveNumber(num)
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={<Target className="h-6 w-6" />}
          label="Numbers Learned"
          value={numbersCompleted}
          total={totalNumbers}
          color="blue"
        />
        <StatCard
          icon={<TrendingUp className="h-6 w-6" />}
          label="Words Mastered"
          value={0}
          color="green"
        />
        <StatCard
          icon={<Star className="h-6 w-6" />}
          label="Stars Earned"
          value={stats.stars}
          color="yellow"
        />
        <StatCard
          icon={<Trophy className="h-6 w-6" />}
          label="Badges"
          value={badges.filter(b => b.unlocked).length}
          total={badges.length}
          color="purple"
        />
      </div>

      {/* Number Progress */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg">Number Progress</CardTitle>
            <div className="flex items-center gap-3">
              {/* Voice selector */}
              <label className="text-xs text-muted-foreground">Voice</label>
              <select
                value={(tts as any).voicePreset || 'male-us'}
                onChange={(e) => {
                  const preset = e.target.value as any
                  updateTTSSettings({ voicePreset: preset })
                  const voices = typeof window !== 'undefined' && 'speechSynthesis' in window ? speechSynthesis.getVoices() : []
                  const map: Record<string, string> = { 'male-us': 'en-US', 'male-uk': 'en-GB', 'male-in': 'en-IN' }
                  const target = map[preset]
                  const NAME_HINTS: Record<string, string[]> = {
                    'en-GB': ['Daniel','Brian','George','Arthur','Oliver','Ryan'],
                    'en-IN': ['Ravi','Rishi','Aarav','Arjun','Kabir','Rahul','Aditi'],
                    'en-US': ['David','Alex','Fred','Matthew','Guy','Brian']
                  }
                  const candidates = voices.filter(v => v.lang?.toLowerCase().startsWith(target?.toLowerCase() || ''))
                  const hinted = candidates.find(v => NAME_HINTS[target]?.some(h => v.name.toLowerCase().includes(h.toLowerCase())))
                  const chosen = hinted || candidates[0]
                  if (chosen) {
                    updateTTSSettings({ voice: chosen.name })
                  }
                }}
                className="h-7 rounded-md border px-2 text-xs bg-white shadow-sm border-gray-300 focus:ring-2 focus:ring-blue-500"
              >
                <option value="male-us">English (US)</option>
                {(() => {
                  const voices = hasAccess("voices", userPlan)
                  const hasMultipleVoices = voices === 3 || voices === "all"
                  return hasMultipleVoices ? (
                    <>
                      <option value="male-uk">English (UK)</option>
                      <option value="male-in">English (IN)</option>
                    </>
                  ) : null
                })()}
              </select>
              <label className="text-xs text-muted-foreground">Font</label>
              <FontSelector
                value={selectedFont}
                onChange={(val) => setSelectedFont(val as any)}
                className="h-7 rounded-md border px-2 text-xs"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-semibold">{Math.round(numberProgressPercent)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${numberProgressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full"
              />
            </div>
          </div>

          {/* Number grid */}
          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2 md:gap-3">
            {numberProgress.map((number, index) => (
              <motion.div
                key={number.number}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
                onClick={() => handleNumberSelect(number.number)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleNumberSelect(number.number) } }}
                role="button"
                tabIndex={0}
                aria-label={`Learn number ${number.number}`}
                className={`
                  aspect-square rounded-lg flex items-center justify-center text-4xl md:text-5xl font-semibold transition-all duration-200 ease-in-out cursor-pointer select-none relative overflow-hidden ${
                    selectedFont === 'default' ? '' :
                    selectedFont === 'lexend' ? 'font-lexend' :
                    selectedFont === 'opendyslexic' ? 'font-opendyslexic' :
                    'font-comic-neue'
                  }
                  ${number.completed 
                    ? 'bg-green-500/90 text-white hover:bg-green-400/90' 
                    : 'bg-muted text-gray-900 dark:text-gray-100 hover:bg-blue-50 dark:hover:bg-blue-950'
                  } hover:shadow-md hover:scale-105 focus:ring-2 focus:ring-primary focus:ring-offset-2
                `}
                title={`${number.number}: ${number.completed ? 'Completed' : 'Not started'}`}
              >
                {number.number}
                {number.completed && (
                  <span className="absolute top-1 right-1 text-white/90">✓</span>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {activeNumber && (
        <LearningModal
          type="number"
          value={activeNumber}
          initialLearned={!!numberProgress.find(n => n.number === activeNumber)?.completed}
          onClose={(learned) => {
            if (learned) completeNumber(activeNumber); else unlearnNumber(activeNumber)
            setActiveNumber(null)
          }}
          selectedFont={selectedFont}
          caseMode="upper"
        />
      )}

      {/* Badges */}
      {showAchievements && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mx-auto max-w-4xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {badges.map((badge) => (
                  <motion.div key={badge.id} whileHover={badge.unlocked ? { scale: 1.02 } : {}}>
                    <Card
                      className={`border-2 transition-all h-full ${badge.unlocked 
                        ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/50' 
                        : 'bg-muted/30 border-muted opacity-60'
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col items-center gap-2 text-center">
                          <div className="text-4xl">{badge.icon}</div>
                          <div className="text-sm font-semibold">{badge.name}</div>
                          {badge.unlocked && (
                            <Badge variant="secondary" className="text-xs">
                              Unlocked
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export function AchievementsOnly() {
  const { numberProgress, stats } = useLearningStore()
  const numbersCompleted = numberProgress.filter(l => l.completed).length
  const totalNumbers = numberProgress.length

  const badges = [
    { id: 'first-number', name: 'First Number', icon: '🎯', unlocked: numbersCompleted >= 1 },
    { id: 'number-master', name: 'Number Master', icon: '📚', unlocked: numbersCompleted === totalNumbers },
    { id: 'star-collector', name: 'Star Collector', icon: '⭐', unlocked: stats.stars >= 50 },
    { id: 'quiz-champion', name: 'Quiz Champion', icon: '🏆', unlocked: numberProgress.some(l => l.quizCorrect >= 5) },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Award className="h-5 w-5" />
          Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <motion.div key={badge.id} whileHover={badge.unlocked ? { scale: 1.02 } : {}}>
                <Card
                  className={`border-2 transition-all h-full ${badge.unlocked 
                    ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/50' 
                    : 'bg-muted/30 border-muted opacity-60'
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="text-4xl">{badge.icon}</div>
                      <div className="text-sm font-semibold">{badge.name}</div>
                      {badge.unlocked && (
                        <Badge variant="secondary" className="text-xs">
                          Unlocked
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: number
  total?: number
  color: 'blue' | 'green' | 'yellow' | 'purple'
}

function StatCard({ icon, label, value, total, color }: StatCardProps) {
  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    green: 'bg-green-500/10 text-green-600 dark:text-green-400',
    yellow: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-2xl font-bold">
              {value}{total && <span className="text-muted-foreground text-lg">/{total}</span>}
            </div>
            <div className="text-xs text-muted-foreground truncate">{label}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

