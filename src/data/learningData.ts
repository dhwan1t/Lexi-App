export interface AlphabetData {
  letter: string
  uppercase: string
  lowercase: string
  word: string
  description: string
  confusableWith?: string[] // Letters that look similar
}

export const ALPHABET_DATA: AlphabetData[] = [
  { letter: 'A', uppercase: 'A', lowercase: 'a', word: 'Apple', description: 'A for Apple', confusableWith: [] },
  { letter: 'B', uppercase: 'B', lowercase: 'b', word: 'Ball', description: 'B for Ball', confusableWith: ['d', 'p'] },
  { letter: 'C', uppercase: 'C', lowercase: 'c', word: 'Cat', description: 'C for Cat', confusableWith: [] },
  { letter: 'D', uppercase: 'D', lowercase: 'd', word: 'Dog', description: 'D for Dog', confusableWith: ['b', 'p', 'q'] },
  { letter: 'E', uppercase: 'E', lowercase: 'e', word: 'Elephant', description: 'E for Elephant', confusableWith: [] },
  { letter: 'F', uppercase: 'F', lowercase: 'f', word: 'Fish', description: 'F for Fish', confusableWith: [] },
  { letter: 'G', uppercase: 'G', lowercase: 'g', word: 'Grapes', description: 'G for Grapes', confusableWith: ['q'] },
  { letter: 'H', uppercase: 'H', lowercase: 'h', word: 'Hat', description: 'H for Hat', confusableWith: ['n'] },
  { letter: 'I', uppercase: 'I', lowercase: 'i', word: 'Ice cream', description: 'I for Ice cream', confusableWith: ['l'] },
  { letter: 'J', uppercase: 'J', lowercase: 'j', word: 'Juice', description: 'J for Juice', confusableWith: [] },
  { letter: 'K', uppercase: 'K', lowercase: 'k', word: 'Kite', description: 'K for Kite', confusableWith: [] },
  { letter: 'L', uppercase: 'L', lowercase: 'l', word: 'Lion', description: 'L for Lion', confusableWith: ['i'] },
  { letter: 'M', uppercase: 'M', lowercase: 'm', word: 'Monkey', description: 'M for Monkey', confusableWith: ['n', 'w'] },
  { letter: 'N', uppercase: 'N', lowercase: 'n', word: 'Nest', description: 'N for Nest', confusableWith: ['m', 'h'] },
  { letter: 'O', uppercase: 'O', lowercase: 'o', word: 'Orange', description: 'O for Orange', confusableWith: [] },
  { letter: 'P', uppercase: 'P', lowercase: 'p', word: 'Penguin', description: 'P for Penguin', confusableWith: ['b', 'd', 'q'] },
  { letter: 'Q', uppercase: 'Q', lowercase: 'q', word: 'Queen', description: 'Q for Queen', confusableWith: ['p', 'd', 'g'] },
  { letter: 'R', uppercase: 'R', lowercase: 'r', word: 'Rabbit', description: 'R for Rabbit', confusableWith: [] },
  { letter: 'S', uppercase: 'S', lowercase: 's', word: 'Sun', description: 'S for Sun', confusableWith: [] },
  { letter: 'T', uppercase: 'T', lowercase: 't', word: 'Tiger', description: 'T for Tiger', confusableWith: [] },
  { letter: 'U', uppercase: 'U', lowercase: 'u', word: 'Umbrella', description: 'U for Umbrella', confusableWith: ['v'] },
  { letter: 'V', uppercase: 'V', lowercase: 'v', word: 'Van', description: 'V for Van', confusableWith: ['u'] },
  { letter: 'W', uppercase: 'W', lowercase: 'w', word: 'Watch', description: 'W for Watch', confusableWith: ['m'] },
  { letter: 'X', uppercase: 'X', lowercase: 'x', word: 'Xylophone', description: 'X for Xylophone', confusableWith: [] },
  { letter: 'Y', uppercase: 'Y', lowercase: 'y', word: 'Yo-yo', description: 'Y for Yo-yo', confusableWith: [] },
  { letter: 'Z', uppercase: 'Z', lowercase: 'z', word: 'Zebra', description: 'Z for Zebra', confusableWith: [] },
]

export interface WordData {
  word: string
  difficulty: number // 3, 4, 5, etc.
  category?: string
  imageHint?: string
}

