'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useLearningStore } from '@/store/learningStore'
import { Award, Users, TrendingUp, Star, Trophy, Target } from 'lucide-react'
import { MOCK_FRIENDS } from '@/data/communityData'
import Link from 'next/link'

// Mock user data
const USER_DATA = {
  name: 'tin-toster',
  initials: 'TT',
  rank: 5,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tin-toster',
}

// Mock community stats
const COMMUNITY_STATS = [
  { label: 'Posts Shared', value: '12' },
  { label: 'Connections', value: '28' },
  { label: 'Community Rank', value: '#45' },
]

// Generate streak data for a month (31 days maximum)
const generateStreakData = (isLastMonth: boolean = false) => {
  const today = new Date()
  const streak: Array<{ date: Date; status: 'maintained' | 'broken' | 'future' }> = []
  
  if (isLastMonth) {
    // Last Month: Show 31 days from the previous month
    const firstDayOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
    const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate()
    
    // Generate all 31 days (use actual days in month, but pad to 31 for consistency)
    for (let i = 0; i < 31; i++) {
      const date = new Date(firstDayOfLastMonth)
      if (i < daysInLastMonth) {
        date.setDate(date.getDate() + i)
      } else {
        // Pad with last day if month has fewer than 31 days
        date.setDate(daysInLastMonth)
      }
      
      // Mock: Higher chance of maintained streaks (realistic pattern)
      const rand = Math.random()
      let status: 'maintained' | 'broken' = 'maintained'
      if (rand < 0.75) {
        status = 'maintained'
      } else {
        status = 'broken'
      }
      
      streak.push({
        date,
        status,
      })
    }
  } else {
    // Current Month: Show days from start of current month (always 31 boxes total)
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)
    
    // Calculate how many days have passed in current month (including today)
    const daysPassed = today.getDate()
    
    // Generate past and present days (green or red) - up to today
    for (let i = 0; i < daysPassed; i++) {
      const date = new Date(firstDayOfMonth)
      date.setDate(date.getDate() + i)
      
      // Mock: Higher chance of maintained streaks
      const rand = Math.random()
      let status: 'maintained' | 'broken' = 'maintained'
      if (rand < 0.75) {
        status = 'maintained'
      } else {
        status = 'broken'
      }
      
      streak.push({
        date,
        status,
      })
    }
    
    // Generate future days (gray) - from tomorrow to fill 31 total
    const remainingDays = 31 - daysPassed
    for (let i = 0; i < remainingDays; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() + i + 1) // Start from tomorrow
      
      streak.push({
        date,
        status: 'future',
      })
    }
  }
  
  return streak
}

