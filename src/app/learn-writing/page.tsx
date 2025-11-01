'use client'

/**
 * Learn Writing Page
 * 
 * Future enhancements (commented for future implementation):
 * - Integrate handwriting recognition API for progress tracking
 * - Add "Voice Assist" that guides learners to form each letter
 * - Store user progress in local storage or Firebase
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Edit3, BookOpen, Hand, Volume2, Lightbulb, X, Save, RotateCcw, Check } from 'lucide-react'

// Mock word suggestions
const WORD_SUGGESTIONS = [
  'Apple', 'Dog', 'Tree', 'Sun', 'Cat', 'Bird', 'Fish', 'Moon', 'Star', 'Book'
]

type FontType = 'default' | 'lexend-regular' | 'lexend-deca' | 'lexend-exa' | 'lexend-giga' | 'lexend-mega' | 'lexend-tera' | 'opendyslexic' | 'comic-neue'

const getFontClass = (font: FontType): string => {
  switch (font) {
    case 'lexend-regular':
      return 'font-lexend'
    case 'lexend-deca':
      return 'font-lexend'
    case 'lexend-exa':
      return 'font-lexend'
    case 'lexend-giga':
      return 'font-lexend'
    case 'lexend-mega':
      return 'font-lexend'
    case 'lexend-tera':
      return 'font-lexend'
    case 'opendyslexic':
      return 'font-opendyslexic'
    case 'comic-neue':
      return 'font-comic-neue'
    default:
      return ''
  }
}

const getFontStyle = (font: FontType): React.CSSProperties => {
  const lexendVariants: Record<string, string> = {
    'lexend-regular': 'Lexend',
    'lexend-deca': 'Lexend Deca',
    'lexend-exa': 'Lexend Exa',
    'lexend-giga': 'Lexend Giga',
    'lexend-mega': 'Lexend Mega',
    'lexend-tera': 'Lexend Tera',
  }
  
  if (font in lexendVariants) {
    return { fontFamily: `"${lexendVariants[font]}", sans-serif` }
  }
  return {}
}

export default function LearnWritingPage() {
  const [activeTab, setActiveTab] = useState('morphology')
  const [selectedWord, setSelectedWord] = useState<string | null>(null)
  const [canvasDirty, setCanvasDirty] = useState(false)
  const [selectedFont, setSelectedFont] = useState<FontType>('lexend-regular')
  const [showTracingCanvas, setShowTracingCanvas] = useState(false)
  const [showSOSPractice, setShowSOSPractice] = useState(false)
  const [sosCurrentLetter, setSosCurrentLetter] = useState<number>(0)
  const [isSOSPlaying, setIsSOSPlaying] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tracingGuideRef = useRef<HTMLCanvasElement>(null)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis
    }
  }, [])

  // Draw tracing guide (dotted outline) - must be defined before useEffect that uses it
  const drawTracingGuide = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    if (!selectedWord) return

    ctx.save()
    ctx.strokeStyle = '#9CA3AF'
    ctx.lineWidth = 2
    ctx.setLineDash([5, 5])
    ctx.lineDashOffset = 0

    const fontSize = Math.min(width / (selectedWord.length * 1.2), height / 2)
    const fontFamily = getFontStyle(selectedFont).fontFamily || 'Lexend, sans-serif'
    ctx.font = `${fontSize}px ${fontFamily}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    
    const x = width / 2
    const y = height / 2

    // Draw each letter with spacing
    const letterSpacing = fontSize * 0.8
    const startX = x - ((selectedWord.length - 1) * letterSpacing) / 2

    selectedWord.split('').forEach((letter, idx) => {
      const letterX = startX + (idx * letterSpacing)
      ctx.strokeText(letter.toUpperCase(), letterX, y)
    })

    ctx.restore()
  }, [selectedWord, selectedFont])

  // Initialize canvas and restore from localStorage
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !selectedWord || !showTracingCanvas) {
      if (canvas) {
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
        }
      }
      return
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        const rect = container.getBoundingClientRect()
        const wasInitialized = canvas.width > 0 && canvas.height > 0
        
        let currentImage: string | null = null
        if (wasInitialized) {
          currentImage = canvas.toDataURL()
        }
        
        canvas.width = rect.width
        canvas.height = 256
        
        ctx.lineWidth = 4
        ctx.lineCap = 'round'
        ctx.strokeStyle = '#000000'
        
        // Draw tracing guide
        if (selectedWord) {
          drawTracingGuide(ctx, canvas.width, canvas.height)
        }
        
        if (wasInitialized && currentImage) {
          const img = new Image()
          img.onload = () => {
            ctx.drawImage(img, 0, 0)
            if (selectedWord) {
              drawTracingGuide(ctx, canvas.width, canvas.height)
            }
          }
          img.src = currentImage
        } else {
          const saved = localStorage.getItem(`writing-canvas-${selectedWord}`)
          if (saved) {
            const img = new Image()
            img.onload = () => {
              ctx.drawImage(img, 0, 0)
              if (selectedWord) {
                drawTracingGuide(ctx, canvas.width, canvas.height)
              }
              setCanvasDirty(true)
            }
            img.src = saved
          }
        }
      }
    }

    const timeoutId = setTimeout(resizeCanvas, 50)
    window.addEventListener('resize', resizeCanvas)
    
    return () => {
      clearTimeout(timeoutId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [selectedWord, showTracingCanvas, drawTracingGuide])

  // Drawing functions
  const getPointFromEvent = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null

    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height

    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY
      }
    } else {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      }
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const point = getPointFromEvent(e)
    if (!point) return

    isDrawingRef.current = true
    lastPointRef.current = point
    setCanvasDirty(true)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !lastPointRef.current) return

    const point = getPointFromEvent(e)
    if (!point) return

    ctx.beginPath()
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
    ctx.lineTo(point.x, point.y)
    ctx.strokeStyle = '#000000'
    ctx.stroke()

    // Redraw tracing guide on top
    drawTracingGuide(ctx, canvas.width, canvas.height)

    lastPointRef.current = point
  }

  const stopDrawing = () => {
    if (isDrawingRef.current) {
      const canvas = canvasRef.current
      if (canvas && selectedWord) {
        const dataURL = canvas.toDataURL()
        localStorage.setItem(`writing-canvas-${selectedWord}`, dataURL)
      }
    }
    isDrawingRef.current = false
    lastPointRef.current = null
  }

  const handleWordSelect = (word: string) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setCanvasDirty(false)
    }
    localStorage.removeItem(`writing-canvas-${selectedWord || ''}`)
    setSelectedWord(word || null)
    setShowTracingCanvas(false)
    setShowSOSPractice(false)
  }

  const handleClear = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawTracingGuide(ctx, canvas.width, canvas.height)
      setCanvasDirty(false)
      if (selectedWord) {
        localStorage.removeItem(`writing-canvas-${selectedWord}`)
      }
    }
  }

  const handleSave = () => {
    const canvas = canvasRef.current
    if (canvas && selectedWord) {
      const dataURL = canvas.toDataURL()
      localStorage.setItem(`writing-canvas-${selectedWord}`, dataURL)
      alert('Progress saved!')
      setCanvasDirty(false)
    }
  }

  const handleStartTracing = () => {
    if (!selectedWord) {
      alert('Please select a word first!')
      return
    }
    setShowTracingCanvas(true)
  }

  const handleFinishTracing = () => {
    setShowTracingCanvas(false)
  }

  const handleStartSOS = async () => {
    if (!selectedWord) {
      alert('Please select a word first!')
      return
    }
    setShowSOSPractice(true)
    setSosCurrentLetter(0)
    setIsSOSPlaying(true)
    
    // Start letter-by-letter pronunciation
    await playSOSSequence()
  }

  const playSOSSequence = async (): Promise<void> => {
    if (!selectedWord || !synthRef.current) return

    for (let i = 0; i < selectedWord.length; i++) {
      setSosCurrentLetter(i)
      const letter = selectedWord[i].toUpperCase()
      
      // Speak the letter
      const utterance = new SpeechSynthesisUtterance(letter)
      utterance.rate = 0.8
      utterance.pitch = 1
      
      await new Promise<void>((resolve) => {
        utterance.onend = () => {
          setTimeout(resolve, 300) // Small delay between letters
        }
        synthRef.current?.speak(utterance)
      })
    }
    
    setIsSOSPlaying(false)
  }

  const handleEndSOS = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
    }
    setShowSOSPractice(false)
    setIsSOSPlaying(false)
    setSosCurrentLetter(0)
  }

  const fontClass = getFontClass(selectedFont)
  const fontStyle = getFontStyle(selectedFont)

  return (
    <div className="min-h-screen bg-background" style={fontStyle}>
      <main className="container mx-auto px-4 py-6 sm:py-8 md:py-10 max-w-7xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 sm:mb-10 md:mb-12"
        >
          {/* Font Selector - Top Right */}
          <div className="flex items-center justify-end gap-2 mb-4 sm:mb-5">
            <label className="text-xs sm:text-sm text-muted-foreground">Font</label>
            <select
              value={selectedFont}
              onChange={(e) => setSelectedFont(e.target.value as FontType)}
              className="h-8 sm:h-9 rounded-md border border-input bg-background px-2 sm:px-3 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              style={fontStyle}
            >
              <option value="default">Default</option>
              <option value="lexend-regular">Lexend Regular</option>
              <option value="lexend-deca">Lexend Deca</option>
              <option value="lexend-exa">Lexend Exa</option>
              <option value="lexend-giga">Lexend Giga</option>
              <option value="lexend-mega">Lexend Mega</option>
              <option value="lexend-tera">Lexend Tera</option>
              <option value="opendyslexic">OpenDyslexic</option>
              <option value="comic-neue">Comic Neue</option>
            </select>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              <Edit3 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Handwriting Mastery</span>
            </div>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 ${fontClass}`} style={fontStyle}>
              Learn Writing
            </h1>
            <p className={`text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-2 px-4 ${fontClass}`} style={fontStyle}>
              Develop handwriting mastery through guided, interactive activities.
            </p>
            <p className={`text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto px-4 ${fontClass}`} style={fontStyle}>
              Learn to form each letter and word step by step using Morphology, Kinesthetic Letter Formation, and Simultaneous Oral Spelling (SOS).
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-5 sm:gap-6">
          {/* Main Learning Area */}
          <div className="lg:col-span-3 space-y-5 sm:space-y-6">
            {/* Learning Method Tabs */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl" style={fontStyle}>Choose Your Learning Method</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="morphology" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                      <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Morphology</span>
                    </TabsTrigger>
                    <TabsTrigger value="kinesthetic" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                      <Hand className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Kinesthetic</span>
                    </TabsTrigger>
                    <TabsTrigger value="sos" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                      <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">SOS</span>
                    </TabsTrigger>
                  </TabsList>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <TabsContent value="morphology" className="mt-6">
                        <Card className="bg-blue-50/50 border-blue-200">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4 mb-4">
                              <div className="rounded-full bg-blue-100 p-3">
                                <BookOpen className="h-6 w-6 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <h3 className={`text-xl font-semibold mb-2 text-foreground ${fontClass}`} style={fontStyle}>Morphology for Spelling</h3>
                                <p className={`text-muted-foreground mb-4 ${fontClass}`} style={fontStyle}>
                                  Understand the structure and patterns of words. Learn how words are formed by breaking them down into meaningful parts (roots, prefixes, suffixes).
                                </p>
                                <div className={`bg-white rounded-lg p-4 mb-4 border border-border ${fontClass}`} style={fontStyle}>
                                  <p className="text-sm font-medium mb-2 text-foreground">Example: "Unhappiness"</p>
                                  <div className="flex flex-wrap gap-2">
                                    <Badge variant="outline">un-</Badge>
                                    <Badge variant="outline">happy</Badge>
                                    <Badge variant="outline">-ness</Badge>
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-2">
                                    Prefix: "un-" (not) + Root: "happy" + Suffix: "-ness" (state of)
                                  </p>
                                </div>
                                <Button className="w-full sm:w-auto">
                                  <Lightbulb className="h-4 w-4 mr-2" />
                                  Start Writing Practice
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="kinesthetic" className="mt-6">
                        <Card className="bg-purple-50/50 border-purple-200">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4 mb-4">
                              <div className="rounded-full bg-purple-100 p-3">
                                <Hand className="h-6 w-6 text-purple-600" />
                              </div>
                              <div className="flex-1">
                                <h3 className={`text-xl font-semibold mb-2 text-foreground ${fontClass}`} style={fontStyle}>Kinesthetic Letter Formation</h3>
                                <p className={`text-muted-foreground mb-4 ${fontClass}`} style={fontStyle}>
                                  Learn letters through physical movement and tracing. This method helps build muscle memory for proper letter formation.
                                </p>
                                <div className={`bg-white rounded-lg p-4 mb-4 border border-border ${fontClass}`} style={fontStyle}>
                                  <p className="text-sm font-medium mb-2 text-foreground">Tracing Guide:</p>
                                  <div className={`text-6xl font-bold text-purple-600 mb-2 text-center ${fontClass}`} style={fontStyle}>
                                    {selectedWord ? selectedWord[0] : 'A'}
                                  </div>
                                  <p className="text-xs text-muted-foreground text-center">
                                    {selectedWord 
                                      ? `Trace the word "${selectedWord}" following the dotted lines`
                                      : 'Select a word to begin tracing practice'
                                    }
                                  </p>
                                </div>
                                <Button 
                                  className="w-full sm:w-auto"
                                  onClick={handleStartTracing}
                                  disabled={!selectedWord}
                                >
                                  <Hand className="h-4 w-4 mr-2" />
                                  Start Tracing Practice
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="sos" className="mt-6">
                        <Card className="bg-green-50/50 border-green-200">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4 mb-4">
                              <div className="rounded-full bg-green-100 p-3">
                                <Volume2 className="h-6 w-6 text-green-600" />
                              </div>
                              <div className="flex-1">
                                <h3 className={`text-xl font-semibold mb-2 text-foreground ${fontClass}`} style={fontStyle}>Simultaneous Oral Spelling (SOS)</h3>
                                <p className={`text-muted-foreground mb-4 ${fontClass}`} style={fontStyle}>
                                  Combine speaking and writing to reinforce spelling. Say each letter aloud as you write it, creating a strong connection between sounds and letters.
                                </p>
                                <div className={`bg-white rounded-lg p-4 mb-4 border border-border ${fontClass}`} style={fontStyle}>
                                  <p className="text-sm font-medium mb-2 text-foreground">Practice Word:</p>
                                  {selectedWord ? (
                                    <div className="space-y-2">
                                      <div className={`text-2xl font-bold text-green-600 text-center mb-3 ${fontClass}`} style={fontStyle}>
                                        {selectedWord}
                                      </div>
                                      <div className="flex justify-center gap-2 flex-wrap">
                                        {selectedWord.split('').map((letter, idx) => (
                                          <Badge 
                                            key={idx} 
                                            variant={idx === sosCurrentLetter && showSOSPractice ? 'default' : 'secondary'} 
                                            className={`text-lg px-3 py-1 ${fontClass}`}
                                            style={fontStyle}
                                          >
                                            {letter.toUpperCase()}
                                          </Badge>
                                        ))}
                                      </div>
                                      <p className="text-xs text-muted-foreground text-center mt-3">
                                        Say each letter as you write: "{selectedWord.split('').join(' - ').toUpperCase()}"
                                      </p>
                                    </div>
                                  ) : (
                                    <p className="text-sm text-muted-foreground text-center py-4">
                                      Select a word from the suggestions to begin
                                    </p>
                                  )}
                                </div>
                                <Button 
                                  className="w-full sm:w-auto"
                                  onClick={handleStartSOS}
                                  disabled={!selectedWord || isSOSPlaying}
                                >
                                  <Volume2 className="h-4 w-4 mr-2" />
                                  {isSOSPlaying ? 'Playing...' : 'Start SOS Practice'}
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </motion.div>
                  </AnimatePresence>
                </Tabs>
              </CardContent>
            </Card>

            {/* SOS Practice Section */}
            <AnimatePresence>
              {showSOSPractice && selectedWord && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Card className="shadow-lg border-green-200 bg-green-50/50">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle style={fontStyle}>SOS Practice Session</CardTitle>
                        <Button variant="outline" size="sm" onClick={handleEndSOS}>
                          <X className="h-4 w-4 mr-2" />
                          End Practice
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="text-center">
                          <p className={`text-lg mb-4 ${fontClass}`} style={fontStyle}>
                            Spell: <span className="font-bold text-green-600">{selectedWord.toUpperCase()}</span>
                          </p>
                          <div className="flex justify-center gap-3 flex-wrap">
                            {selectedWord.split('').map((letter, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ scale: 1 }}
                                animate={{ 
                                  scale: idx === sosCurrentLetter ? 1.2 : 1,
                                  backgroundColor: idx === sosCurrentLetter ? 'rgba(34, 197, 94, 0.2)' : 'transparent'
                                }}
                                transition={{ duration: 0.2 }}
                                className={`px-4 py-2 rounded-lg border-2 ${
                                  idx === sosCurrentLetter ? 'border-green-500' : 'border-gray-300'
                                }`}
                              >
                                <span className={`text-3xl font-bold ${fontClass}`} style={fontStyle}>
                                  {letter.toUpperCase()}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                          <p className={`text-sm text-muted-foreground mt-4 ${fontClass}`} style={fontStyle}>
                            {isSOSPlaying 
                              ? `Listening: ${selectedWord[sosCurrentLetter]?.toUpperCase()}`
                              : 'Practice complete! Try again or select another word.'
                            }
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Interactive Writing Canvas - Only show when tracing is active */}
            <AnimatePresence>
              {showTracingCanvas && selectedWord && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Card className="shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle style={fontStyle}>Interactive Writing Canvas</CardTitle>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleClear}
                            disabled={!canvasDirty}
                          >
                            <RotateCcw className="h-4 w-4 mr-2" />
                            Clear
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleSave}
                            disabled={!canvasDirty}
                          >
                            <Save className="h-4 w-4 mr-2" />
                            Save Progress
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleFinishTracing}
                          >
                            <Check className="h-4 w-4 mr-2" />
                            Finish Tracing
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <p className={`text-sm text-muted-foreground text-center ${fontClass}`} style={fontStyle}>
                          Practice writing: <span className="font-semibold text-foreground">{selectedWord}</span>
                        </p>
                        {/* Interactive Canvas with Tracing Guide */}
                        <div className="w-full h-64 bg-gray-50 border-2 border-gray-300 rounded-lg overflow-hidden relative">
                          <canvas
                            ref={canvasRef}
                            className="absolute inset-0 cursor-crosshair"
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onTouchStart={(e) => {
                              e.preventDefault()
                              startDrawing(e)
                            }}
                            onTouchMove={(e) => {
                              e.preventDefault()
                              draw(e)
                            }}
                            onTouchEnd={(e) => {
                              e.preventDefault()
                              stopDrawing()
                            }}
                          />
                          {!canvasDirty && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <div className="text-center">
                                <Edit3 className="h-12 w-12 mx-auto mb-2 text-muted-foreground opacity-50" />
                                <p className={`text-sm text-muted-foreground ${fontClass}`} style={fontStyle}>
                                  Trace the dotted outline below
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                        {/* Letter-by-letter breakdown */}
                        <div className={`bg-blue-50 rounded-lg p-4 border border-blue-200 ${fontClass}`} style={fontStyle}>
                          <p className="text-sm font-medium mb-2 text-foreground">Write letter by letter:</p>
                          <div className="flex flex-wrap gap-2 justify-center">
                            {selectedWord.split('').map((letter, idx) => (
                              <Badge key={idx} variant="outline" className={`text-lg px-4 py-2 ${fontClass}`} style={fontStyle}>
                                {letter.toUpperCase()}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Word Suggestion Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg" style={fontStyle}>Word Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`text-sm text-muted-foreground mb-4 ${fontClass}`} style={fontStyle}>
                  Try writing these words:
                </p>
                <div className="space-y-2">
                  {WORD_SUGGESTIONS.map((word) => (
                    <Button
                      key={word}
                      variant={selectedWord === word ? 'default' : 'outline'}
                      className={`w-full justify-start ${fontClass}`}
                      style={fontStyle}
                      onClick={() => handleWordSelect(word)}
                    >
                      {word}
                      {selectedWord === word && (
                        <X 
                          className="h-4 w-4 ml-auto" 
                          onClick={(e) => {
                            e.stopPropagation()
                            handleWordSelect('')
                          }}
                        />
                      )}
                    </Button>
                  ))}
                </div>
                {selectedWord && (
                  <div className={`mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20 ${fontClass}`} style={fontStyle}>
                    <p className="text-sm font-medium text-foreground mb-1">Selected:</p>
                    <p className="text-lg font-bold text-primary">{selectedWord}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
