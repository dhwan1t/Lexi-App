'use client'

// ✅ Landing Page Profile Panel (User Account Popup)
// Appears when clicking profile icon on landing page — includes Billing, Settings, Progress, Sign Out, etc.

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  X, 
  Wallet, 
  HelpCircle, 
  Settings, 
  LogOut, 
  CreditCard, 
  FileText, 
  Package,
  UserCircle,
  Bell,
  Palette,
  TrendingUp
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface LandingProfileMenuProps {
  isOpen: boolean
  onClose: () => void
  triggerRef?: React.RefObject<HTMLElement>
}

export default function LandingProfileMenu({ isOpen, onClose, triggerRef }: LandingProfileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  // Mock user data
  const userName = 'tin-toster'
  const userInitials = 'TT'

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        if (triggerRef?.current && triggerRef.current.contains(event.target as Node)) {
          return // Don't close if clicking the trigger
        }
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose, triggerRef])

  // Handle ESC key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  // Toggle section expansion
  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    // TODO: Apply theme change to app
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  // Position calculation (appears below trigger)
  const [position, setPosition] = useState({ top: 60, right: 20 })

  useEffect(() => {
    if (isOpen && triggerRef?.current) {
      const updatePosition = () => {
        const rect = triggerRef.current?.getBoundingClientRect()
        if (rect) {
          setPosition({
            top: rect.bottom + 8,
            right: window.innerWidth - rect.right,
          })
        }
      }
      
      updatePosition()
      window.addEventListener('resize', updatePosition)
      window.addEventListener('scroll', updatePosition, true)
      
      return () => {
        window.removeEventListener('resize', updatePosition)
        window.removeEventListener('scroll', updatePosition, true)
      }
    }
  }, [isOpen, triggerRef])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Profile Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed z-50 w-[90vw] max-w-[320px] bg-card border border-border rounded-2xl shadow-xl backdrop-blur-lg backdrop-saturate-150 p-4 md:p-6"
            style={{
              top: `${position.top}px`,
              right: `${position.right}px`,
            }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header Section */}
            <div className="flex items-center gap-3 mb-3 pr-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-lg flex-shrink-0">
                {userInitials}
              </div>
              <div className="flex-1 min-w-0">
                {/* ✅ Username: Normal text by default, hover effects (black, pointer) */}
                <Link 
                  href="/profile"
                  onClick={onClose}
                  className="block text-base text-foreground transition-colors hover:text-black dark:hover:text-white cursor-pointer font-normal"
                >
                  {userName}
                </Link>
                <p className="text-xs text-amber-600 dark:text-amber-500 font-medium mt-0.5">
                  Access all features with our Premium subscription!
                </p>
              </div>
            </div>

            {/* Vertical Menu List */}
            <div className="space-y-1 mb-4">
              <VerticalMenuItem
                icon={CreditCard}
                label="Billing"
                onClick={() => toggleSection('billing')}
                isExpanded={expandedSection === 'billing'}
              />
              
              {expandedSection === 'billing' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden ml-4 pl-4 border-l border-border"
                >
                  <div className="space-y-1 py-2">
                    <SubMenuItem icon={Wallet} label="My Wallet" href="/billing/wallet" onClick={onClose} />
                    <SubMenuItem icon={FileText} label="Transaction History" href="/billing/history" onClick={onClose} />
                    <SubMenuItem icon={Package} label="Plans" href="/billing/plans" onClick={onClose} />
                  </div>
                </motion.div>
              )}

              <VerticalMenuItem
                icon={HelpCircle}
                label="Help"
                href="/help"
                onClick={onClose}
              />

              <VerticalMenuItem
                icon={TrendingUp}
                label="Progress"
                href="/profile"
                onClick={onClose}
              />

              <VerticalMenuItem
                icon={Settings}
                label="Settings"
                onClick={() => toggleSection('settings')}
                isExpanded={expandedSection === 'settings'}
              />

              {expandedSection === 'settings' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden ml-4 pl-4 border-l border-border"
                >
                  <div className="space-y-1 py-2">
                    <SubMenuItem icon={UserCircle} label="Basic Info" href="/profile" onClick={onClose} />
                    <SubMenuItem icon={CreditCard} label="Billing" href="/billing" onClick={onClose} />
                    <SubMenuItem icon={Bell} label="Notifications" href="/settings/notifications" onClick={onClose} />
                    <button
                      onClick={toggleTheme}
                      className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-accent transition-colors text-left"
                    >
                      <Palette className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">Theme: {theme === 'light' ? 'Light' : 'Dark'}</span>
                    </button>
                  </div>
                </motion.div>
              )}

              <VerticalMenuItem
                icon={LogOut}
                label="Sign Out"
                onClick={() => {
                  // TODO: Implement sign out logic
                  alert('Sign out functionality to be implemented')
                }}
                variant="destructive"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Vertical Menu Item Component
interface VerticalMenuItemProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href?: string
  onClick?: () => void
  isExpanded?: boolean
  variant?: 'default' | 'destructive'
}

function VerticalMenuItem({ icon: Icon, label, href, onClick, isExpanded, variant = 'default' }: VerticalMenuItemProps) {
  const baseClasses = "flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200 cursor-pointer text-left"
  const variantClasses = variant === 'destructive' 
    ? "hover:bg-destructive/10 hover:text-destructive text-muted-foreground"
    : "hover:bg-muted hover:text-foreground text-muted-foreground"
  const activeClasses = isExpanded ? "bg-primary/10 text-primary" : ""

  const content = (
    <>
      <Icon className="h-5 w-5 flex-shrink-0" />
      <span className="text-sm font-medium flex-1">{label}</span>
    </>
  )

  if (href) {
    return (
      <Link 
        href={href} 
        onClick={onClick}
        className={`${baseClasses} ${variantClasses}`}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${activeClasses}`}
    >
      {content}
    </button>
  )
}

// Sub Menu Item Component
interface SubMenuItemProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href: string
  onClick?: () => void
}

function SubMenuItem({ icon: Icon, label, href, onClick }: SubMenuItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      <span className="text-sm">{label}</span>
    </Link>
  )
}