export const WORD_DATA: WordData[] = [
  // 3-letter words
  { word: 'cat', difficulty: 3, category: 'animals' },
  { word: 'dog', difficulty: 3, category: 'animals' },
  { word: 'bat', difficulty: 3, category: 'animals' },
  { word: 'sun', difficulty: 3, category: 'nature' },
  { word: 'hat', difficulty: 3, category: 'clothing' },
  { word: 'cup', difficulty: 3, category: 'objects' },
  { word: 'pen', difficulty: 3, category: 'objects' },
  { word: 'box', difficulty: 3, category: 'objects' },
  { word: 'red', difficulty: 3, category: 'colors' },
  { word: 'big', difficulty: 3, category: 'adjectives' },
  
  // 4-letter words
  { word: 'ball', difficulty: 4, category: 'objects' },
  { word: 'fish', difficulty: 4, category: 'animals' },
  { word: 'bird', difficulty: 4, category: 'animals' },
  { word: 'tree', difficulty: 4, category: 'nature' },
  { word: 'book', difficulty: 4, category: 'objects' },
  { word: 'door', difficulty: 4, category: 'objects' },
  { word: 'star', difficulty: 4, category: 'nature' },
  { word: 'moon', difficulty: 4, category: 'nature' },
  { word: 'blue', difficulty: 4, category: 'colors' },
  { word: 'jump', difficulty: 4, category: 'actions' },
  
  // 5-letter words
  { word: 'apple', difficulty: 5, category: 'food' },
  { word: 'house', difficulty: 5, category: 'objects' },
  { word: 'table', difficulty: 5, category: 'objects' },
  { word: 'chair', difficulty: 5, category: 'objects' },
  { word: 'water', difficulty: 5, category: 'nature' },
  { word: 'plant', difficulty: 5, category: 'nature' },
  { word: 'happy', difficulty: 5, category: 'emotions' },
  { word: 'smile', difficulty: 5, category: 'actions' },
  { word: 'green', difficulty: 5, category: 'colors' },
  { word: 'bread', difficulty: 5, category: 'food' },
  
  // 6-letter words
  { word: 'flower', difficulty: 6, category: 'nature' },
  { word: 'garden', difficulty: 6, category: 'nature' },
  { word: 'pencil', difficulty: 6, category: 'objects' },
  { word: 'orange', difficulty: 6, category: 'food' },
  { word: 'yellow', difficulty: 6, category: 'colors' },
  { word: 'purple', difficulty: 6, category: 'colors' },
  { word: 'rabbit', difficulty: 6, category: 'animals' },
  { word: 'monkey', difficulty: 6, category: 'animals' },
  { word: 'friend', difficulty: 6, category: 'people' },
  { word: 'school', difficulty: 6, category: 'places' },
]

// Confusable letter pairs for quiz mode
export const CONFUSABLE_PAIRS = [
  ['b', 'd'],
  ['p', 'q'],
  ['b', 'p'],
  ['d', 'q'],
  ['m', 'n'],
  ['m', 'w'],
  ['n', 'h'],
  ['u', 'v'],
  ['i', 'l'],
  ['g', 'q'],
]

export function getWordsForDifficulty(difficulty: number): WordData[] {
  return WORD_DATA.filter(word => word.difficulty === difficulty)
}

export function getConfusableLetters(letter: string): string[] {
  const letterData = ALPHABET_DATA.find(a => a.lowercase === letter.toLowerCase())
  return letterData?.confusableWith || []
}

export function getRandomConfusableLetter(targetLetter: string): string {
  const confusables = getConfusableLetters(targetLetter)
  if (confusables.length === 0) {
    // Return a random different letter
    const allLetters = 'abcdefghijklmnopqrstuvwxyz'.split('')
    const filtered = allLetters.filter(l => l !== targetLetter.toLowerCase())
    return filtered[Math.floor(Math.random() * filtered.length)]
  }
  return confusables[Math.floor(Math.random() * confusables.length)]
}

// Number Data
export interface NumberData {
  number: string
  word: string
  description: string
  confusableWith?: string[] // Characters that look similar (letters or other numbers)
  difficulty?: 'easy' | 'medium' | 'hard'
}

export const NUMBER_DATA: NumberData[] = [
  { number: '0', word: 'Zero', description: '0 – Zero', confusableWith: ['O'], difficulty: 'easy' },
  { number: '1', word: 'One', description: '1 – One', confusableWith: ['l', 'I'], difficulty: 'easy' },
  { number: '2', word: 'Two', description: '2 – Two', confusableWith: ['Z'], difficulty: 'medium' },
  { number: '3', word: 'Three', description: '3 – Three', confusableWith: ['E'], difficulty: 'medium' },
  { number: '4', word: 'Four', description: '4 – Four', confusableWith: ['A'], difficulty: 'medium' },
  { number: '5', word: 'Five', description: '5 – Five', confusableWith: ['S'], difficulty: 'easy' },
  { number: '6', word: 'Six', description: '6 – Six', confusableWith: ['G'], difficulty: 'hard' },
  { number: '7', word: 'Seven', description: '7 – Seven', confusableWith: ['T'], difficulty: 'medium' },
  { number: '8', word: 'Eight', description: '8 – Eight', confusableWith: ['B'], difficulty: 'easy' },
  { number: '9', word: 'Nine', description: '9 – Nine', confusableWith: ['p', 'g'], difficulty: 'hard' },
]

// Number-letter confusable pairs for quiz
export const NUMBER_LETTER_PAIRS: Array<[string, string, 'easy' | 'medium' | 'hard']> = [
  ['1', 'l', 'easy'],
  ['0', 'O', 'easy'],
  ['8', 'B', 'easy'],
  ['5', 'S', 'easy'],
  ['2', 'Z', 'medium'],
  ['3', 'E', 'medium'],
  ['7', 'T', 'medium'],
  ['4', 'A', 'medium'],
  ['6', 'G', 'hard'],
  ['9', 'p', 'hard'],
]

export function getConfusableForNumber(number: string): string[] {
  const numberData = NUMBER_DATA.find(n => n.number === number)
  return numberData?.confusableWith || []
}

export function getRandomConfusableForNumber(targetNumber: string): string {
  const confusables = getConfusableForNumber(targetNumber)
  if (confusables.length === 0) {
    // Return a random different number
    const allNumbers = '0123456789'.split('')
    const filtered = allNumbers.filter(n => n !== targetNumber)
    return filtered[Math.floor(Math.random() * filtered.length)]
  }
  return confusables[Math.floor(Math.random() * confusables.length)]
}
