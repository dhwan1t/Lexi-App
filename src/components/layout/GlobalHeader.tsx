'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Menu, X, User, ArrowUpCircle } from 'lucide-react'
import LandingProfileMenu from '@/components/landing/LandingProfileMenu'
import ProfileMenu from './ProfileMenu'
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

export default function GlobalHeader() {
  const pathname = usePathname()
  const isLandingPage = pathname === '/'
  const [open, setOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const profileButtonRef = useRef<HTMLButtonElement>(null)

  const handleToggle = () => setOpen((prev) => !prev)
  const handleClose = () => setOpen(false)

  // Handle navigation clicks - scroll to section on landing page, navigate on others
  const handleNavClick = (href: string) => {
    handleClose()
    if (isLandingPage && href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else if (href.startsWith('#')) {
      // On other pages, navigate to landing page with hash
      window.location.href = `/${href}`
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2" onClick={handleClose}>
          <Image 
            src="/lexi%20app%20logo.png" 
            alt="Lexi Logo" 
            width={38} 
            height={38}
            priority
            className="h-9 w-9 md:h-10 md:w-10 flex-shrink-0 object-contain"
          />
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold text-foreground leading-none">Lexi</p>
            <p className="text-[10px] font-medium text-muted-foreground leading-tight mt-0.5 hidden md:block">Smart Reading Companion</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-[11px] font-medium md:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Upgrade Icon - Navigate to Plans */}
          <Link href="/plans" aria-label="Upgrade to Premium" title="View Plans">
            <motion.div
              whileHover={{ scale: 1.1, filter: "brightness(1.1)" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-yellow-400 hover:text-yellow-300 hover:scale-110 transition-all duration-300 ease-in-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowUpCircle className="h-6 w-6" />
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-300 ease-in-out hover:bg-accent hover:text-foreground hover:scale-110 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <User className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={handleToggle}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground md:hidden"
          >
            {open ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Profile Menu Popup */}
      {isLandingPage ? (
        <LandingProfileMenu 
          isOpen={showProfileMenu} 
          onClose={() => setShowProfileMenu(false)}
          triggerRef={profileButtonRef}
        />
      ) : (
        <ProfileMenu 
          isOpen={showProfileMenu} 
          onClose={() => setShowProfileMenu(false)}
          triggerRef={profileButtonRef}
        />
      )}

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container mx-auto flex flex-col gap-1.5 px-4 py-2.5 text-[11px] font-medium">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="rounded-md px-2 py-1.5 text-left text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {link.label}
              </button>
            ))}
            <div className="border-t border-border pt-1.5 mt-1.5 space-y-1.5">
              <Link href="/plans" onClick={handleClose}>
                <Button variant="outline" className="w-full justify-start text-yellow-400 hover:text-yellow-300 border-yellow-400/50" size="sm">
                  <ArrowUpCircle className="h-3 w-3 mr-1" />
                  Upgrade
                </Button>
              </Link>
              <Link href="/profile" onClick={handleClose}>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <User className="h-3 w-3 mr-1" />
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

