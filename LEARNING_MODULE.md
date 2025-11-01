# Learning Module Documentation

## Overview
The Learning Module is an interactive, gamified system designed to help users (especially those with dyslexia) master alphabets, practice letter recognition, and build words progressively.

## Features

### 1. Alphabet Learning Mode
- **Visual Learning**: Shows uppercase and lowercase forms side-by-side
- **Audio Pronunciation**: Text-to-speech for each letter
- **Example Words**: "A for Apple" format with sample words
- **Progress Tracking**: Track which letters have been learned
- **Navigation**: Previous/Next buttons to move through the alphabet

**Location**: `/learn` → "Learn Alphabets" button

### 2. Letter Differentiation Quiz
- **Visual MCQ**: Multiple choice questions to identify letters
- **Confusable Pairs**: Focus on visually similar letters (b/d, p/q, m/n, etc.)
- **Immediate Feedback**: Correct/incorrect responses with visual and audio cues
- **Performance Tracking**: Records quiz attempts and accuracy
- **5 Questions per Letter**: Ensures thorough practice

**Location**: `/learn` → "Letter Recognition Quiz" button

### 3. Word Building Mode
- **Progressive Difficulty**: 3-letter → 4-letter → 5-letter → 6-letter words
- **Drag-and-Drop**: Tap letters to build words
- **Audio Hints**: Hear the word pronounced
- **Visual Hints**: Optional hint system
- **Unlock System**: Only accessible after completing all alphabet lessons
- **40 Words Total**: 10 words each for 3, 4, 5, and 6-letter categories

**Location**: `/learn` → Word Building section (unlocked after alphabet completion)

### 4. Progress Tracking & Gamification
- **Stats Dashboard**:
  - Letters Learned (X/26)
  - Words Mastered
  - Stars Earned
  - Badges Collected
  
- **Badges**:
  - 🎯 First Letter (learn 1 letter)
  - 📚 Alphabet Master (complete all 26 letters)
  - 🏗️ Word Builder (complete 5 words)
  - ⭐ Star Collector (earn 50 stars)
  - 🏆 Quiz Champion (5+ correct quiz answers for any letter)

- **Visual Progress**:
  - Alphabet grid showing completed letters
  - Progress bars for overall completion
  - Word difficulty breakdown

**Location**: Displayed on `/learn` main page

## Technical Implementation

### File Structure
```
src/
├── app/
│   └── learn/
│       └── page.tsx                 # Main learning page with menu
├── components/
│   └── learning/
│       ├── AlphabetCard.tsx         # Alphabet learning component
│       ├── LetterQuiz.tsx           # Quiz component
│       ├── WordBuilder.tsx          # Word building component
│       └── ProgressTracker.tsx      # Progress dashboard
├── store/
│   └── learningStore.ts             # Zustand store for progress
└── data/
    └── learningData.ts              # Alphabet and word data
```

### State Management
Uses **Zustand** with **localStorage persistence** to save:
- Alphabet completion status
- Quiz performance (attempts, correct answers)
- Word completion
- Stars and badges
- Current position in learning journey

### Data Structure

#### Alphabet Data
```typescript
{
  letter: 'A',
  uppercase: 'A',
  lowercase: 'a',
  word: 'Apple',
  description: 'A for Apple',
  confusableWith: [] // Letters that look similar
}
```

#### Word Data
```typescript
{
  word: 'cat',
  difficulty: 3,  // 3, 4, 5, or 6 letter words
  category: 'animals'
}
```

### Accessibility Features
- **Dyslexia-Friendly Fonts**: Lexend font throughout
- **Large Touch Targets**: 14-16px minimum for buttons
- **High Contrast**: Clear visual distinction
- **Audio Support**: Text-to-speech for all content
- **Generous Spacing**: Reduced cognitive load
- **Smooth Animations**: Gentle, non-distracting transitions
- **WCAG 2.1 AA Compliant**: Meets accessibility standards

## User Flow

### First-Time User
1. Visit `/learn`
2. See progress dashboard (all zeros)
3. Click "Learn Alphabets"
4. Go through letters A-Z with audio
5. Mark each letter as learned
6. Take quiz for each letter
7. Once all 26 letters complete → Word Building unlocks
8. Progress through 3, 4, 5, 6-letter words
9. Earn badges and stars

### Returning User
- Progress automatically loads from localStorage
- Can continue from where they left off
- Can review previously learned letters
- Can retake quizzes to improve scores

## Customization

### Adding More Words
Edit `/src/data/learningData.ts`:
```typescript
export const WORD_DATA: WordData[] = [
  { word: 'new', difficulty: 3, category: 'custom' },
  // Add more words here
]
```

### Adding More Badges
Edit `/src/components/learning/ProgressTracker.tsx`:
```typescript
const badges = [
  { id: 'new-badge', name: 'Badge Name', icon: '🎉', unlocked: condition },
  // Add more badges
]
```

### Changing Confusable Letter Pairs
Edit `/src/data/learningData.ts`:
```typescript
export const CONFUSABLE_PAIRS = [
  ['b', 'd'],
  ['your', 'pair'],
  // Add more pairs
]
```

## Navigation

### From Landing Page
- Header: "Learn Alphabets" button
- New section: "Start Learning Journey" button

### From Learning Page
- "Back to Menu" returns to learning dashboard
- "Back to Home" returns to landing page

## Future Enhancements (Stretch Goals)
- [ ] Review Mode for struggling letters
- [ ] Speed Round for faster drills
- [ ] Multi-language support
- [ ] Custom word lists
- [ ] Parent/teacher dashboard
- [ ] Printable progress reports
- [ ] Multiplayer challenges
- [ ] More badge types
- [ ] Sound effects for interactions
- [ ] Animated letter formations

## Browser Support
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Responsive design, touch-optimized

## Performance
- Lazy loading of components
- Optimized animations with Framer Motion
- Persistent state with Zustand
- No external API calls (all client-side)
