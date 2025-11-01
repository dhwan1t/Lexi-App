export interface CommunityUser {
  id: string
  name: string
  avatar: string
  skills: string[]
  interests: string[]
  rank: number
  mood?: string
  isOnline?: boolean
}

export interface Friend {
  id: string
  name: string
  avatar: string
  mood?: string
  isOnline?: boolean
  lastMessage?: string
  lastMessageTime?: string
}

// Mock friends data for sidebar
export const MOCK_FRIENDS: Friend[] = [
  {
    id: 'friend1',
    name: 'Alex Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    mood: '😊',
    isOnline: true,
    lastMessage: 'Great work on the alphabet quiz!',
    lastMessageTime: '2m ago'
  },
  {
    id: 'friend2',
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    mood: '🎉',
    isOnline: true,
    lastMessage: 'Thanks for the study tips!',
    lastMessageTime: '15m ago'
  },
  {
    id: 'friend3',
    name: 'Mike Williams',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    mood: '🚀',
    isOnline: false,
    lastMessage: 'See you at the next session',
    lastMessageTime: '1h ago'
  },
  {
    id: 'friend4',
    name: 'Emma Davis',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    mood: '✨',
    isOnline: true,
    lastMessage: 'Love the new features!',
    lastMessageTime: '30m ago'
  },
  {
    id: 'friend5',
    name: 'David Brown',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    mood: '📚',
    isOnline: false,
    lastMessage: 'Thanks for helping me practice!',
    lastMessageTime: '3h ago'
  }
]

// Mock users for exploration
export const MOCK_USERS: CommunityUser[] = [
  {
    id: 'user1',
    name: 'Jordan Martinez',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
    skills: ['Python', 'Data Science', 'Machine Learning'],
    interests: ['AI', 'Accessibility', 'Hackathons'],
    rank: 8,
    isOnline: true
  },
  {
    id: 'user2',
    name: 'Riley Taylor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riley',
    skills: ['Web Design', 'UI/UX'],
    interests: ['Design', 'Accessibility', 'Education'],
    rank: 5,
    isOnline: false
  },
  {
    id: 'user3',
    name: 'Casey Anderson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
    skills: ['JavaScript', 'React', 'TypeScript'],
    interests: ['Web Development', 'Open Source', 'Hackathons'],
    rank: 12,
    isOnline: true
  },
  {
    id: 'user4',
    name: 'Morgan Lee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
    skills: ['Writing', 'Education'],
    interests: ['Accessibility', 'Reading', 'Teaching'],
    rank: 6,
    isOnline: true
  },
  {
    id: 'user5',
    name: 'Taylor Kim',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
    skills: ['Python', 'Backend Development'],
    interests: ['AI', 'Machine Learning', 'Hackathons'],
    rank: 10,
    isOnline: false
  },
  {
    id: 'user6',
    name: 'Jamie Park',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie',
    skills: ['Graphic Design', 'Illustration'],
    interests: ['Design', 'Art', 'Accessibility'],
    rank: 4,
    isOnline: true
  },
  {
    id: 'user7',
    name: 'Avery White',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Avery',
    skills: ['Full Stack Development', 'Node.js'],
    interests: ['Web Development', 'Open Source', 'Education'],
    rank: 9,
    isOnline: true
  },
  {
    id: 'user8',
    name: 'Quinn Garcia',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quinn',
    skills: ['Data Analysis', 'Statistics'],
    interests: ['Data Science', 'AI', 'Research'],
    rank: 7,
    isOnline: false
  }
]

// Extract unique skills and interests for filters
export const ALL_SKILLS = Array.from(new Set(MOCK_USERS.flatMap(user => user.skills))).sort()
export const ALL_INTERESTS = Array.from(new Set(MOCK_USERS.flatMap(user => user.interests))).sort()

