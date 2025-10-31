import { create } from 'zustand'
import { ProcessedText, ReadingState } from '@/types'

interface TextStore {
  // Text content
  text: string
  processedText: ProcessedText | null
  
  // Reading state
  readingState: ReadingState
  
  // Actions
  setText: (text: string) => void
  processText: (text: string) => void
  setCurrentWord: (index: number) => void
  setCurrentSentence: (index: number) => void
  startReading: () => void
  pauseReading: () => void
  stopReading: () => void
  resetReading: () => void
}

const initialReadingState: ReadingState = {
  isReading: false,
  isPaused: false,
  currentPosition: 0,
  totalWords: 0,
  wordsPerMinute: 0,
}

export const useTextStore = create<TextStore>((set, get) => ({
  text: '',
  processedText: null,
  readingState: initialReadingState,

  setText: (text: string) => {
    set({ text })
    if (text.trim()) {
      get().processText(text)
    }
  },

  processText: (text: string) => {
    // Split text into sentences and words
    const sentences = text.match(/[^\.!?]+[\.!?]+/g) || [text]
    const words = text.split(/\s+/).filter(word => word.length > 0)
    
    const processedText: ProcessedText = {
      original: text,
      sentences: sentences.map(s => s.trim()),
      words,
      currentSentence: 0,
      currentWord: 0,
    }

    set({ 
      processedText,
      readingState: {
        ...initialReadingState,
        totalWords: words.length,
      }
    })
  },

  setCurrentWord: (index: number) => {
    const { processedText } = get()
    if (processedText) {
      set({
        processedText: {
          ...processedText,
          currentWord: Math.max(0, Math.min(index, processedText.words.length - 1)),
        },
        readingState: {
          ...get().readingState,
          currentPosition: index,
        }
      })
    }
  },

  setCurrentSentence: (index: number) => {
    const { processedText } = get()
    if (processedText) {
      set({
        processedText: {
          ...processedText,
          currentSentence: Math.max(0, Math.min(index, processedText.sentences.length - 1)),
        }
      })
    }
  },

  startReading: () => {
    set({
      readingState: {
        ...get().readingState,
        isReading: true,
        isPaused: false,
      }
    })
  },

  pauseReading: () => {
    set({
      readingState: {
        ...get().readingState,
        isReading: false,
        isPaused: true,
      }
    })
  },

  stopReading: () => {
    set({
      readingState: {
        ...get().readingState,
        isReading: false,
        isPaused: false,
        currentPosition: 0,
      }
    })
    get().setCurrentWord(0)
  },

  resetReading: () => {
    set({
      readingState: initialReadingState,
    })
    get().setCurrentWord(0)
    get().setCurrentSentence(0)
  },
}))
