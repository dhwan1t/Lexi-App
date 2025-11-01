# 🧠 Lexi - Smart Reading Companion

A comprehensive web application and browser extension designed to make digital reading and learning more inclusive and accessible for users with dyslexia and reading difficulties.

## ✨ Features

### Web Application
- **📝 Text Input Options**: Paste text directly or upload PDF, DOCX, and TXT files
- **🎨 Dyslexia-Friendly Formatting**: OpenDyslexic, Lexend, and Comic Neue fonts with optimized spacing
- **🔊 Text-to-Speech**: Unified TTS system with customizable voice, speed, and pitch across all pages
- **🎯 Focus Highlighting**: Word-by-word and line-by-line reading modes
- **🌈 Adaptive Themes**: Light, dark, sepia, and custom color schemes
- **⚙️ Personalization**: Extensive customization options for fonts, spacing, and colors

### Learning Modules

#### Alphabet Learning
- **🔤 Interactive Alphabet Grid**: Clickable alphabet cards (A-Z) with hover effects, visual feedback, and TTS pronunciation
- **🔠 Dual Letter Display**: Both uppercase and lowercase letters shown simultaneously in each grid cell
- **🎨 Font Selector**: Switch between Lexend, OpenDyslexic, Arial, and Georgia fonts for the alphabet grid
- **✨ Improved Modal Visibility**: Enhanced text contrast with proper color coding for uppercase (darker) and lowercase (lighter)
- **🗣️ TTS Voice Selection**: Choose from English (US), English (UK), and English (IN) accents with male voice options
- **📚 Letter Learning Modal**: Interactive popup showing uppercase/lowercase, example word, and "I've learned this letter" checkbox
- **✅ Learn/Unlearn System**: Manually mark letters as learned or unlearned with checkbox control
- **🧩 Letter Recognition Quiz**: Smart pairing of visually similar letters (b/d, p/q, m/n, etc.) with font selector
- **📊 Progress Tracking**: Visual progress indicators showing completed letters with checkmarks and percentage
- **🏆 Achievement System**: Earn badges for milestones (First Letter, Alphabet Master, Star Collector, Quiz Champion)

#### Numbers Learning
- **🔢 Interactive Number Grid**: Clickable number cards (0-9) with learning modal and TTS pronunciation
- **🎨 Font Selector**: Same font options as alphabet learning
- **🗣️ TTS Voice Selection**: Unified voice system matching alphabet learning
- **📚 Number Learning Modal**: Interactive popup with number display, example words, and learning checkbox
- **🧩 Number Recognition Quiz**: Practice identifying numbers vs letters (confusables: 1/l, 0/O, 8/B, etc.)
- **📊 Progress Tracking**: Visual indicators for number learning progress
- **🏆 Achievement System**: Badges for First Number and Number Master

#### Writing Practice
- **✍️ Interactive Writing Canvas**: HTML5 canvas with mouse and touch support for handwriting practice
- **🎨 Font Selector**: Lexend variants (Regular, Deca, Exa, Giga, Mega, Tera), OpenDyslexic, Comic Neue
- **📍 Tracing Practice**: Dotted word outlines for tracing over with canvas drawing
- **🔤 SOS Practice**: Step-by-step spelling with letter-by-letter TTS pronunciation
- **💾 Canvas Persistence**: Save and load drawings with localStorage
- **🧹 Clear Functionality**: Erase canvas and saved progress

#### Word Building
- **🎯 Word Building Game**: Build words by arranging letters (unlocks after completing all 26 letters)
- **📈 Difficulty Progression**: Practice with 3, 4, 5, and 6-letter words
- **⭐ Rewards**: Earn stars and track word mastery

### Profile & Gamification
- **👤 User Profile Page**: Comprehensive dashboard with sidebar and main content
- **📊 Streak Tracking**: 31-day visualization grids for Last Month and Current Month
- **🎨 Streak Colors**: Green (maintained), Red (missed), Gray (future days)
- **🏆 Achievements Display**: Badge collection with unlock status and hover tooltips
- **👥 Friends List**: Scrollable list with avatars, names, and online status
- **📈 Community Stats**: Posts Shared, Connections, Community Rank indicators
- **⭐ Rank System**: Gold border highlight for users with rank >= 5
- **📱 Profile Popup Menus**: Interactive popups in Header and LandingHeader with quick actions

