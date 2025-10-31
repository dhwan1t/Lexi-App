'use client'

import LandingFooter from '@/components/landing/LandingFooter'
import LexiMateButton from '@/components/lexi-mate/LexiMateButton'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, User, GraduationCap, BookOpenCheck, Headphones, Eye, Palette, Chrome, Download, Keyboard, Zap, Users, Edit3 } from 'lucide-react'
import WriteWithMeButton from '@/components/learning/WriteWithMeButton'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function LandingPage() {
  const sectionsRef = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const nodes = sectionsRef.current.filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
          }
        })
      },
      { threshold: 0.1 }
    )
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [])

  const setRef = (idx: number) => (el: HTMLElement | null) => {
    sectionsRef.current[idx] = el
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        {/* Hero */}
        <section
          id="hero"
          ref={setRef(0)}
          className="opacity-0 translate-y-4 transition-all duration-700"
        >
          <div className="container mx-auto px-4 py-10 md:py-16">
            <div className="grid lg:grid-cols-2 gap-5 items-center">
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tighter">
                  Read Better. <span className="text-primary">Learn Smarter.</span>
                </h1>
                <p className="text-muted-foreground text-xs md:text-sm max-w-xl">
                  A dyslexia-friendly companion that transforms text into an accessible, readable, and engaging experience — built for every learner.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link href="/lexi-tool">
                    <Button size="lg" className="h-8 px-5 text-xs">Try the Demo</Button>
                  </Link>
                  <a href="#problem">
                    <Button size="lg" variant="outline" className="h-8 px-5 text-xs">Learn More</Button>
                  </a>
                </div>
              </motion.div>
              <motion.div 
                className="hidden lg:block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card variant="secondary" className="p-4 border-0 shadow-xl">
                  <CardContent className="p-0">
                    <div className="grid gap-2.5">
                      <div className="rounded-lg bg-background/80 p-4 border border-border shadow-inner">
                        <div className="font-semibold mb-1 text-xs text-foreground">Enhanced Readability Example</div>
                        <p className="text-[11px] text-muted-foreground font-lexend leading-relaxed tracking-wide">
                          This text uses the <span className="text-primary font-semibold">Lexend font</span>, which is designed for readability. Notice the improved letter spacing and line height, making it easier to follow along without losing your place.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section id="problem" ref={setRef(1)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-10 md:py-14 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl md:text-2xl font-semibold mb-2.5 tracking-tight">Why Reading Online Can Be Hard</h2>
              <div className="w-12 h-0.5 bg-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground text-xs md:text-sm">
                Most digital content isn't optimized for readers with dyslexia. Dense fonts, tight spacing, and cluttered layouts make comprehension a challenge. Our mission is to create a digital environment where everyone can read comfortably and confidently.
              </p>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section id="solution" ref={setRef(2)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold mb-2.5 tracking-tight">Meet the Learning Companion</h2>
                <p className="text-muted-foreground text-xs md:text-sm mb-4">
                  A smart reading assistant that adapts content to your unique needs. Whether you prefer visual clarity or auditory learning, it transforms any text into an accessible, friendly reading experience.
                </p>
              </div>
              <Card className="shadow-lg">
                <CardContent className="p-4">
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <div className="rounded-lg border border-border p-2.5 bg-background">
                      <div className="font-medium mb-1 text-[11px] text-destructive">Before</div>
                      <p className="text-[11px] text-muted-foreground line-through">Dense font, low spacing, cluttered.</p>
                    </div>
                    <div className="rounded-lg border-2 border-green-500 p-2.5 bg-green-500/10">
                      <div className="font-medium mb-1 text-[11px] text-green-600">After</div>
                      <p className="text-[11px] text-green-700/80">Clear fonts, generous spacing, focused.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" ref={setRef(3)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-10 md:py-14 text-center">
            <h2 className="text-xl md:text-2xl font-semibold mb-2.5 tracking-tight">Core Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 text-xs md:text-sm">
              A suite of powerful tools designed to enhance focus, comprehension, and accessibility for every reader.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              <FeatureCard title="Readability Enhancer" description="Converts text using dyslexia-friendly fonts and optimized spacing." Icon={BookOpenCheck} />
              <FeatureCard title="Read Aloud (TTS)" description="Listen as the app reads text aloud for effective auditory learning." Icon={Headphones} />
              <FeatureCard title="Focus Highlighting" description="Word-by-word, line, or sentence tracking to maintain attention." Icon={Eye} />
              <FeatureCard title="Adjustable Themes" description="Choose light, dark, or sepia themes with custom contrast controls." Icon={Palette} />
              <FeatureCard title="Line-by-Line Mode" description="Dim surrounding text to create a focused, distraction-free reading pane." Icon={CheckCircle2} />
              <FeatureCard title="Browser Extension" description="Instantly enhance any webpage for a better, more accessible reading experience." Icon={CheckCircle2} />
            </div>
          </div>
        </section>

        {/* Audience */}
        <motion.section 
          id="audience" 
          ref={setRef(4)}
          className="opacity-0 translate-y-4 transition-all duration-700"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          <div className="container mx-auto px-4 py-12 md:py-16 text-center">
            <motion.h2 
              className="text-2xl md:text-3xl font-semibold mb-3 tracking-tight"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
            >
              Built for Every Reader
            </motion.h2>
            <motion.p 
              className="text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-10 text-sm md:text-base"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
              }}
            >
              From students with dyslexia to professionals who prefer clearer and more accessible text — our companion adapts to you.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <AudiencePill label="Students" Icon={GraduationCap} />
              <AudiencePill label="Neurodiverse" Icon={User} />
              <AudiencePill label="Educators" Icon={BookOpenCheck} />
              <AudiencePill label="Professionals" Icon={User} />
            </div>
          </div>
        </motion.section>

        {/* Learning Journey */}
        <section id="learning" ref={setRef(5)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-600 px-3 py-1.5 rounded-full text-xs font-medium mb-3">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Interactive Learning</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-3 tracking-tight">Master Reading and Number Recognition Step by Step</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
                Our guided learning journey helps you master alphabets and numbers, practice letter and number recognition, and build words progressively.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 mb-6">
              <Card className="shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 h-full">
                <CardContent className="p-5 text-center">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <BookOpenCheck className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-1.5">Learn Alphabets & Numbers</h3>
                  <p className="text-xs text-muted-foreground">
                    Explore letters and numbers with audio, visual cues, and interactive learning.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-5 text-center">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Eye className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-1.5">Letter & Number Recognition</h3>
                  <p className="text-xs text-muted-foreground">
                    Practice distinguishing visually similar letters and numbers through interactive quizzes.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-5 text-center">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Zap className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-1.5">Build Words</h3>
                  <p className="text-xs text-muted-foreground">
                    Progress from 3-letter to 6-letter words, building confidence and vocabulary step by step.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-6">
              <div className="relative flex flex-col md:flex-row items-center justify-center group min-h-[45px] md:min-h-[40px]">
                {/* Center: Start Learning Journey - Fades out completely on hover */}
                <div className="md:absolute md:inset-0 md:flex md:items-center md:justify-center md:opacity-100 md:scale-100 md:group-hover:opacity-0 md:group-hover:scale-95 md:group-hover:pointer-events-none transition-all duration-[750ms] ease-in-out order-1 md:order-2">
                  <Button
                    size="lg"
                    className="h-10 px-6 text-sm bg-blue-600 text-white font-medium rounded-lg shadow-md"
                    asChild
                  >
                    <Link href="/learn">
                      <GraduationCap className="h-4 w-4 mr-1.5" />
                      Start Learning Journey
                    </Link>
                  </Button>
                </div>

                {/* Two buttons that fade in on hover - Horizontally centered with even spacing */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5 md:absolute md:inset-0 md:flex md:items-center md:justify-center md:opacity-0 md:scale-95 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:scale-100 md:group-hover:pointer-events-auto transition-all duration-[750ms] ease-in-out order-2 md:order-1 w-full md:w-auto">
                  <Link
                    href="/learn"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow-md text-sm font-medium h-10 flex items-center justify-center whitespace-nowrap transition-colors duration-200 w-full md:w-auto"
                  >
                    Learn Alphabets
                  </Link>
                  <Link
                    href="/learn/numbers"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow-md text-sm font-medium h-10 flex items-center justify-center whitespace-nowrap transition-colors duration-200 w-full md:w-auto"
                  >
                    Learn Numbers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learn Writing */}
        <section id="learn-writing" ref={setRef(6)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <Card className="max-w-4xl mx-auto shadow-xl">
              <CardContent className="p-5 md:p-8 text-center">
                <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-600 px-2.5 py-1 rounded-full text-[11px] font-medium mb-4">
                  <Edit3 className="h-3 w-3" />
                  <span>Handwriting Mastery</span>
                </div>
                <h2 className="text-xl md:text-2xl font-semibold mb-2.5 tracking-tight">Learn Writing — Master Letter Formation</h2>
                <p className="text-muted-foreground mb-2 max-w-2xl mx-auto text-xs md:text-sm">
                  Help learners develop writing confidence through guided letter formation, kinesthetic techniques, and oral spelling support.
                </p>
                <p className="text-muted-foreground mb-5 max-w-2xl mx-auto text-xs md:text-sm">
                  Practice writing letters and words interactively with real-time visual and auditory feedback.
                </p>
                <div className="flex justify-center">
                  <WriteWithMeButton />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Demo */}
        <section id="demo" ref={setRef(7)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <div className="rounded-lg border border-border bg-card p-5 md:p-8 text-center shadow-2xl">
              <h2 className="text-xl md:text-2xl font-semibold mb-1.5 tracking-tight">Experience Real-Time Accessibility</h2>
              <p className="text-muted-foreground mb-4 max-w-xl mx-auto text-xs md:text-sm">
                Launch the fully-functional prototype locally and test real-time text transformation, text-to-speech, and our suite of adaptive reading tools.
              </p>
              <Link href="/lexi-tool">
                <Button size="lg" className="h-8 px-5 text-xs">Launch Local Demo</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Community & Collaboration */}
        <section id="community" ref={setRef(7)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-2.5 py-1 rounded-full text-[11px] font-medium mb-4">
                <Users className="h-3 w-3" />
                <span>Community & Collaboration</span>
              </div>
              <h2 className="text-xl md:text-2xl font-semibold mb-2.5 tracking-tight">Connect with Learners Worldwide</h2>
              <p className="text-muted-foreground mb-5 max-w-2xl mx-auto text-xs md:text-sm">
                Join a supportive community of learners, share ideas, collaborate on projects, and grow together. Connect with peers who share your interests and skills.
              </p>
              <Link href="/community">
                <Button size="lg" className="h-8 px-5 text-xs rounded-lg">
                  <Users className="h-3.5 w-3.5 mr-1" />
                  Join the Community
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Browser Extension */}
        <section id="extension" ref={setRef(9)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-2.5 py-1 rounded-full text-[11px] font-medium mb-2.5">
                <Chrome className="h-3 w-3" />
                <span>Browser Extension Available</span>
              </div>
              <h2 className="text-xl md:text-2xl font-semibold mb-2.5 tracking-tight">Transform Any Webpage</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-xs md:text-sm">
                Install our browser extension to enhance readability on any website you visit. One click, instant accessibility.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-5 mb-8">
              {/* Extension Features */}
              <Card className="shadow-lg">
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold mb-2.5 flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-primary" />
                    Extension Features
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-xs">Instant Page Transformation</div>
                        <p className="text-[11px] text-muted-foreground">Apply dyslexia-friendly fonts to any website</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-xs">Text-to-Speech</div>
                        <p className="text-[11px] text-muted-foreground">Listen to any webpage read aloud</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-xs">Reading Highlights</div>
                        <p className="text-[11px] text-muted-foreground">Line-by-line tracking for focus</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-xs">Keyboard Shortcuts</div>
                        <p className="text-[11px] text-muted-foreground">Alt+Shift+D to toggle, and more</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Development Setup */}
              <Card className="shadow-lg border-2 border-primary/20">
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold mb-2.5 flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5 text-primary" />
                    Load Extension (Development)
                  </h3>
                  <div className="space-y-2.5">
                    <div className="bg-muted/50 rounded-lg p-2.5 border border-border">
                      <div className="flex items-start gap-2 mb-2">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">1</div>
                        <div className="flex-1">
                          <p className="text-[11px] font-medium mb-0.5">Open Extension Settings</p>
                          <code className="text-[10px] bg-background px-1 py-0.5 rounded border border-border inline-block">chrome://extensions/</code>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 mb-2">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">2</div>
                        <div className="flex-1">
                          <p className="text-[11px] font-medium">Enable Developer Mode</p>
                          <p className="text-[10px] text-muted-foreground">Toggle switch in top-right corner</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 mb-2">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">3</div>
                        <div className="flex-1">
                          <p className="text-[11px] font-medium">Load Unpacked Extension</p>
                          <p className="text-[10px] text-muted-foreground">Select the <code className="bg-background px-0.5 rounded">/extension</code> folder</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">4</div>
                        <div className="flex-1">
                          <p className="text-[11px] font-medium">Start Using!</p>
                          <p className="text-[10px] text-muted-foreground">Extension icon appears in toolbar</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-2">
                      <p className="text-[11px] text-blue-700 dark:text-blue-300">
                        <strong className="font-semibold">Note:</strong> You'll need to setup icons and fonts first. See <code className="bg-blue-500/10 px-0.5 rounded">extension/ASSETS_SETUP.md</code> for instructions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Keyboard Shortcuts */}
            <Card className="shadow-lg bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-4">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-1.5">
                  <Keyboard className="h-3.5 w-3.5 text-primary" />
                  Extension Keyboard Shortcuts
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="bg-background/80 rounded-lg p-3 border border-border">
                    <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">Alt+Shift+D</kbd>
                    <p className="text-xs mt-1.5 text-muted-foreground">Toggle extension on/off</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 border border-border">
                    <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">Alt+Shift+T</kbd>
                    <p className="text-xs mt-1.5 text-muted-foreground">Start/stop text-to-speech</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 border border-border">
                    <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">Alt+Shift+H</kbd>
                    <p className="text-xs mt-1.5 text-muted-foreground">Cycle highlight modes</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 border border-border">
                    <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">Alt+Shift+R</kbd>
                    <p className="text-xs mt-1.5 text-muted-foreground">Reset page to original</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 border border-border">
                    <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">Alt+Shift+S</kbd>
                    <p className="text-xs mt-1.5 text-muted-foreground">Speak selected text</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 border border-border">
                    <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">Alt+Arrow Keys</kbd>
                    <p className="text-xs mt-1.5 text-muted-foreground">Navigate highlights</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Vision / Footer */}
        <section id="vision" ref={setRef(10)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-10 md:py-14 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl md:text-2xl font-semibold mb-3 tracking-tight">Making Digital Reading Inclusive for All</h2>
              <p className="text-muted-foreground text-xs md:text-sm mb-5">
                We believe technology should empower, not exclude. This is our first step toward a more accessible and inclusive digital world.
              </p>
            </div>
          </div>
        </section>
      </main>
      <LexiMateButton />
      <LandingFooter />
    </div>
  )
}

function FeatureCard({ title, description, Icon }: { title: string; description: string; Icon: React.ComponentType<{ className?: string }> }) {
  return (
    <Card className="h-full text-left bg-background shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
      <CardContent className="p-4">
        <div className="flex items-start gap-2.5">
          <div className="rounded-lg bg-primary/10 p-2 flex-shrink-0">
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <div className="space-y-0.5">
            <div className="font-semibold text-xs text-foreground">{title}</div>
            <p className="text-[11px] text-muted-foreground">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AudiencePill({ label, Icon }: { label: string; Icon: React.ComponentType<{ className?: string }> }) {
  const pillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } }
  };

  return (
    <motion.div
      variants={pillVariants}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center justify-center gap-2.5 rounded-lg border border-border bg-background p-4 shadow-lg hover:shadow-primary/20 transition-shadow cursor-pointer"
    >
      <div className="rounded-full bg-primary/10 p-2.5">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <span className="text-sm font-semibold text-foreground">{label}</span>
    </motion.div>
  )
}


