# 📋 Plan-Based Feature Access Integration Guide

## ✅ What's Been Implemented

### Core Infrastructure
1. **User Store** (`src/store/userStore.ts`)
   - Plan state management (free, pro, premium)
   - Daily usage tracking with automatic reset
   - Streak system with bonus rewards
   - Contest and chat message limits
   - Credits system
   - LocalStorage persistence

2. **Plan Helpers** (`src/utils/planHelpers.ts`)
   - Plan limits and configurations
   - Feature access checks
   - Usage limit validators
   - Upgrade message generators

3. **UI Components**
   - `UsageLimitModal.tsx` - Shows when daily limit is reached
   - `FontSelector.tsx` - Plan-aware font selector
   - `ContestAccessControl.tsx` - Contest access wrapper
   
4. **Hooks**
   - `useLessonTracking.ts` - Track lesson usage and limits

5. **Updated Pages**
   - `/plans` page now shows "Active Plan" badge and functional plan switching

## 🔧 How to Integrate Into Existing Components

### 1. Add Font Restrictions

**Replace existing font selects with the new FontSelector component:**

```tsx
// Before:
<select value={selectedFont} onChange={(e) => setSelectedFont(e.target.value)}>
  <option value="default">Default</option>
  <option value="lexend">Lexend-Regular</option>
  <option value="opendyslexic">OpenDyslexic-Regular</option>
  <option value="comic-neue">ComicNeue-Regular</option>
</select>

// After:
import FontSelector from '@/components/learning/FontSelector'

<FontSelector 
  value={selectedFont} 
  onChange={setSelectedFont}
  className="your-existing-classes"
/>
```

**Files to update:**
- `src/components/learning/ProgressTracker.tsx` (line ~121-130)
- `src/components/learning/NumberProgressTracker.tsx` (line ~112-122)
- `src/components/learning/LetterQuiz.tsx` (line ~187-196)
- `src/components/learning/NumberQuiz.tsx` (line ~182-191)

### 2. Add Lesson Usage Tracking

**In learning components, add usage tracking:**

```tsx
import { useLessonTracking } from '@/hooks/useLessonTracking'
import UsageLimitModal from '@/components/UsageLimitModal'

function YourLearningComponent() {
  const { 
    trackLessonStart, 
    trackLessonComplete, 
    showLimitModal, 
    setShowLimitModal 
  } = useLessonTracking()
  
  const handleStartLesson = () => {
    if (!trackLessonStart()) {
      return // Limit reached, modal will show
    }
    // Continue with lesson...
  }
  
  const handleCompleteLesson = () => {
    trackLessonComplete(2) // 2 minutes per lesson
    // Other completion logic...
  }
  
  return (
    <>
      {/* Your component JSX */}
      
      <UsageLimitModal 
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
      />
    </>
  )
}
```

**Files to update:**
- `src/app/learn/page.tsx` - Add to handleStartAlphabet
- `src/app/learn/numbers/page.tsx` - Add to number lessons
- `src/components/learning/ProgressTracker.tsx` - Track when letter is clicked

### 3. Restrict Contests

**Wrap contest page with access control:**

```tsx
// In src/app/contest/page.tsx

import ContestAccessControl from '@/components/contest/ContestAccessControl'
import { useUserStore } from '@/store/userStore'

export default function ContestPage() {
  const { incrementContestUsage } = useUserStore()
  
  const handleJoinContest = () => {
    incrementContestUsage() // Track contest start
    // Start contest logic...
  }
  
  return (
    <ContestAccessControl>
      {/* Existing contest page content */}
    </ContestAccessControl>
  )
}
```

### 4. Limit Lexi-Mate Chat Messages

**Add message limit checks:**

```tsx
// In src/app/lexi-mate/page.tsx or chat component

import { useUserStore } from '@/store/userStore'

function LexiMateChat() {
  const { 
    checkChatLimit, 
    incrementChatMessage, 
    dailyChatMessages, 
    userPlan 
  } = useUserStore()
  
  const handleSendMessage = (message: string) => {
    if (!checkChatLimit()) {
      // Show upgrade prompt
      setShowUpgradeModal(true)
      return
    }
    
    incrementChatMessage()
    // Send message logic...
  }
  
  // Show remaining messages for free users
  const remainingMessages = userPlan === 'free' ? 3 - dailyChatMessages : null
  
  return (
    <>
      {userPlan === 'free' && remainingMessages !== null && (
        <div className="text-xs text-gray-500">
          {remainingMessages} messages remaining today
        </div>
      )}
      {/* Rest of chat UI */}
    </>
  )
}
```

### 5. Restrict Voice Options

**Limit available voices based on plan:**

```tsx
import { useUserStore } from '@/store/userStore'
import { getAvailableVoiceCount } from '@/utils/planHelpers'

function VoiceSelector() {
  const { userPlan } = useUserStore()
  const voiceLimit = getAvailableVoiceCount(userPlan)
  
  const voices = [
    { id: 'male-us', name: 'English (US)', premium: false },
    { id: 'male-uk', name: 'English (UK)', premium: false },
    { id: 'male-in', name: 'English (IN)', premium: true },
  ]
  
  return (
    <select>
      {voices.map((voice, idx) => {
        const isLocked = voiceLimit <= idx
        return (
          <option 
            key={voice.id} 
            value={voice.id}
            disabled={isLocked}
          >
            {voice.name} {isLocked ? '🔒 Pro' : ''}
          </option>
        )
      })}
    </select>
  )
}
```