### Community & Collaboration
- **🌐 Community Page**: Two-column layout with sidebar and explore section
- **👥 Community Sidebar**: Friends list with search, chat previews, and online status
- **🔍 User Discovery**: Find users by rank, skills, and interests
- **🔗 Connect Features**: Add friends and build connections
- **🏅 Rank Indicators**: Visual rank unlock indicators on user cards
- **🎯 Skill/Interest Filters**: Filter users by their skills and interests

### Learning Contests
- **🏆 Timed Contests**: 10-minute learning challenges with countdown timer
- **❓ Multi-Question Types**: 12 questions across 5 types (alphanumeric, synonym, antonym, pattern, MCQ)
- **📊 Scoring System**: Track score and earn Lex Points (10x multiplier)
- **🎖️ Leaderboard**: Top 10 entries with rank icons, persisted locally
- **✅ Immediate Feedback**: Visual confirmation (✅/❌) after each answer
- **📤 Share Results**: Copy contest performance to clipboard
- **🔄 Retry Option**: Retake contests to improve scores

### Billing & Plans
- **💳 Upgrade Icon**: Yellow ArrowUpCircle in navigation bar with hover animations
- **💰 Pricing Tiers**: Base (₹499), Plus (₹999), and Premium (₹1499) plans
- **👛 Wallet Management**: View balance, credits, and streak bonuses
- **📜 Transaction History**: Track past payments and billing records
- **📊 Billing Overview**: Centralized dashboard for all billing features

### Help & Settings
- **❓ Help Center**: FAQ cards, Contact Support, and Feedback options
- **🔔 Notification Settings**: Toggle switches for email, progress updates, weekly reports
- **💾 Settings Persistence**: Real-time state tracking with save functionality

### Global Font System
- **🎨 Font Provider**: React Context-based global font management
- **🔄 Live Switching**: Change fonts instantly without page reload
- **💾 Persistence**: Font choice saved to localStorage
- **📝 Universal Application**: Fonts apply across entire app (Lexend, OpenDyslexic, Arial, Georgia)

### Emotional Support
- **💬 Lexi-Mate Chatbot**: Emotional support chatbot with sentiment analysis
- **😊 Sentiment Detection**: Positive, negative, neutral, and distress detection
- **💙 Empathetic Responses**: Context-aware responses based on user sentiment
- **🚨 Crisis Detection**: Detection of distress signals with resource provision
- **💾 Chat History**: Local persistence of chat conversations

### Browser Extension
- **🌐 Universal Compatibility**: Transform any webpage into a dyslexia-friendly format
- **⚡ One-Click Activation**: Simple toggle to enable/disable transformations
- **🎛️ Quick Settings**: Adjust font, size, theme, and spacing without leaving the page
- **💾 Persistent Settings**: Your preferences are saved and synced across devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lexi-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Browser Extension Setup

1. **Build the extension**
   ```bash
   npm run build:extension
   ```

2. **Load in Chrome/Edge**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `extension` folder

3. **Load in Firefox**
   - Open `about:debugging`
   - Click "This Firefox"
   - Click "Load Temporary Add-on"
   - Select any file in the `extension` folder

## 📖 Usage Guide

### Web Application

1. **Input Text**
   - Paste text directly into the text area
   - Upload PDF, DOCX, or TXT files using drag-and-drop
   - Use the sample text for quick testing

2. **Customize Settings**
   - **Text Tab**: Choose fonts, adjust size, spacing, and line height
   - **Reading Tab**: Configure highlighting modes and reading speed
   - **Theme Tab**: Select color schemes or create custom themes
   - **Audio Tab**: Enable TTS and adjust voice settings

3. **Enhanced Reading**
   - Click "Process Text" to transform your content
   - Use playback controls for guided reading (unified TTS system)
   - Click on any word to jump to that position
   - Enable auto-scroll for hands-free reading

### Learning Modules

#### Interactive Alphabet Learning
1. Navigate to the "Learn" section from the main menu
2. View the interactive alphabet grid with all 26 letters (showing both uppercase and lowercase)
3. **Font Selection**: Use the dropdown to switch between Lexend, OpenDyslexic, Arial, and Georgia fonts
4. **Voice Selection**: Choose English accent (US, UK, or IN) from the voice dropdown
5. **Click any letter**: Opens a learning modal with:
   - Side-by-side display of uppercase and lowercase with labels
   - Enhanced text contrast (dark uppercase, lighter lowercase)
   - Interactive boxes with hover animations
   - Example word (e.g., "A for Apple")
   - Audio pronunciation (respects case and voice settings)
   - Checkbox to mark "I've learned this letter"