export default function ProfilePage() {
  const { alphabetProgress, numberProgress, stats } = useLearningStore()
  const lettersCompleted = alphabetProgress.filter(l => l.completed).length
  const totalLetters = alphabetProgress.length
  const numbersCompleted = numberProgress.filter(n => n.completed).length
  const totalNumbers = numberProgress.length
  
  // Combine badges from alphabet and number progress
  const alphabetBadges = [
    { id: 'first-letter', name: 'First Letter', icon: '🎯', unlocked: lettersCompleted >= 1 },
    { id: 'alphabet-master', name: 'Alphabet Master', icon: '📚', unlocked: lettersCompleted === totalLetters },
    { id: 'star-collector', name: 'Star Collector', icon: '⭐', unlocked: stats.stars >= 50 },
    { id: 'quiz-champion', name: 'Quiz Champion', icon: '🏆', unlocked: alphabetProgress.some(l => l.quizCorrect >= 5) },
  ]
  
  const numberBadges = [
    { id: 'first-number', name: 'First Number', icon: '🎯', unlocked: numbersCompleted >= 1 },
    { id: 'number-master', name: 'Number Master', icon: '📚', unlocked: numbersCompleted === totalNumbers },
  ]
  
  const allBadges = [...alphabetBadges, ...numberBadges]
  const unlockedBadges = allBadges.filter(b => b.unlocked)

  const lastMonthStreak = generateStreakData(true)
  const currentMonthStreak = generateStreakData(false)

  // Format date for tooltip
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  // Get streak box color based on status
  const getStreakBoxColor = (status: 'maintained' | 'broken' | 'future') => {
    switch (status) {
      case 'maintained':
        return 'bg-green-500 hover:bg-green-600'
      case 'broken':
        return 'bg-red-500 hover:bg-red-600'
      case 'future':
        return 'bg-gray-300' // No hover for future days
      default:
        return 'bg-gray-300'
    }
  }

  const userRank = USER_DATA.rank
  const hasGoldBorder = userRank >= 5

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <main className="container mx-auto px-4 py-6 sm:py-8 md:py-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {/* Left Sidebar */}
          <aside className="lg:col-span-1">
            <Card className={`shadow-md ${hasGoldBorder ? 'border-2 border-[#FFD700]' : ''}`}>
              <CardContent className="p-5 sm:p-6">
                {/* Profile Picture */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative mb-4">
                    <img
                      src={USER_DATA.avatar}
                      alt={USER_DATA.name}
                      className="w-24 h-24 rounded-full border-2 border-border"
                    />
                    {hasGoldBorder && (
                      <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#FFD700] rounded-full border-2 border-white flex items-center justify-center">
                        <span className="text-xs font-bold">⭐</span>
                      </div>
                    )}
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">{USER_DATA.name}</h2>
                  <Badge variant="secondary" className="mb-4">
                    Rank {userRank}
                  </Badge>
                </div>

                {/* Community Stats */}
                <div className="border-t border-border pt-4 mb-6">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Community Stats</h3>
                  <div className="space-y-2">
                    {COMMUNITY_STATS.map((stat, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{stat.label}:</span>
                        <span className="font-medium text-foreground">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Friends List */}
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Friends</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {MOCK_FRIENDS.map((friend) => (
                      <div key={friend.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors">
                        <img
                          src={friend.avatar}
                          alt={friend.name}
                          className="w-10 h-10 rounded-full border border-border"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{friend.name}</p>
                          {friend.isOnline && (
                            <div className="flex items-center gap-1 mt-0.5">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-xs text-muted-foreground">Online</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-5 sm:space-y-6 pl-0 lg:pl-6 xl:pl-8">
            {/* Streak Grids */}
            <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
              {/* Last Month Streak */}
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Last Month Streak
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1 sm:gap-1.5 auto-rows-fr">
                    {lastMonthStreak.map((day, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.15, zIndex: 10 }}
                        className={`aspect-square rounded-md transition-all duration-200 cursor-pointer ${getStreakBoxColor(day.status)}`}
                        title={`${formatDate(day.date)} - ${day.status === 'maintained' ? 'Maintained' : day.status === 'broken' ? 'Missed' : 'Upcoming'}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    {lastMonthStreak.filter(d => d.status === 'maintained').length} days maintained
                  </p>
                </CardContent>
              </Card>

              {/* Current Month Streak */}
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Current Month Streak
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1 sm:gap-1.5 auto-rows-fr">
                    {currentMonthStreak.map((day, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={day.status !== 'future' ? { scale: 1.15, zIndex: 10 } : {}}
                        className={`aspect-square rounded-md transition-all duration-200 ${day.status !== 'future' ? 'cursor-pointer' : 'cursor-default'} ${getStreakBoxColor(day.status)}`}
                        title={`${formatDate(day.date)} - ${day.status === 'maintained' ? 'Maintained' : day.status === 'broken' ? 'Missed' : 'Upcoming'}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    {currentMonthStreak.filter(d => d.status === 'maintained').length} days maintained
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Learning Contests CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="shadow-lg border-2 border-yellow-200 dark:border-yellow-800 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400" />
                    Learning Contests
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                    Join timed contests & climb the leaderboard! Test your skills with alphanumeric sequences, 
                    synonyms, antonyms, and patterns. Earn Lex Points and compete with learners.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Target className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-gray-700 dark:text-gray-300">12 Questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-gray-700 dark:text-gray-300">10x Points</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Trophy className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                      <span className="text-gray-700 dark:text-gray-300">Leaderboard</span>
                    </div>
                  </div>
                  <Link href="/contest">
                    <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-xl">
                      Join Contest Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements & Badges */}
            <Card className="shadow-md">
              <CardHeader>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Award className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Achievements and Badges Collected
                  </CardTitle>
                  <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                    View All Badges
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {allBadges.map((badge) => (
                    <motion.div
                      key={badge.id}
                      whileHover={{ scale: badge.unlocked ? 1.05 : 1 }}
                      className="relative group"
                    >
                      <div
                        className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                          badge.unlocked
                            ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/50'
                            : 'bg-muted/30 border-muted opacity-60'
                        }`}
                      >
                        <div className="text-4xl">{badge.icon}</div>
                        <div className="text-sm font-semibold text-center">{badge.name}</div>
                        {badge.unlocked && (
                          <Badge variant="secondary" className="text-xs">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20">
                        <div className="bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                          {badge.unlocked ? badge.name : `Unlock: ${badge.name}`}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black"></div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {unlockedBadges.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    Complete learning activities to unlock achievements!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
