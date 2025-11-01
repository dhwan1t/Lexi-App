'use client'

import LandingFooter from '@/components/landing/LandingFooter'
import LexiMateButton from '@/components/lexi-mate/LexiMateButton'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, User, GraduationCap, BookOpenCheck, Headphones, Eye, Palette, Chrome, Download, Keyboard, Zap, Users, Edit3, Trophy } from 'lucide-react'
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
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
              <motion.div 
                className="space-y-4 sm:space-y-5"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tighter">
                  Read Better. <span className="text-primary">Learn Smarter.</span>
                </h1>
                <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-xl">
                  A dyslexia-friendly companion that transforms text into an accessible, readable, and engaging experience — built for every learner.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/lexi-tool">
                    <Button size="lg" className="h-10 sm:h-11 px-6 sm:px-8 text-sm sm:text-base">Try the Demo</Button>
                  </Link>
                  <a href="#problem">
                    <Button size="lg" variant="outline" className="h-10 sm:h-11 px-6 sm:px-8 text-sm sm:text-base">Learn More</Button>
                  </a>
                </div>
              </motion.div>
              <motion.div 
                className="hidden lg:block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card variant="secondary" className="p-4 lg:p-6 border-0 shadow-xl">
                  <CardContent className="p-0">
                    <div className="grid gap-3">
                      <div className="rounded-lg bg-background/80 p-4 lg:p-5 border border-border shadow-inner">
                        <div className="font-semibold mb-2 text-sm lg:text-base text-foreground">Enhanced Readability Example</div>
                        <p className="text-xs lg:text-sm text-muted-foreground font-lexend leading-relaxed tracking-wide">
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
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Why Reading Online Can Be Hard</h2>
              <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mb-4 sm:mb-6"></div>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
                Most digital content isn't optimized for readers with dyslexia. Dense fonts, tight spacing, and cluttered layouts make comprehension a challenge. Our mission is to create a digital environment where everyone can read comfortably and confidently.
              </p>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section id="solution" ref={setRef(2)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Meet the Learning Companion</h2>
                <p className="text-muted-foreground text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
                  A smart reading assistant that adapts content to your unique needs. Whether you prefer visual clarity or auditory learning, it transforms any text into an accessible, friendly reading experience.
                </p>
              </div>
              <Card className="shadow-lg">
                <CardContent className="p-4 sm:p-6">
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="rounded-lg border border-border p-3 sm:p-4 bg-background">
                      <div className="font-medium mb-2 text-xs sm:text-sm text-destructive">Before</div>
                      <p className="text-xs sm:text-sm text-muted-foreground line-through">Dense font, low spacing, cluttered.</p>
                    </div>
                    <div className="rounded-lg border-2 border-green-500 p-3 sm:p-4 bg-green-500/10">
                      <div className="font-medium mb-2 text-xs sm:text-sm text-green-600">After</div>
                      <p className="text-xs sm:text-sm text-green-700/80">Clear fonts, generous spacing, focused.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" ref={setRef(3)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Core Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-12 text-sm sm:text-base md:text-lg leading-relaxed">
              A suite of powerful tools designed to enhance focus, comprehension, and accessibility for every reader.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 text-left">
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
          <div className="container mx-auto px-4 py-10 sm:py-14 md:py-20 text-center">
            <motion.h2 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-5 tracking-tight"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
            >
              Built for Every Reader
            </motion.h2>
            <motion.p 
              className="text-muted-foreground max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-14 text-sm sm:text-base md:text-lg leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
              }}
            >
              From students with dyslexia to professionals who prefer clearer and more accessible text — our companion adapts to you.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              <AudiencePill label="Students" Icon={GraduationCap} />
              <AudiencePill label="Neurodiverse" Icon={User} />
              <AudiencePill label="Educators" Icon={BookOpenCheck} />
              <AudiencePill label="Professionals" Icon={User} />
            </div>
          </div>
        </motion.section>

        {/* Learning Journey */}
        <section id="learning" ref={setRef(5)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-10 sm:py-14 md:py-20">
            <div className="text-center mb-10 sm:mb-12 md:mb-14">
              <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <GraduationCap className="h-4 w-4" />
                <span>Interactive Learning</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-5 tracking-tight">Master Reading and Number Recognition Step by Step</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                Our guided learning journey helps you master alphabets and numbers, practice letter and number recognition, and build words progressively.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 sm:gap-6 mb-8 sm:mb-10">
              <Card className="shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 h-full">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpenCheck className="h-7 w-7 sm:h-8 sm:w-8 text-blue-600" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2">Learn Alphabets & Numbers</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Explore letters and numbers with audio, visual cues, and interactive learning.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-full">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="h-7 w-7 sm:h-8 sm:w-8 text-purple-600" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2">Letter & Number Recognition</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Practice distinguishing visually similar letters and numbers through interactive quizzes.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-7 w-7 sm:h-8 sm:w-8 text-green-600" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2">Build Words</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Progress from 3-letter to 6-letter words, building confidence and vocabulary step by step.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8 sm:mt-10">
              <div className="relative flex flex-col md:flex-row items-center justify-center group min-h-[100px] sm:min-h-[50px] md:min-h-[48px]">
                {/* Center: Start Learning Journey - Fades out completely on hover */}
                <div className="md:absolute md:inset-0 md:flex md:items-center md:justify-center md:opacity-100 md:scale-100 md:group-hover:opacity-0 md:group-hover:scale-95 md:group-hover:pointer-events-none transition-all duration-[750ms] ease-in-out order-1 md:order-2">
                  <Button
                    size="lg"
                    className="h-11 sm:h-12 px-6 sm:px-8 text-sm sm:text-base bg-blue-600 text-white font-medium rounded-lg shadow-md"
                    asChild
                  >
                    <Link href="/learn">
                      <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                      Start Learning Journey
                    </Link>
                  </Button>
                </div>

                {/* Two buttons that fade in on hover - Horizontally centered with even spacing */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5 md:absolute md:inset-0 md:flex md:items-center md:justify-center md:opacity-0 md:scale-95 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:scale-100 md:group-hover:pointer-events-auto transition-all duration-[750ms] ease-in-out order-2 md:order-1 w-full md:w-auto">
                  <Link
                    href="/learn"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg shadow-md text-sm sm:text-base font-medium h-11 sm:h-12 flex items-center justify-center whitespace-nowrap transition-colors duration-200 w-full md:w-auto"
                  >
                    Learn Alphabets
                  </Link>
                  <Link
                    href="/learn/numbers"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg shadow-md text-sm sm:text-base font-medium h-11 sm:h-12 flex items-center justify-center whitespace-nowrap transition-colors duration-200 w-full md:w-auto"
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
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <Card className="max-w-4xl mx-auto shadow-xl">
              <CardContent className="p-6 sm:p-8 md:p-10 text-center">
                <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-5">
                  <Edit3 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Handwriting Mastery</span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Learn Writing — Master Letter Formation</h2>
                <p className="text-muted-foreground mb-3 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                  Help learners develop writing confidence through guided letter formation, kinesthetic techniques, and oral spelling support.
                </p>
                <p className="text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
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
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8 md:p-10 text-center shadow-2xl">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Experience Real-Time Accessibility</h2>
              <p className="text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                Launch the fully-functional prototype locally and test real-time text transformation, text-to-speech, and our suite of adaptive reading tools.
              </p>
              <Link href="/lexi-tool">
                <Button size="lg" className="h-10 sm:h-11 px-6 sm:px-8 text-sm sm:text-base">Launch Local Demo</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Learning Contests */}
        <section id="contests" ref={setRef(8)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <Card className="max-w-4xl mx-auto shadow-xl border-2 border-yellow-200 dark:border-yellow-800">
              <CardContent className="p-6 sm:p-8 md:p-10 text-center">
                <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-5">
                  <Trophy className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Compete & Learn</span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Learning Contests</h2>
                <p className="text-muted-foreground mb-3 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                  Participate & compete with other learners — earn Lex Points and climb the ranks.
                </p>
                <p className="text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                  Join timed contests featuring varied question types (alphanumeric series, word-similarity, synonyms & antonyms, pattern recognition) and show off your reading and reasoning skills.
                </p>
                <Link href="/contest">
                  <Button 
                    size="lg" 
                    className="h-10 sm:h-11 px-6 sm:px-8 text-sm sm:text-base bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Trophy className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Join Contest
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Community & Collaboration */}
        <section id="community" ref={setRef(9)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-5">
                <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Community & Collaboration</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Connect with Learners Worldwide</h2>
              <p className="text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                Join a supportive community of learners, share ideas, collaborate on projects, and grow together. Connect with peers who share your interests and skills.
              </p>
              <Link href="/community">
                <Button size="lg" className="h-10 sm:h-11 px-6 sm:px-8 text-sm sm:text-base rounded-lg">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  Join the Community
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Browser Extension */}
        <section id="extension" ref={setRef(10)} className="opacity-0 translate-y-4 transition-all duration-700">
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4">
                <Chrome className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Browser Extension Available</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 tracking-tight">Transform Any Webpage</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                Install our browser extension to enhance readability on any website you visit. One click, instant accessibility.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 mb-8 sm:mb-10">
              {/* Extension Features */}
              <Card className="shadow-lg">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2">
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Extension Features
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-sm sm:text-base">Instant Page Transformation</div>
                        <p className="text-xs sm:text-sm text-muted-foreground">Apply dyslexia-friendly fonts to any website</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-sm sm:text-base">Text-to-Speech</div>
                        <p className="text-xs sm:text-sm text-muted-foreground">Listen to any webpage read aloud</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-sm sm:text-base">Reading Highlights</div>
                        <p className="text-xs sm:text-sm text-muted-foreground">Line-by-line tracking for focus</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-sm sm:text-base">Keyboard Shortcuts</div>
                        <p className="text-xs sm:text-sm text-muted-foreground">Alt+Shift+D to toggle, and more</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Development Setup */}
              <Card className="shadow-lg border-2 border-primary/20">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2">
                    <Download className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    Load Extension (Development)
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="bg-muted/50 rounded-lg p-3 sm:p-4 border border-border">
                      <div className="flex items-start gap-2 sm:gap-3 mb-3">
                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">1</div>
                        <div className="flex-1">
                          <p className="text-xs sm:text-sm font-medium mb-1">Open Extension Settings</p>
                          <code className="text-xs bg-background px-2 py-1 rounded border border-border inline-block">chrome://extensions/</code>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3 mb-3">
                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">2</div>
                        <div className="flex-1">
                          <p className="text-xs sm:text-sm font-medium">Enable Developer Mode</p>
                          <p className="text-xs text-muted-foreground">Toggle switch in top-right corner</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3 mb-3">
                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">3</div>
                        <div className="flex-1">
                          <p className="text-xs sm:text-sm font-medium">Load Unpacked Extension</p>
                          <p className="text-xs text-muted-foreground">Select the <code className="bg-background px-1 rounded">/extension</code> folder</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">4</div>
                        <div className="flex-1">
                          <p className="text-xs sm:text-sm font-medium">Start Using!</p>
                          <p className="text-xs text-muted-foreground">Extension icon appears in toolbar</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                      <p className="text-xs sm:text-sm text-blue-700 dark:text-blue-300">
                        <strong className="font-semibold">Note:</strong> You'll need to setup icons and fonts first. See <code className="bg-blue-500/10 px-1 rounded">extension/ASSETS_SETUP.md</code> for instructions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Keyboard Shortcuts */}
            <Card className="shadow-lg bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-5 flex items-center gap-2">
                  <Keyboard className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Extension Keyboard Shortcuts
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-background/80 rounded-lg p-3 sm:p-4 border border-border">
                    <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono border border-border">Alt+Shift+D</kbd>
                    <p className="text-xs sm:text-sm mt-2 text-muted-foreground">Toggle extension on/off</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 sm:p-4 border border-border">
                    <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono border border-border">Alt+Shift+T</kbd>
                    <p className="text-xs sm:text-sm mt-2 text-muted-foreground">Start/stop text-to-speech</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 sm:p-4 border border-border">
                    <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono border border-border">Alt+Shift+H</kbd>
                    <p className="text-xs sm:text-sm mt-2 text-muted-foreground">Cycle highlight modes</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 sm:p-4 border border-border">
                    <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono border border-border">Alt+Shift+R</kbd>
                    <p className="text-xs sm:text-sm mt-2 text-muted-foreground">Reset page to original</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 sm:p-4 border border-border">
                    <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono border border-border">Alt+Shift+S</kbd>
                    <p className="text-xs sm:text-sm mt-2 text-muted-foreground">Speak selected text</p>
                  </div>
                  <div className="bg-background/80 rounded-lg p-3 sm:p-4 border border-border">
                    <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono border border-border">Alt+Arrow Keys</kbd>
                    <p className="text-xs sm:text-sm mt-2 text-muted-foreground">Navigate highlights</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Vision / Footer */}
        <section id="vision" ref={setRef(11)} className="opacity-0 translate-y-4 transition-all duration-700 bg-muted/60">
          <div className="container mx-auto px-4 py-10 sm:py-14 md:py-20 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6 tracking-tight">Making Digital Reading Inclusive for All</h2>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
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
      <CardContent className="p-4 sm:p-5 md:p-6">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="rounded-lg bg-primary/10 p-2.5 sm:p-3 flex-shrink-0">
            <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          </div>
          <div className="space-y-1 sm:space-y-1.5">
            <div className="font-semibold text-sm sm:text-base text-foreground">{title}</div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{description}</p>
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
      className="flex flex-col items-center justify-center gap-3 sm:gap-4 rounded-lg border border-border bg-background p-5 sm:p-6 shadow-lg hover:shadow-primary/20 transition-shadow cursor-pointer"
    >
      <div className="rounded-full bg-primary/10 p-3 sm:p-4">
        <Icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary" />
      </div>
      <span className="text-sm sm:text-base md:text-lg font-semibold text-foreground">{label}</span>
    </motion.div>
  )
}