6. **Visual Feedback**: 
   - Hover effects with scale and shadow on alphabet cards
   - Green background and checkmark for completed letters
   - Smooth transitions and animations

#### Numbers Learning
1. Navigate to "Learn Numbers" page
2. Similar interaction pattern as alphabet learning
3. Practice with number-letter confusables (1/l, 0/O, etc.)
4. Track progress and earn achievements

#### Writing Practice
1. Navigate to "Learn Writing" page
2. **Font Selector**: Choose font from top-right dropdown
3. **Tracing Practice**: 
   - Click "Start Tracing Practice" under Kinesthetic tab
   - Canvas appears with dotted word outline
   - Draw over the outline using mouse or touch
   - Use "Clear" to erase, "Save Progress" to save
4. **SOS Practice**:
   - Click "Start SOS Practice" under SOS tab
   - Watch letters highlight one by one with TTS pronunciation
   - Click "End Practice" to stop

#### Letter & Number Recognition Quiz
- Click "Letter Recognition Quiz" or "Number Recognition Quiz" activity card
- Practice identifying confusable pairs
- Use font selector to customize quiz display
- Earn stars for correct answers
- Track quiz progress and achievements

#### Progress & Achievements
- View overall progress percentage and completion status
- Earn badges: First Letter, Alphabet Master, Star Collector, Quiz Champion, First Number, Number Master
- Track stats: Letters Learned, Numbers Learned, Words Mastered, Stars Earned, Badges Unlocked
- View streak visualization on profile page
- All progress is automatically saved and persists across sessions

### Profile Management

1. **Access Profile**
   - Click profile icon in top-right navbar
   - Profile popup menu appears with quick actions
   - Click username to navigate to full profile page

2. **View Streaks**
   - See Last Month and Current Month streak grids
   - Hover over boxes to see date and status
   - Green = maintained, Red = missed, Gray = future

3. **Achievements**
   - View all unlocked badges
   - Hover for tooltips with badge descriptions
   - Click "View All Badges" for expanded view

4. **Friends & Community**
   - View friends list in sidebar
   - See online status and recent messages
   - Navigate to Community page for user discovery

### Learning Contests

1. **Join a Contest**
   - Navigate to /contest or click the trophy icon in profile menu
   - View contest landing page with leaderboard
   - Click "Join Contest" to start

2. **During Contest**
   - Answer questions with real-time timer countdown
   - See immediate feedback (✅/❌) after each answer
   - Use "Skip" to move to next question
   - Click "Finish Early" to end before timer expires

3. **View Results**
   - See score, correct answers, and Lex Points earned
   - View updated leaderboard position
   - Share results or retry contest

### Billing & Plans

1. **Access Plans**
   - Click yellow upgrade icon in navigation bar
   - Navigate to /plans to view pricing tiers
   - Compare Base, Plus, and Premium plans

2. **Manage Billing**
   - Visit /billing for overview
   - Check /billing/wallet for balance and credits
   - View /billing/history for transactions

### Global Font Management

1. **Change Font**
   - Click the floating font selector button (bottom-right)
   - Choose from Lexend, OpenDyslexic, Arial, or Georgia
   - Font applies instantly across entire app

2. **Font Persistence**
   - Selected font saves to localStorage
   - Preference persists across page reloads
   - Works in both light and dark modes

### Community & Collaboration

1. **Navigate to Community**
   - Click "Community" in navigation or access from profile
   - View friends in sidebar with search functionality
   - Explore users in main section

2. **Discover Users**
   - Filter by skills and interests
   - View user cards with rank and profile info
   - Click "Connect" to add friends

### Browser Extension

1. **Activate on Any Page**
   - Click the extension icon in your browser toolbar
   - Toggle "Enable on this page"
   - Adjust settings in the popup

2. **Quick Transformations**
   - Change fonts instantly
   - Adjust text size with the slider
   - Switch between light, dark, and sepia themes
   - Enable link highlighting and increased spacing

3. **Reset and Customize**
   - Use "Reset Page" to restore original formatting
   - Click "Open Web App" for advanced features
   - Settings sync automatically across all tabs

## 🛠️ Development

