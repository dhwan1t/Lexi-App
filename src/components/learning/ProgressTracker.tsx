'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Star, Award, Target, TrendingUp } from 'lucide-react'
import { useLearningStore } from '@/store/learningStore'
import { motion } from 'framer-motion'
import { useTTS } from '@/hooks/useTTS'
import { useSettingsStore } from '@/store/settingsStore'
import { ALPHABET_DATA } from '@/data/learningData'

import { useState } from 'react'

interface ProgressTrackerProps {
  showAchievements?: boolean
}

export default function ProgressTracker({ showAchievements = true }: ProgressTrackerProps) {
  const { alphabetProgress, wordProgress, stats } = useLearningStore()
  const { completeAlphabet, unlearnAlphabet } = useLearningStore()
  const { speak } = useTTS()
  const { tts, updateTTSSettings } = useSettingsStore()

  // Font selector for the alphabet grid
  const [selectedFont, setSelectedFont] = useState<'default' | 'lexend' | 'opendyslexic' | 'comic-neue'>('lexend')
  const [activeLetter, setActiveLetter] = useState<string | null>(null)
  const [showCase, setShowCase] = useState<'upper' | 'lower'>('upper')

  const lettersCompleted = alphabetProgress.filter(l => l.completed).length
  const totalLetters = alphabetProgress.length
  const letterProgress = (lettersCompleted / totalLetters) * 100

  const wordsCompleted = wordProgress.filter(w => w.completed).length
  const wordsByDifficulty = {
    3: wordProgress.filter(w => w.difficulty === 3 && w.completed).length,
    4: wordProgress.filter(w => w.difficulty === 4 && w.completed).length,
    5: wordProgress.filter(w => w.difficulty === 5 && w.completed).length,
    6: wordProgress.filter(w => w.difficulty === 6 && w.completed).length,
  }

  const badges = [
    { id: 'first-letter', name: 'First Letter', icon: '🎯', unlocked: lettersCompleted >= 1 },
    { id: 'alphabet-master', name: 'Alphabet Master', icon: '📚', unlocked: lettersCompleted === totalLetters },
    { id: 'word-builder', name: 'Word Builder', icon: '🏗️', unlocked: wordsCompleted >= 5 },
    { id: 'star-collector', name: 'Star Collector', icon: '⭐', unlocked: stats.stars >= 50 },
    { id: 'quiz-champion', name: 'Quiz Champion', icon: '🏆', unlocked: alphabetProgress.some(l => l.quizCorrect >= 5) },
  ]

  const handleLetterSelect = (ltr: string) => {
    const spoken = showCase === 'upper' ? `Capital ${ltr}` : `Small ${ltr.toLowerCase()}`
    speak(spoken)
    setActiveLetter(ltr)
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={<Target className="h-6 w-6" />}
          label="Letters Learned"
          value={lettersCompleted}
          total={totalLetters}
          color="blue"
        />
        <StatCard
          icon={<TrendingUp className="h-6 w-6" />}
          label="Words Mastered"
          value={wordsCompleted}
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

      {/* Alphabet Progress */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg">Alphabet Progress</CardTitle>
            <div className="flex items-center gap-3">
              {/* Case toggle */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1" role="group" aria-label="Toggle letter case">
                <button
                  type="button"
                  onClick={() => setShowCase('upper')}
                  aria-pressed={showCase === 'upper'}
                  className={`px-3 py-1 rounded-full transition-all duration-200 ${showCase === 'upper' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setShowCase('lower')}
                  aria-pressed={showCase === 'lower'}
                  className={`px-3 py-1 rounded-full transition-all duration-200 ${showCase === 'lower' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}
                >
                  a
                </button>
              </div>

              {/* Voice selector (accent only) */}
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
                    console.debug('[TTS] preset', preset, 'resolved to', chosen.name, chosen.lang)
                  }
                }}
                className="h-7 rounded-md border px-2 text-xs bg-white shadow-sm border-gray-300 focus:ring-2 focus:ring-blue-500"
              >
                <option value="male-us">English (US)</option>
                <option value="male-uk">English (UK)</option>
                <option value="male-in">English (IN)</option>
              </select>
              <label className="text-xs text-muted-foreground">Font</label>
              <select
                value={selectedFont}
                onChange={(e) => setSelectedFont(e.target.value as any)}
                className="h-7 rounded-md border px-2 text-xs bg-background"
              >
                <option value="default">Default</option>
                <option value="comic-neue">ComicNeue-Regular</option>
                <option value="lexend">Lexend-Regular</option>
                <option value="opendyslexic">OpenDyslexic-Regular</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-semibold">{Math.round(letterProgress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${letterProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full"
              />
            </div>
          </div>

          {/* Alphabet grid */}
          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-13 gap-2 md:gap-3">
            {alphabetProgress.map((letter, index) => (
              <motion.div
                key={letter.letter}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
                onClick={() => handleLetterSelect(letter.letter)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleLetterSelect(letter.letter) } }}
                role="button"
                tabIndex={0}
                aria-label={`Learn letter ${letter.letter}`}
                className={`
                  aspect-square rounded-lg flex items-center justify-center text-2xl md:text-3xl font-bold transition-all duration-200 ease-in-out cursor-pointer select-none relative overflow-hidden ${
                    selectedFont === 'default' ? '' :
                    selectedFont === 'lexend' ? 'font-lexend' :
                    selectedFont === 'opendyslexic' ? 'font-opendyslexic' :
                    'font-comic-neue'
                  }
                  ${letter.completed 
                    ? 'bg-green-500/90 text-white hover:bg-green-400/90' 
                    : 'bg-muted text-muted-foreground hover:bg-blue-50'
                  } hover:shadow-md hover:scale-105
                `}
                title={`${letter.letter}: ${letter.completed ? 'Completed' : 'Not started'}`}
              >
                {showCase === 'upper' ? letter.letter : letter.letter.toLowerCase()}
                {letter.completed && (
                  <span className="absolute top-1 right-1 text-white/90">✓</span>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {activeLetter && (
        <LearningModal
          letter={activeLetter}
          initialLearned={!!alphabetProgress.find(a => a.letter === activeLetter)?.completed}
          onClose={(learned) => {
            if (learned) completeAlphabet(activeLetter); else unlearnAlphabet(activeLetter)
            setActiveLetter(null)
          }}
          selectedFont={selectedFont}
          caseMode={showCase}
        />)
      }

      {/* Word Progress */}
      {wordsCompleted > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Word Building Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(wordsByDifficulty).map(([difficulty, count]) => (
                <div key={difficulty} className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{count}</div>
                  <div className="text-sm text-muted-foreground">{difficulty}-letter words</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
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
              {/* Row 1: First Letter, Alphabet Master, Star Collector, Quiz Champion */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {badges.filter(b => ['first-letter', 'alphabet-master', 'star-collector', 'quiz-champion'].includes(b.id)).map((badge) => (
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
  const { alphabetProgress, stats } = useLearningStore()
  const lettersCompleted = alphabetProgress.filter(l => l.completed).length
  const totalLetters = alphabetProgress.length

  const badges = [
    { id: 'first-letter', name: 'First Letter', icon: '🎯', unlocked: lettersCompleted >= 1 },
    { id: 'alphabet-master', name: 'Alphabet Master', icon: '📚', unlocked: lettersCompleted === totalLetters },
    { id: 'star-collector', name: 'Star Collector', icon: '⭐', unlocked: stats.stars >= 50 },
    { id: 'quiz-champion', name: 'Quiz Champion', icon: '🏆', unlocked: alphabetProgress.some(l => l.quizCorrect >= 5) },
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
          {/* Row 1: First Letter, Alphabet Master, Star Collector, Quiz Champion */}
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

interface LearningModalProps {
  letter: string
  initialLearned: boolean
  onClose: (learned: boolean) => void
  selectedFont: 'default' | 'lexend' | 'opendyslexic' | 'comic-neue'
  caseMode: 'upper' | 'lower'
}

function LearningModal({ letter, onClose, selectedFont, initialLearned, caseMode }: LearningModalProps) {
  const data = ALPHABET_DATA.find(d => d.letter === letter)
  const fontClass = selectedFont === 'default' ? '' :
    selectedFont === 'lexend' ? 'font-lexend' :
    selectedFont === 'opendyslexic' ? 'font-opendyslexic' : 'font-comic-neue'
  const [checked, setChecked] = useState<boolean>(initialLearned)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="learn-letter-heading">
      <div className="absolute inset-0 bg-black/40" onClick={() => onClose(checked)} />
      <div className={`relative z-10 w-full max-w-sm rounded-xl bg-background p-6 shadow-xl ${fontClass}`}>
        <h3 id="learn-letter-heading" className="text-xl font-bold mb-3">Learn Letter</h3>
        <div className="flex items-center justify-between mb-4">
          <div className="text-5xl font-bold">{caseMode === 'upper' ? data?.uppercase : data?.lowercase}</div>
          <div className="text-5xl font-bold text-muted-foreground">{caseMode === 'upper' ? data?.uppercase : data?.lowercase}</div>
        </div>
        <div className="text-center mb-4">
          <div className="text-2xl mb-1">
            {caseMode === 'upper' ? (data?.word ? `${letter} for ${data.word}` : `Letter ${letter}`) : (data?.word ? `${letter.toLowerCase()} for ${data.word.toLowerCase()}` : `letter ${letter.toLowerCase()}`)}
          </div>
          <div className="text-muted-foreground">
            {caseMode === 'upper' ? data?.description : data?.description?.toLowerCase()}
          </div>
        </div>
        <label className="flex items-center gap-2 mb-4 select-none">
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            aria-label="I've learned this letter"
          />
          <span className="text-base">I've learned this letter</span>
        </label>
        <div className="flex justify-end">
          <button onClick={() => onClose(checked)} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm">Close</button>
        </div>
      </div>
    </div>
  )
}
