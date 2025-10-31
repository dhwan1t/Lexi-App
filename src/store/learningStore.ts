import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AlphabetProgress {
  letter: string
  completed: boolean
  quizAttempts: number
  quizCorrect: number
  lastPracticed?: Date
}

export interface WordProgress {
  word: string
  difficulty: number // 3, 4, 5 letter words
  completed: boolean
  attempts: number
  lastPracticed?: Date
}

export interface NumberProgress {
  number: string
  completed: boolean
  quizAttempts: number
  quizCorrect: number
  lastPracticed?: Date
}

export interface LearningStats {
  totalLettersLearned: number
  totalNumbersLearned: number
  totalWordsLearned: number
  currentStreak: number
  badges: string[]
  stars: number
}

interface LearningStore {
  // Current state
  currentMode: 'alphabet' | 'quiz' | 'words' | 'menu'
  currentLetterIndex: number
  currentWordDifficulty: number
  
  // Progress tracking
  alphabetProgress: AlphabetProgress[]
  numberProgress: NumberProgress[]
  wordProgress: WordProgress[]
  stats: LearningStats
  
  // Actions
  setMode: (mode: 'alphabet' | 'quiz' | 'words' | 'menu') => void
  setCurrentLetter: (index: number) => void
  completeAlphabet: (letter: string) => void
  completeNumber: (number: string) => void
  unlearnAlphabet: (letter: string) => void
  unlearnNumber: (number: string) => void
  recordQuizAttempt: (letter: string, correct: boolean) => void
  recordNumberQuizAttempt: (number: string, correct: boolean) => void
  completeWord: (word: string, difficulty: number) => void
  addStar: () => void
  addBadge: (badge: string) => void
  resetProgress: () => void
  getNextUnlearnedLetter: () => number
  getNextUnlearnedNumber: () => number
  canAccessWords: () => boolean
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const NUMBERS = '0123456789'.split('')

const initialAlphabetProgress: AlphabetProgress[] = ALPHABET.map(letter => ({
  letter,
  completed: false,
  quizAttempts: 0,
  quizCorrect: 0,
}))

const initialNumberProgress: NumberProgress[] = NUMBERS.map(number => ({
  number,
  completed: false,
  quizAttempts: 0,
  quizCorrect: 0,
}))

const initialStats: LearningStats = {
  totalLettersLearned: 0,
  totalNumbersLearned: 0,
  totalWordsLearned: 0,
  currentStreak: 0,
  badges: [],
  stars: 0,
}

export const useLearningStore = create<LearningStore>()(
  persist(
    (set, get) => ({
      currentMode: 'menu',
      currentLetterIndex: 0,
      currentWordDifficulty: 3,
      alphabetProgress: initialAlphabetProgress,
      numberProgress: initialNumberProgress,
      wordProgress: [],
      stats: initialStats,

      setMode: (mode) => set({ currentMode: mode }),

      setCurrentLetter: (index) => set({ currentLetterIndex: index }),

      completeAlphabet: (letter) => {
        set((state) => {
          const newProgress = state.alphabetProgress.map(item =>
            item.letter === letter
              ? { ...item, completed: true, lastPracticed: new Date() }
              : item
          )
          const totalLearned = newProgress.filter(item => item.completed).length
          
          return {
            alphabetProgress: newProgress,
            stats: {
              ...state.stats,
              totalLettersLearned: totalLearned,
            },
          }
        })
      },

      unlearnAlphabet: (letter) => {
        set((state) => {
          const newProgress = state.alphabetProgress.map(item =>
            item.letter === letter
              ? { ...item, completed: false, lastPracticed: new Date() }
              : item
          )
          const totalLearned = newProgress.filter(item => item.completed).length

          return {
            alphabetProgress: newProgress,
            stats: {
              ...state.stats,
              totalLettersLearned: totalLearned,
            },
          }
        })
      },

      completeNumber: (number) => {
        set((state) => {
          const newProgress = state.numberProgress.map(item =>
            item.number === number
              ? { ...item, completed: true, lastPracticed: new Date() }
              : item
          )
          const totalLearned = newProgress.filter(item => item.completed).length
          
          return {
            numberProgress: newProgress,
            stats: {
              ...state.stats,
              totalNumbersLearned: totalLearned,
            },
          }
        })
      },

      unlearnNumber: (number) => {
        set((state) => {
          const newProgress = state.numberProgress.map(item =>
            item.number === number
              ? { ...item, completed: false, lastPracticed: new Date() }
              : item
          )
          const totalLearned = newProgress.filter(item => item.completed).length

          return {
            numberProgress: newProgress,
            stats: {
              ...state.stats,
              totalNumbersLearned: totalLearned,
            },
          }
        })
      },

      recordQuizAttempt: (letter, correct) => {
        set((state) => {
          const newProgress = state.alphabetProgress.map(item =>
            item.letter === letter
              ? {
                  ...item,
                  quizAttempts: item.quizAttempts + 1,
                  quizCorrect: item.quizCorrect + (correct ? 1 : 0),
                  lastPracticed: new Date(),
                }
              : item
          )
          
          return { alphabetProgress: newProgress }
        })
      },

      recordNumberQuizAttempt: (number, correct) => {
        set((state) => {
          const newProgress = state.numberProgress.map(item =>
            item.number === number
              ? {
                  ...item,
                  quizAttempts: item.quizAttempts + 1,
                  quizCorrect: item.quizCorrect + (correct ? 1 : 0),
                  lastPracticed: new Date(),
                }
              : item
          )
          
          return { numberProgress: newProgress }
        })
      },

      completeWord: (word, difficulty) => {
        set((state) => {
          const existingWord = state.wordProgress.find(w => w.word === word)
          let newWordProgress
          
          if (existingWord) {
            newWordProgress = state.wordProgress.map(w =>
              w.word === word
                ? { ...w, completed: true, attempts: w.attempts + 1, lastPracticed: new Date() }
                : w
            )
          } else {
            newWordProgress = [
              ...state.wordProgress,
              {
                word,
                difficulty,
                completed: true,
                attempts: 1,
                lastPracticed: new Date(),
              },
            ]
          }
          
          const totalWordsLearned = newWordProgress.filter(w => w.completed).length
          
          return {
            wordProgress: newWordProgress,
            stats: {
              ...state.stats,
              totalWordsLearned,
            },
          }
        })
      },

      addStar: () => {
        set((state) => ({
          stats: {
            ...state.stats,
            stars: state.stats.stars + 1,
          },
        }))
      },

      addBadge: (badge) => {
        set((state) => {
          if (state.stats.badges.includes(badge)) return state
          return {
            stats: {
              ...state.stats,
              badges: [...state.stats.badges, badge],
            },
          }
        })
      },

      resetProgress: () => {
        set({
          alphabetProgress: initialAlphabetProgress,
          numberProgress: initialNumberProgress,
          wordProgress: [],
          stats: initialStats,
          currentLetterIndex: 0,
          currentMode: 'menu',
        })
      },

      getNextUnlearnedLetter: () => {
        const state = get()
        const index = state.alphabetProgress.findIndex(item => !item.completed)
        return index === -1 ? 0 : index
      },

      getNextUnlearnedNumber: () => {
        const state = get()
        const index = state.numberProgress.findIndex(item => !item.completed)
        return index === -1 ? 0 : index
      },

      canAccessWords: () => {
        const state = get()
        return state.alphabetProgress.every(item => item.completed)
      },
    }),
    {
      name: 'learning-progress',
    }
  )
)
