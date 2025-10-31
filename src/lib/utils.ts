import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatReadingTime(wordCount: number, wpm: number): string {
  const minutes = Math.ceil(wordCount / wpm)
  return minutes === 1 ? '1 minute' : `${minutes} minutes`
}

export function calculateReadingProgress(currentWord: number, totalWords: number): number {
  return Math.round((currentWord / totalWords) * 100)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function extractTextFromHTML(html: string): string {
  const div = document.createElement('div')
  div.innerHTML = html
  return div.textContent || div.innerText || ''
}

export function splitIntoSentences(text: string): string[] {
  return text.match(/[^\.!?]+[\.!?]+/g)?.map(s => s.trim()) || [text]
}

export function splitIntoWords(text: string): string[] {
  return text.split(/\s+/).filter(word => word.length > 0)
}

export function estimateReadingLevel(text: string): {
  level: 'elementary' | 'middle' | 'high' | 'college'
  score: number
} {
  const words = splitIntoWords(text)
  const sentences = splitIntoSentences(text)
  
  if (words.length === 0 || sentences.length === 0) {
    return { level: 'elementary', score: 0 }
  }

  // Simple Flesch Reading Ease approximation
  const avgWordsPerSentence = words.length / sentences.length
  const avgSyllablesPerWord = words.reduce((acc, word) => acc + countSyllables(word), 0) / words.length
  
  const score = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord)
  
  if (score >= 90) return { level: 'elementary', score }
  if (score >= 80) return { level: 'middle', score }
  if (score >= 70) return { level: 'high', score }
  return { level: 'college', score }
}

function countSyllables(word: string): number {
  word = word.toLowerCase()
  if (word.length <= 3) return 1
  
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
  word = word.replace(/^y/, '')
  
  const matches = word.match(/[aeiouy]{1,2}/g)
  return matches ? matches.length : 1
}

export function generateReadingStats(text: string, currentPosition: number, startTime: Date) {
  const words = splitIntoWords(text)
  const sentences = splitIntoSentences(text)
  const timeElapsed = (Date.now() - startTime.getTime()) / 1000 / 60 // minutes
  const wordsRead = currentPosition
  const wpm = timeElapsed > 0 ? Math.round(wordsRead / timeElapsed) : 0
  
  return {
    totalWords: words.length,
    totalSentences: sentences.length,
    wordsRead,
    progress: calculateReadingProgress(currentPosition, words.length),
    timeElapsed: Math.round(timeElapsed * 100) / 100,
    wpm,
    estimatedTimeRemaining: wpm > 0 ? formatReadingTime(words.length - wordsRead, wpm) : 'Unknown'
  }
}
