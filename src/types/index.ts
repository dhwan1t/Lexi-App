export interface TextSettings {
  font: 'opendyslexic' | 'lexend' | 'comic-neue' | 'default' | 'arial' | 'georgia'
  fontSize: number
  lineHeight: number
  letterSpacing: number
  wordSpacing: number
}

export interface ReadingSettings {
  highlightMode: 'word' | 'line' | 'sentence' | 'none'
  readingSpeed: number
  autoScroll: boolean
  focusMode: boolean
}

export interface ThemeSettings {
  theme: 'light' | 'dark' | 'sepia' | 'custom'
  backgroundColor: string
  textColor: string
  highlightColor: string
}

export interface TTSSettings {
  voice: string
  voicePreset?: 'female-us' | 'male-us' | 'female-uk' | 'male-uk' | 'female-in' | 'male-in'
  rate: number
  pitch: number
  volume: number
  enabled: boolean
}

export interface AppSettings {
  text: TextSettings
  reading: ReadingSettings
  theme: ThemeSettings
  tts: TTSSettings
}

export interface ProcessedText {
  original: string
  sentences: string[]
  words: string[]
  currentSentence: number
  currentWord: number
}

export interface FileUpload {
  file: File
  type: 'pdf' | 'docx' | 'txt'
  content?: string
}

export interface ReadingState {
  isReading: boolean
  isPaused: boolean
  currentPosition: number
  totalWords: number
  wordsPerMinute: number
}

export interface ExtensionMessage {
  type: 'TRANSFORM_PAGE' | 'GET_SETTINGS' | 'UPDATE_SETTINGS'
  payload?: any
}
