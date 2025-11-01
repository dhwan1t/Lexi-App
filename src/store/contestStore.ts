import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Question } from '@/lib/contests/sampleQuestions'

export interface LeaderboardEntry {
  id: string
  name: string
  score: number
  points: number
  totalQuestions: number
  date: string
  timeTaken: number // in seconds
}

interface ContestState {
  // Contest state
  questions: Question[]
  currentIndex: number
  remainingTime: number
  isRunning: boolean
  score: number
  lexPointsEarned: number
  answers: (number | null)[]
  startTime: number | null
  totalDuration: number
  
  // Leaderboard
  leaderboard: LeaderboardEntry[]
  
  // Actions
  loadQuestions: (questions: Question[]) => void
  startContest: (durationSeconds: number) => void
  answerQuestion: (answerIndex: number) => boolean
  nextQuestion: () => void
  finishContest: () => void
  resetContest: () => void
  saveToLeaderboard: (entry: Omit<LeaderboardEntry, 'id' | 'date'>) => void
  tick: () => void
  skipQuestion: () => void
}

const POINTS_MULTIPLIER = 10

export const useContestStore = create<ContestState>()(
  persist(
    (set, get) => ({
      // Initial state
      questions: [],
      currentIndex: 0,
      remainingTime: 0,
      isRunning: false,
      score: 0,
      lexPointsEarned: 0,
      answers: [],
      startTime: null,
      totalDuration: 0,
      leaderboard: [],

      loadQuestions: (questions) => {
        set({
          questions,
          answers: new Array(questions.length).fill(null),
          currentIndex: 0,
          score: 0,
          lexPointsEarned: 0,
        })
      },

      startContest: (durationSeconds) => {
        const state = get()
        if (state.questions.length === 0) {
          console.error('No questions loaded')
          return
        }
        set({
          remainingTime: durationSeconds,
          totalDuration: durationSeconds,
          isRunning: true,
          startTime: Date.now(),
          currentIndex: 0,
          score: 0,
          lexPointsEarned: 0,
          answers: new Array(state.questions.length).fill(null),
        })
      },

      answerQuestion: (answerIndex) => {
        const state = get()
        if (!state.isRunning || state.currentIndex >= state.questions.length) {
          return false
        }

        const currentQuestion = state.questions[state.currentIndex]
        const isCorrect = answerIndex === currentQuestion.correctIndex
        
        const newAnswers = [...state.answers]
        newAnswers[state.currentIndex] = answerIndex
        
        const newScore = isCorrect ? state.score + 1 : state.score
        const newPoints = newScore * POINTS_MULTIPLIER

        set({
          answers: newAnswers,
          score: newScore,
          lexPointsEarned: newPoints,
        })

        return isCorrect
      },

      nextQuestion: () => {
        const state = get()
        if (state.currentIndex < state.questions.length - 1) {
          set({ currentIndex: state.currentIndex + 1 })
        } else {
          // Last question - finish contest
          state.finishContest()
        }
      },

      skipQuestion: () => {
        const state = get()
        const newAnswers = [...state.answers]
        newAnswers[state.currentIndex] = null
        
        set({ answers: newAnswers })
        state.nextQuestion()
      },

      finishContest: () => {
        const state = get()
        const timeTaken = state.startTime 
          ? Math.floor((Date.now() - state.startTime) / 1000)
          : state.totalDuration - state.remainingTime
        
        set({
          isRunning: false,
          remainingTime: 0,
        })

        // Auto-save to leaderboard
        state.saveToLeaderboard({
          name: 'You',
          score: state.score,
          points: state.lexPointsEarned,
          totalQuestions: state.questions.length,
          timeTaken,
        })
      },

      resetContest: () => {
        const state = get()
        set({
          currentIndex: 0,
          remainingTime: 0,
          isRunning: false,
          score: 0,
          lexPointsEarned: 0,
          answers: new Array(state.questions.length).fill(null),
          startTime: null,
        })
      },

      saveToLeaderboard: (entry) => {
        const state = get()
        const newEntry: LeaderboardEntry = {
          ...entry,
          id: `entry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          date: new Date().toISOString(),
        }

        const updatedLeaderboard = [...state.leaderboard, newEntry]
          .sort((a, b) => {
            // Sort by points first, then by time taken (less is better)
            if (b.points !== a.points) return b.points - a.points
            return a.timeTaken - b.timeTaken
          })
          .slice(0, 10) // Keep top 10

        set({ leaderboard: updatedLeaderboard })
      },

      tick: () => {
        const state = get()
        if (!state.isRunning) return

        if (state.remainingTime > 0) {
          set({ remainingTime: state.remainingTime - 1 })
        } else {
          // Time's up - finish contest
          state.finishContest()
        }
      },
    }),
    {
      name: 'lexi-contest-storage',
      partialize: (state) => ({
        leaderboard: state.leaderboard,
      }),
    }
  )
)