### Project Structure
```
lexi-app/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── page.tsx         # Landing page
│   │   ├── lexi-tool/       # Enhanced reading page
│   │   ├── learn/           # Alphabet learning
│   │   ├── learn/numbers/   # Numbers learning
│   │   ├── learn-writing/   # Writing practice
│   │   ├── profile/         # User profile page
│   │   ├── community/       # Community page
│   │   ├── contest/         # Learning contests
│   │   ├── plans/           # Pricing and plans
│   │   ├── billing/         # Billing pages
│   │   ├── help/            # Help center
│   │   ├── settings/        # Settings pages
│   │   ├── providers/       # React Context providers
│   │   └── lexi-mate/       # Chatbot interface
│   ├── components/          # React components
│   │   ├── controls/        # Settings and control panels
│   │   ├── layout/          # Header, ProfileMenu
│   │   ├── landing/         # LandingHeader, LandingFooter, LandingProfileMenu
│   │   ├── learning/        # Learning module components
│   │   ├── contest/         # ContestCard, Leaderboard
│   │   ├── community/       # CommunitySidebar, CommunityExplore
│   │   ├── lexi-mate/       # LexiMateButton, ChatBubble
│   │   └── text/            # TextDisplay, TextInput
│   ├── hooks/               # Custom React hooks (useTTS, useFont)
│   ├── lib/                 # Utility functions
│   ├── store/               # Zustand state management (learningStore, contestStore, settingsStore, textStore)
│   └── types/               # TypeScript type definitions
├── extension/               # Browser extension files
│   ├── manifest.json        # Extension manifest
│   ├── popup.html/js/css    # Extension popup
│   ├── content.js/css       # Content script
│   └── background.js        # Service worker
└── public/                  # Static assets (logo, fonts)
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
- `npm run build:extension` - Build browser extension

### Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS with custom dyslexia-friendly utilities
- **State Management**: Zustand with persistence
- **UI Components**: Radix UI primitives (Shadcn)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **File Processing**: PDF-parse, Mammoth.js
- **Browser Extension**: Manifest V3, Chrome Extension APIs
- **TTS**: Web Speech API (unified useTTS hook)

## 🎯 Accessibility Features

### Dyslexia-Specific Optimizations
- **Font Selection**: OpenDyslexic and Lexend fonts specifically designed for dyslexia
- **Letter Spacing**: Increased spacing (0.12em) to reduce character crowding
- **Line Height**: Enhanced line spacing (1.8) for better readability
- **Word Spacing**: Optimized word gaps (0.15em) to improve word recognition

### Visual Enhancements
- **Color Themes**: High contrast options and customizable color schemes
- **Focus Highlighting**: Clear visual indicators for current reading position
- **Reduced Clutter**: Clean, distraction-free interface design
- **Smooth Animations**: Gentle transitions that don't overwhelm users

### Cognitive Support
- **Reading Guidance**: Word-by-word and line-by-line highlighting
- **Audio Support**: Unified text-to-speech with adjustable speed and pitch
- **Progress Tracking**: Visual progress indicators, streaks, and reading statistics
- **Customizable Speed**: Adjustable reading pace (50-400 WPM)
- **Multi-sensory Learning**: Visual, auditory, and kinesthetic approaches

### Keyboard & Screen Reader Support
- **Keyboard Navigation**: Full keyboard accessibility with Tab, Enter, Space, ESC
- **Screen Reader**: ARIA labels and roles throughout
- **Focus Management**: Clear focus indicators and logical tab order

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for custom configuration:
```env
NEXT_PUBLIC_APP_NAME="Lexi - Smart Reading Companion"
NEXT_PUBLIC_DEFAULT_THEME="light"
NEXT_PUBLIC_DEFAULT_FONT="lexend"
```

### Font Installation
The app uses web fonts by default, but for better performance, you can install fonts locally:

1. Download OpenDyslexic from [opendyslexic.org](https://opendyslexic.org/)
2. Place font files in `public/fonts/`
3. Update font paths in `globals.css`

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use semantic commit messages
- Ensure accessibility compliance (WCAG 2.1 AA)
- Test with screen readers and keyboard navigation
- Maintain responsive design principles
- Test TTS functionality across browsers

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenDyslexic Font**: Created by Abelardo Gonzalez
- **Lexend Font**: Developed by Bonnie Shaver-Troup and Google Fonts
- **Dyslexia Research**: Based on guidelines from the British Dyslexia Association
- **Accessibility Standards**: Following WCAG 2.1 guidelines

## 📞 Support

- **Issues**: Report bugs and request features on GitHub Issues
- **Documentation**: See PRD and memory.json for detailed feature specifications
- **Community**: Join discussions and share feedback

---

**Made with ❤️ for inclusive digital reading and learning**

**Version**: 5.1.0
**Last Updated**: November 2025
