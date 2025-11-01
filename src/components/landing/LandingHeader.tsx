'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, User, Crown } from 'lucide-react'
import LandingProfileMenu from './LandingProfileMenu'
import { motion } from 'framer-motion'

const navLinks = [
  { href: '#problem', label: 'Challenge' },
  { href: '#solution', label: 'Solution' },
  { href: '#features', label: 'Features' },
  { href: '#audience', label: 'Audience' },
  { href: '#demo', label: 'Demo' },
  { href: '#extension', label: 'Extension' },
  { href: '#vision', label: 'Vision' },
]

export default function LandingHeader() {
  const [open, setOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const profileButtonRef = useRef<HTMLButtonElement>(null)

  const handleToggle = () => setOpen((prev) => !prev)
  const handleClose = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-3 sm:px-4 py-3 sm:py-4 md:py-5">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0" onClick={handleClose}>
          <Image 
            src="/lexi%20app%20logo.svg" 
            alt="Lexi Logo" 
            width={52} 
            height={52}
            priority
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex-shrink-0 object-contain"
          />
          <div className="leading-tight min-w-0">
            <p className="text-sm sm:text-base font-semibold text-foreground truncate">Lexi</p>
            <p className="text-xs sm:text-sm font-medium text-muted-foreground truncate">Smart Reading Companion</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Upgrade Button */}
          <Link 
            href="/plans"
            title="Upgrade"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full text-yellow-400 hover:text-yellow-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Crown className="h-4 w-4 sm:h-5 sm:w-5" />
            </motion.div>
          </Link>

          {/* User Profile Button - Opens Popup */}
          <button
            ref={profileButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setShowProfileMenu(!showProfileMenu)
            }}
            aria-label="User Profile"
            aria-expanded={showProfileMenu}
            className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-300 ease-in-out hover:bg-accent hover:text-foreground hover:scale-110 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <User className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={handleToggle}
            className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Profile Menu Popup - Only on Landing Page */}
      <LandingProfileMenu 
        isOpen={showProfileMenu} 
        onClose={() => setShowProfileMenu(false)}
        triggerRef={profileButtonRef}
      />

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container mx-auto flex flex-col gap-2 px-4 py-4 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleClose}
                className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {link.label}
              </a>
            ))}
            <div className="border-t border-border pt-2 mt-2">
              <Link href="/profile" onClick={handleClose}>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}


