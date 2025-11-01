import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { FontProvider } from './providers/FontProvider'
import GlobalHeader from '@/components/layout/GlobalHeader'
import GlobalFontSelector from '@/components/layout/GlobalFontSelector'
import FontInitializer from '@/components/layout/FontInitializer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Lexi - Smart Reading Companion',
  description: 'A dyslexia-friendly learning companion for enhanced reading and comprehension. Learn alphabets and numbers with interactive tools.',
  keywords: ['dyslexia', 'accessibility', 'reading aid', 'text-to-speech', 'learning', 'alphabets', 'numbers'],
  authors: [{ name: 'Shresth Chauhan' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
        <link 
          href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@300;400;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <FontProvider>
          <ThemeProvider>
            <FontInitializer />
            <GlobalHeader />
            {children}
            <GlobalFontSelector />
          </ThemeProvider>
        </FontProvider>
      </body>
    </html>
  )
}