**Files to update:**
- `src/components/learning/ProgressTracker.tsx` (voice select ~114-119)
- `src/components/learning/NumberProgressTracker.tsx` (voice select)

### 6. Show Upgrade Prompts

**Add subtle upgrade hints to locked features:**

```tsx
import { useUserStore } from '@/store/userStore'
import { Lock } from 'lucide-react'
import Link from 'next/link'

function LockedFeatureCard({ feature }: { feature: string }) {
  const { userPlan } = useUserStore()
  
  if (userPlan === 'premium') return null // Don't show for premium
  
  return (
    <div className="relative">
      {/* Existing feature content with reduced opacity */}
      <div className="opacity-50 pointer-events-none">
        {/* Feature content */}
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm rounded-lg">
        <Link href="/plans">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg text-center">
            <Lock className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
            <p className="font-semibold text-sm">Upgrade to Pro</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Unlock {feature}
            </p>
          </div>
        </Link>
      </div>
    </div>
  )
}
```

### 7. Display User Plan & Streak in Profile

**Add plan and streak display:**

```tsx
// In src/app/profile/page.tsx

import { useUserStore } from '@/store/userStore'
import { PLAN_DETAILS } from '@/utils/planHelpers'

function ProfilePage() {
  const { userPlan, streakDays, credits } = useUserStore()
  const planInfo = PLAN_DETAILS[userPlan]
  
  return (
    <div>
      {/* Existing profile content */}
      
      {/* Plan Badge */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs opacity-80">Current Plan</p>
            <p className="text-2xl font-bold">{planInfo.displayName}</p>
          </div>
          <Link href="/plans">
            <Button variant="secondary" size="sm">Upgrade</Button>
          </Link>
        </div>
      </div>
      
      {/* Streak Display */}
      <div className="mt-4 p-4 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
            <p className="text-3xl font-bold text-orange-600">
              {streakDays} <span className="text-lg">days</span> 🔥
            </p>
          </div>
          {streakDays >= 30 && (
            <div className="text-right">
              <p className="text-xs text-gray-600 dark:text-gray-400">Bonus Earned!</p>
              <p className="text-lg font-semibold text-green-600">
                +{planInfo.streakBonus} credits
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Credits Balance */}
      <div className="mt-4 p-4 border-2 border-yellow-400 rounded-lg">
        <p className="text-sm text-gray-600 dark:text-gray-400">Credits</p>
        <p className="text-2xl font-bold">{credits} ✨</p>
      </div>
    </div>
  )
}
```

## 🎯 Testing Plan-Based Features

### Test Free Plan Limits
1. Set plan to 'free': `useUserStore.getState().setUserPlan('free')`
2. Try to:
   - Access more than 5 lessons (should show limit modal)
   - Select locked fonts (should be disabled)
   - Join more than 1 contest per week (should show upgrade prompt)
   - Send more than 3 chat messages (should block)

### Test Pro Plan Features
1. Set plan to 'pro': `useUserStore.getState().setUserPlan('pro')`
2. Verify:
   - All fonts are unlocked
   - Can access up to 5 contests per day
   - Unlimited chat messages
   - 60 minutes daily usage limit

### Test Premium Plan
1. Set plan to 'premium': `useUserStore.getState().setUserPlan('premium')`
2. Verify:
   - All features unlimited
   - No usage limits
   - All options available

## 📊 Plan Feature Matrix

| Feature | Free | Pro | Premium |
|---------|------|-----|---------|
| Daily Lessons | 5 | Unlimited (60 min) | Unlimited |
| Fonts | Lexend only | All fonts | All fonts |
| AI Voices | 1 | 3 | All |
| Contests | 1/week | 5/day | Unlimited |
| Lexi-Mate Chat | 3 msgs/day | Unlimited | Unlimited |
| Community Posts | Read-only | Full access | Full access |
| Chrome Extension | ❌ | ✅ | ✅ |
| Weekly Reports | ❌ | ✅ | ✅ |
| Mentor Support | ❌ | ❌ | ✅ |
| Offline Mode | ❌ | ❌ | ✅ |
| Streak Bonus (30d) | +300 credits | +700 credits | +1000 credits |

## 🚀 Deployment Checklist

- [x] User store with plan state created
- [x] Plan helpers and utilities created
- [x] Plans page updated with active badge
- [x] Usage limit modal created
- [x] Font selector with restrictions created
- [x] Contest access control created
- [x] Lesson tracking hook created
- [ ] Font selectors replaced in all learning components
- [ ] Lesson usage tracking integrated
- [ ] Voice restrictions implemented
- [ ] Contest access control integrated
- [ ] Lexi-Mate message limits added
- [ ] Profile page updated with plan/streak display
- [ ] All components tested with each plan tier

## 📝 Notes

- **Zero Layout Changes**: All restrictions are logic-only. Existing UI remains pixel-perfect.
- **Graceful Degradation**: Free users see locked features with upgrade prompts, not broken UI.
- **Persistence**: All plan data persists in localStorage via Zustand.
- **Automatic Reset**: Daily limits reset automatically at midnight.
- **Streak System**: Updates when users complete lessons, awards bonuses at 30-day milestones.

---

**Status**: Core infrastructure complete. Integration into existing components pending.

**Next Steps**: Follow the integration examples above to add plan checks to each feature area.



