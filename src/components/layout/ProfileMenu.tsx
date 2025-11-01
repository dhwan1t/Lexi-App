'use client'

// ✅ Profile Panel (User Account Popup)
// Appears when clicking profile icon — includes Billing, Settings, Progress, Sign Out, etc.

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  X, 
  User, 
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
  TrendingUp,
  Trophy
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface ProfileMenuProps {
  isOpen: boolean
  onClose: () => void
  triggerRef?: React.RefObject<HTMLElement>
}

export default function ProfileMenu({ isOpen, onClose, triggerRef }: ProfileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  // Mock user data
  const userName = 'User Name'
  const userInitials = 'UN'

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
            className="fixed z-50 w-[90vw] max-w-[360px] bg-card border border-border rounded-2xl shadow-xl backdrop-blur-lg backdrop-saturate-150 p-4 md:p-6"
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
            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-lg">
                {userInitials}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-foreground truncate">{userName}</h3>
                <p className="text-xs text-amber-600 dark:text-amber-500 font-medium">
                  Access all features with our Premium subscription!
                </p>
              </div>
            </div>

            {/* Quick Menu Grid */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <MenuItem
                icon={Trophy}
                label="Contests"
                href="/contest"
              />
              <MenuItem
                icon={CreditCard}
                label="Billing"
                onClick={() => toggleSection('billing')}
                isActive={expandedSection === 'billing'}
              />
              <MenuItem
                icon={HelpCircle}
                label="Help"
                href="/help"
              />
              <MenuItem
                icon={TrendingUp}
                label="Progress"
                href="/profile"
              />
              <MenuItem
                icon={Settings}
                label="Settings"
                onClick={() => toggleSection('settings')}
                isActive={expandedSection === 'settings'}
              />
              <MenuItem
                icon={LogOut}
                label="Sign Out"
                onClick={() => {
                  // TODO: Implement sign out logic
                  alert('Sign out functionality to be implemented')
                }}
                variant="destructive"
              />
            </div>

            {/* Expanded Sections */}
            <AnimatePresence>
              {expandedSection === 'billing' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mb-4"
                >
                  <Card className="border-border bg-muted/50">
                    <CardContent className="p-3 space-y-2">
                      <SectionItem icon={Wallet} label="My Wallet" href="/billing/wallet" />
                      <SectionItem icon={FileText} label="Transaction History" href="/billing/history" />
                      <SectionItem icon={Package} label="Plans" href="/billing/plans" />
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {expandedSection === 'settings' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mb-4"
                >
                  <Card className="border-border bg-muted/50">
                    <CardContent className="p-3 space-y-2">
                      <SectionItem icon={UserCircle} label="Basic Info" href="/profile" />
                      <SectionItem icon={CreditCard} label="Billing" href="/billing" />
                      <SectionItem icon={Bell} label="Notifications" href="/settings/notifications" />
                      <button
                        onClick={toggleTheme}
                        className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-accent transition-colors text-left"
                      >
                        <Palette className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-foreground">Theme: {theme === 'light' ? 'Light' : 'Dark'}</span>
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Menu Item Component
interface MenuItemProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href?: string
  onClick?: () => void
  isActive?: boolean
  variant?: 'default' | 'destructive'
}

function MenuItem({ icon: Icon, label, href, onClick, isActive, variant = 'default' }: MenuItemProps) {
  const baseClasses = "flex flex-col items-center gap-2 p-3 rounded-lg transition-all duration-200 cursor-pointer"
  const variantClasses = variant === 'destructive' 
    ? "hover:bg-destructive/10 hover:text-destructive"
    : "hover:bg-muted hover:scale-105"
  const activeClasses = isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"

  const content = (
    <>
      <div className={`p-2 rounded-lg ${isActive ? 'bg-primary/20' : 'bg-muted'}`}>
        <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : ''}`} />
      </div>
      <span className="text-xs font-medium text-center">{label}</span>
    </>
  )

  if (href) {
    return (
      <Link 
        href={href} 
        className={`${baseClasses} ${variantClasses} ${activeClasses}`}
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

// Section Item Component
interface SectionItemProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href: string
}

function SectionItem({ icon: Icon, label, href }: SectionItemProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors"
    >
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-sm text-foreground">{label}</span>
    </Link>
  )
}

