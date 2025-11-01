'use client'

import { useState } from 'react'
import CommunitySidebar from '@/components/community/CommunitySidebar'
import CommunityExplore from '@/components/community/CommunityExplore'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CommunityPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-border p-3 sm:p-4 flex items-center justify-between">
        <h1 className="text-lg sm:text-xl font-semibold text-foreground">Community</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
        </Button>
      </div>

      {/* Main Layout */}
      <div className="flex h-[calc(100vh-64px)] lg:h-screen overflow-hidden">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:block">
          <CommunitySidebar />
        </div>

        {/* Sidebar - Mobile (Drawer) */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <CommunitySidebar isMobile onClose={() => setSidebarOpen(false)} />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto min-w-0">
          <div className="hidden lg:block p-5 sm:p-6 border-b border-border bg-white sticky top-0 z-10">
            <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Explore New People</h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Connect with learners, share ideas, and grow together
            </p>
          </div>
          <CommunityExplore />
        </div>
      </div>
    </div>
  )
}

