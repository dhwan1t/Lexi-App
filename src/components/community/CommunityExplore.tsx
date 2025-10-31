'use client'

/**
 * CommunityExplore Component
 * 
 * Displays user discovery cards with filtering and connection features.
 * 
 * Future features to implement:
 * - Personalized recommendations using user progress data
 * - Rank-based access tiers (unlock more peers as rank increases)
 * - Connection request notifications
 * - User profiles with detailed learning stats
 * - Group formation for study sessions
 */

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { MOCK_USERS, CommunityUser, ALL_SKILLS, ALL_INTERESTS } from '@/data/communityData'
import { UserPlus, Check, Users } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CommunityExplore() {
  const [selectedSkill, setSelectedSkill] = useState<string>('all')
  const [selectedInterest, setSelectedInterest] = useState<string>('all')
  const [connectedUsers, setConnectedUsers] = useState<Set<string>>(new Set())
  const [userRank] = useState(5) // Mock current user rank
  const [rankProgress] = useState(65) // Mock progress to next rank

  const filteredUsers = MOCK_USERS.filter(user => {
    const skillMatch = selectedSkill === 'all' || user.skills.includes(selectedSkill)
    const interestMatch = selectedInterest === 'all' || user.interests.includes(selectedInterest)
    return skillMatch && interestMatch
  })

  const handleConnect = (userId: string) => {
    setConnectedUsers(prev => {
      const newSet = new Set(prev)
      if (newSet.has(userId)) {
        newSet.delete(userId)
      } else {
        newSet.add(userId)
      }
      return newSet
    })
    // TODO: Send connection request to backend API
    // TODO: Implement connection request acceptance/rejection flow
    // TODO: Add notification system for connection requests
  }

  return (
    <div className="flex-1 p-6 bg-white">
      {/* Rank Unlock Indicator */}
      <Card className="mb-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <Users className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Rank Unlock System</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Access to more peers unlocks as you rank up through quizzes and participation.
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground">Current Rank: <strong>Rank {userRank}</strong></span>
              <span className="text-muted-foreground">Progress to Rank {userRank + 1}</span>
            </div>
            <Progress value={rankProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Filter by Skill Set</label>
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All Skills</option>
              {ALL_SKILLS.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Filter by Interests</label>
            <select
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All Interests</option>
              {ALL_INTERESTS.map(interest => (
                <option key={interest} value={interest}>{interest}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Showing {filteredUsers.length} {filteredUsers.length === 1 ? 'person' : 'people'}
        </p>
      </div>

      {/* User Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map((user) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col items-center text-center mb-4">
                  <div className="relative mb-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-20 h-20 rounded-full border-2 border-border"
                    />
                    {user.isOnline && (
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">{user.name}</h3>
                  <Badge variant="secondary" className="mb-3">
                    Rank {user.rank}
                  </Badge>
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {user.skills.map((skill, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Interests</p>
                    <div className="flex flex-wrap gap-1">
                      {user.interests.map((interest, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full"
                  variant={connectedUsers.has(user.id) ? 'outline' : 'default'}
                  onClick={() => handleConnect(user.id)}
                >
                  {connectedUsers.has(user.id) ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Connected
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Connect
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No users found matching your filters.</p>
        </div>
      )}
    </div>
  )
}

