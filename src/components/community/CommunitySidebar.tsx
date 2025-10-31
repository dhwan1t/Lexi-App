'use client'

/**
 * CommunitySidebar Component
 * 
 * Displays friends list and chat functionality.
 * 
 * Future features to implement:
 * - Real-time chat with socket.io or Firebase
 * - Message notifications
 * - Typing indicators
 * - File sharing in chat
 */

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MOCK_FRIENDS, Friend } from '@/data/communityData'
import { Search, MessageCircle, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface CommunitySidebarProps {
  isMobile?: boolean
  onClose?: () => void
}

export default function CommunitySidebar({ isMobile = false, onClose }: CommunitySidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null)

  const filteredFriends = MOCK_FRIENDS.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <div className={`h-full flex flex-col bg-gray-50 border-r border-border ${isMobile ? 'w-full' : 'w-[300px]'} ${isMobile ? 'fixed inset-0 z-50' : ''}`}>
        {/* Header */}
        <div className="p-4 border-b border-border bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Friends & Chats</h2>
            {isMobile && onClose && (
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search friends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Friends List */}
        <div className="flex-1 overflow-y-auto p-2">
          {filteredFriends.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No friends found</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredFriends.map((friend) => (
                <motion.div
                  key={friend.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer hover:shadow-md transition-shadow ${
                      selectedFriend?.id === friend.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedFriend(friend)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={friend.avatar}
                            alt={friend.name}
                            className="w-12 h-12 rounded-full border-2 border-border"
                          />
                          {friend.isOnline && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-sm text-foreground truncate">{friend.name}</p>
                            {friend.mood && <span className="text-lg">{friend.mood}</span>}
                          </div>
                          {friend.lastMessage && (
                            <p className="text-xs text-muted-foreground truncate">{friend.lastMessage}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chat Modal/Overlay */}
      <AnimatePresence>
        {selectedFriend && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
            onClick={() => setSelectedFriend(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[600px] flex flex-col"
            >
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedFriend.avatar}
                    alt={selectedFriend.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{selectedFriend.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {selectedFriend.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedFriend(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Chat Messages (Placeholder) */}
              <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-border">
                    <p className="text-sm text-foreground">
                      Hello! This is a placeholder chat. Real-time messaging will be implemented in the future.
                    </p>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-3 shadow-sm border border-primary/20 ml-auto max-w-[80%]">
                    <p className="text-sm text-foreground">
                      Hi {selectedFriend.name}! Great to connect with you.
                    </p>
                  </div>
                </div>
              </div>

              {/* Chat Input (Placeholder) */}
              {/* TODO: Implement real-time messaging with socket.io or Firebase */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    disabled
                    className="flex-1"
                  />
                  <Button disabled>
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Chat functionality coming soon
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

