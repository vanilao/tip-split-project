TipSplit - Product Requirements Document (PRD)
📋 Project Overview
Project Name: TipSplit
Version: 1.0.0
Last Updated: September 30, 2025
Document Owner: Product Team
Executive Summary
TipSplit is a mobile-first bill splitting application designed to simplify the process of calculating tips and dividing restaurant bills among friends. The app provides an intuitive, culturally-aware experience for users who frequently dine out in groups.

🎯 Product Vision & Goals
Vision Statement
To become the go-to mobile solution for hassle-free bill splitting and tip calculation, making group dining experiences more enjoyable by eliminating payment confusion.
Primary Goals

User Experience: Deliver a beautiful, intuitive interface that requires minimal learning curve
Accuracy: Provide precise calculations for bill splitting with configurable tip percentages
Cultural Awareness: Educate users about tipping etiquette across different cultures
Accessibility: Ensure the app works seamlessly on both iOS and Android devices via Expo Go

Success Metrics

User Engagement: 70%+ user retention after first use
Calculation Accuracy: 100% accurate calculations with proper rounding
Performance: App load time < 2 seconds
User Satisfaction: 4.5+ star rating (if published to stores)


👥 Target Audience
Primary Users

Young Professionals (25-35 years): Frequent restaurant-goers who split bills regularly
Students (18-25 years): Budget-conscious users who need accurate bill splitting
International Travelers: People dining in different countries who need tipping guidance

User Personas
Persona 1: Sarah - The Social Coordinator

Age: 28
Occupation: Marketing Manager
Pain Point: Always ends up calculating bills for friends, needs a quick tool
Goal: Split bills fairly and quickly without awkward conversations

Persona 2: Mike - The International Student

Age: 22
Occupation: University Student
Pain Point: Confused about tipping customs in different countries
Goal: Understand appropriate tipping percentages and split bills with classmates


✨ Core Features & Requirements
1. Home Screen (Landing Page)
Functional Requirements

Display app branding and logo prominently
Provide clear navigation buttons to main features
Show quick tips or fun facts about tipping (optional carousel)

UI Requirements

Layout: Centered, vertically-aligned content
Branding: Large "TipSplit" title with emoji icon (💸)
CTAs: Two primary action buttons

"เริ่มคำนวณ" (Start Calculating) - Primary button
"ข้อมูลเกี่ยวกับทิป" (Tipping Info) - Secondary button


Color Scheme: Clean white background with blue accent colors
Typography: Clear, readable fonts with proper hierarchy

Technical Requirements
javascript- Component: HomeScreen.tsx
- Navigation: React Navigation entry point
- State Management: None required (stateless screen)

2. Calculator Screen (Main Feature)
Functional Requirements
Input Fields:

Bill Amount (ยอดบิล)

Input Type: Numeric decimal
Validation: Must be > 0
Placeholder: "0.00"
Unit: Thai Baht (฿)


Number of People (จำนวนคน)

Input Type: Numeric integer
Validation: Must be >= 1
Placeholder: "1"


Tip Percentage (เปอร์เซ็นต์ทิป)

Input Type: Numeric decimal
Validation: 0-100%
Quick Select Buttons: 10%, 15%, 18%, 20%
Custom input option



Calculation Logic:
javascripttipAmount = billAmount × (tipPercentage ÷ 100)
totalAmount = billAmount + tipAmount
perPersonAmount = totalAmount ÷ numberOfPeople
Output Display:

Tip Amount: Show calculated tip in ฿
Total Amount: Show bill + tip in ฿
Per Person: Show individual share in ฿ (rounded to 2 decimals)

UI Requirements

Layout: Vertical form with clear input sections
Input Fields: Large, touch-friendly text inputs (minimum 44x44pt tap targets)
Real-time Calculation: Auto-calculate on input change (no need to press "Calculate")
Results Section: Visually distinct card/box showing breakdown
Responsive: Handle keyboard appearance gracefully
Icons: Use emoji or icons for visual clarity (💰, 🧾, 👥)

Enhanced Features (Nice-to-Have)

Split Methods:

Equal split (default)
Custom amounts per person
Percentage-based split


Currency Selector: Support multiple currencies (฿, $, €, ¥)
Rounding Options: Round up/down to nearest 5 or 10
Save History: Store recent calculations locally

Technical Requirements
javascript- Component: CalculatorScreen.tsx
- State Management: useState for form inputs
- Validation: Input sanitization and error handling
- Performance: Debounced calculations for smooth UX

3. Info Screen (Educational Content)
Functional Requirements

Display comprehensive tipping etiquette guide
Organize content by country/region
Provide scrollable content for easy browsing

Content Requirements
Tipping Guide by Region:
🇹🇭 Thailand

Standard: 10% considered generous
Notes: Service charge often included
Context: Not mandatory but appreciated

🇺🇸 United States

Standard: 15-20%
Notes: 18% is the most common baseline
Context: Servers rely heavily on tips for income

🇯🇵 Japan

Standard: No tipping expected
Notes: Can be considered rude/confusing
Context: Excellent service is standard expectation

🇬🇧 United Kingdom

Standard: 10-12.5%
Notes: Often included as service charge
Context: Check bill before adding tip

🇪🇺 Europe (General)

Standard: 5-10%
Notes: Varies significantly by country
Context: Service charge commonly included

🇦🇺 Australia

Standard: 10% for exceptional service
Notes: Not expected for regular service
Context: Workers receive minimum wage

UI Requirements

Layout: Scrollable list/cards
Typography: Clear headers and readable body text
Icons: Country flags for quick visual reference
Spacing: Adequate padding between sections
Accessibility: High contrast text, readable font sizes

Enhanced Features (Nice-to-Have)

Search functionality for specific countries
Expandable sections with more details
User-contributed tips and experiences
Links to cultural dining etiquette articles


🎨 Design System
Color Palette
javascriptPrimary: Blue (#3B82F6)
Secondary: Slate (#64748B)
Success: Green (#10B981)
Error: Red (#EF4444)
Warning: Amber (#F59E0B)
Background: White (#FFFFFF)
Surface: Gray-50 (#F9FAFB)
Text Primary: Gray-900 (#111827)
Text Secondary: Gray-600 (#4B5563)
Typography
javascriptHeading 1: 32px, Bold
Heading 2: 24px, SemiBold
Heading 3: 20px, Medium
Body: 16px, Regular
Caption: 14px, Regular
Small: 12px, Regular
Spacing Scale
javascriptxs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
Components

Buttons: Rounded corners (8px), minimum height 44px
Input Fields: Border radius 8px, padding 12px
Cards: Elevation/shadow, rounded corners 12px
Icons: 24x24px standard size


🛠 Technical Architecture
Tech Stack
TechnologyPurposeVersionReact NativeMobile app frameworkLatestExpoDevelopment & deploymentSDK 51+React NavigationScreen navigationv6+NativeWindStyling (Tailwind CSS)v4+JavaScript/TypeScriptProgramming languageES2020+
Project Structure
TipSplitApp/
├── App.tsx                      # App entry point
├── app.json                     # Expo configuration
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── babel.config.js              # Babel configuration
│
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx     # Navigation setup
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── CalculatorScreen.tsx
│   │   └── InfoScreen.tsx
│   │
│   ├── components/
│   │   ├── Button.tsx           # Reusable button
│   │   ├── Input.tsx            # Reusable input
│   │   ├── ResultCard.tsx       # Results display
│   │   └── TipButton.tsx        # Quick tip selector
│   │
│   ├── utils/
│   │   ├── calculations.ts      # Calculation logic
│   │   └── formatters.ts        # Number/currency formatting
│   │
│   ├── constants/
│   │   ├── colors.ts            # Color definitions
│   │   ├── countries.ts         # Tipping guide data
│   │   └── typography.ts        # Font styles
│   │
│   └── types/
│       └── index.ts             # TypeScript interfaces
│
└── assets/
    ├── images/
    └── fonts/
State Management
Phase 1 (MVP): React useState and props
Phase 2 (Future): Zustand for global state (history, preferences)
Data Storage
Phase 1: In-memory only
Phase 2: AsyncStorage for:

Calculation history
User preferences (default tip %, currency)
Favorite split configurations


🔒 Non-Functional Requirements
Performance

Load Time: < 2 seconds on 4G connection
Calculation Speed: Instant (<100ms)
Memory Usage: < 100MB RAM
Battery Impact: Minimal (no background processes)

Security

No sensitive data collection (no login required)
No third-party analytics in MVP
Local data only (no network requests)

Accessibility

Font Scaling: Support system font size settings
Touch Targets: Minimum 44x44pt (iOS) / 48x48dp (Android)
Color Contrast: WCAG AA compliance (4.5:1 for text)
Screen Reader: Semantic labels for all interactive elements

Compatibility

iOS: 13.0+
Android: API Level 21+ (Android 5.0+)
Expo Go: Latest stable version
Orientation: Portrait (primary), landscape (optional)


📦 Dependencies
Core Dependencies
json{
  "@react-navigation/native": "^6.1.0",
  "@react-navigation/native-stack": "^6.9.0",
  "expo": "~51.0.0",
  "nativewind": "^4.0.0",
  "react": "18.2.0",
  "react-native": "0.74.0",
  "react-native-safe-area-context": "4.10.0",
  "react-native-screens": "~3.31.0",
  "react-native-gesture-handler": "~2.16.0",
  "react-native-reanimated": "~3.10.0"
}
Optional Dependencies (Future Phases)
json{
  "@react-native-async-storage/async-storage": "1.23.0",
  "zustand": "^4.5.0",
  "lottie-react-native": "^6.7.0",
  "i18next": "^23.0.0",
  "react-i18next": "^14.0.0"
}

🚀 Development Phases
Phase 1: MVP (Week 1-2)
Goal: Basic working app with core features
Deliverables:

✅ Project setup with Expo + React Navigation
✅ Three main screens (Home, Calculator, Info)
✅ Basic bill splitting calculation
✅ Simple, clean UI with NativeWind
✅ Runnable on Expo Go (iOS & Android)

Acceptance Criteria:

All screens navigable
Calculator produces accurate results
App runs without crashes
UI is readable and functional on mobile devices


Phase 2: Enhancement (Week 3-4)
Goal: Improve UX and add convenience features
Features:

🎯 Quick tip percentage buttons (10%, 15%, 18%, 20%)
💾 Save calculation history (AsyncStorage)
🎨 Enhanced UI with animations
🌍 Multiple currency support
⚙️ Settings screen for preferences
📱 Better keyboard handling

Acceptance Criteria:

Quick tip buttons work correctly
History persists between app sessions
Smooth animations enhance UX
Users can switch between currencies


Phase 3: Advanced Features (Week 5-6)
Goal: Differentiate from competitors
Features:

🧮 Unequal split options (custom amounts per person)
📊 Split by items (itemized bill splitting)
🤝 Group profiles (save frequent dining groups)
📸 Bill scanning with OCR (camera integration)
🔔 Payment reminders
📱 Share results (export to WhatsApp, etc.)

Acceptance Criteria:

Users can split bills unevenly
Camera/gallery integration works
Results shareable to messaging apps


Phase 4: Polish & Launch Prep (Week 7-8)
Goal: Production-ready app
Tasks:

🐛 Bug fixes and edge case handling
♿ Accessibility improvements
🌐 Localization (Thai + English)
📱 App icon and splash screen
📄 App store screenshots and descriptions
🧪 User testing and feedback incorporation

Acceptance Criteria:

Zero critical bugs
Accessibility audit passed
Both language versions complete
App store assets ready


🧪 Testing Strategy
Manual Testing Checklist
Calculator Logic:

 Correct tip calculation with various percentages
 Proper handling of decimal inputs
 Correct per-person calculation
 Edge case: Zero people (show error)
 Edge case: Zero bill (show appropriate message)
 Edge case: Very large numbers
 Rounding consistency (always 2 decimal places)

Navigation:

 All navigation buttons work
 Back button behavior correct
 Deep linking (if implemented)

UI/UX:

 Text inputs accept numeric input only
 Keyboard doesn't hide results
 Scrolling works on Info screen
 Proper layout on different screen sizes
 Dark mode compatibility (if supported)

Performance:

 No lag when typing
 Smooth screen transitions
 No memory leaks during extended use


📊 Analytics & Metrics (Future)
Key Metrics to Track

Engagement:

Daily Active Users (DAU)
Session duration
Calculations per session


Feature Usage:

Most used tip percentages
Average number of people per split
Info screen views


Technical:

Crash rate
Average load time
API errors (if backend added)



Tools (Recommendations)

Google Analytics for Firebase
Sentry for error tracking
Expo Analytics (built-in)


🚧 Known Limitations & Constraints
Current Limitations

No Backend: All data stored locally, no sync between devices
Single Currency: Baht only in MVP (multi-currency in Phase 2)
Equal Split Only: No custom split amounts in MVP
No Offline Persistence: Data lost on app close (Phase 2 will add AsyncStorage)
Portrait Only: No landscape optimization

Technical Constraints

Expo Limitations: Cannot use native modules outside Expo ecosystem
File Size: Keep app size < 50MB for quick downloads
Platform Differences: Some UI elements may look different on iOS vs Android


🎓 Educational Use Case
Academic Requirements
This project is suitable for:

Mobile development course assignments
UI/UX design projects
Software engineering capstone projects

Submission Guidelines
What to Include:

Demo Video: 2-3 minute walkthrough showing all features
QR Code: For Expo Go testing
GitHub Repository: Clean, documented code
README.md: Setup instructions and feature list
Screenshots: Key screens for documentation

Evaluation Criteria:

✅ Functionality (40%): All features work correctly
✅ UI/UX (30%): Clean, intuitive interface
✅ Code Quality (20%): Clean, maintainable code
✅ Documentation (10%): Clear README and comments


📚 Resources & References
Documentation

Expo Documentation
React Navigation Docs
NativeWind Documentation
React Native Documentation

Design Inspiration

Dribbble: Search "bill splitting app"
Behance: Mobile calculator UI
Apps: Splitwise, Settle Up, Tab (competitors)

Learning Resources

Expo YouTube Channel
React Native School
William Candillon's YouTube (animations)


🔄 Maintenance & Updates
Update Schedule

Patch Updates: Bug fixes as needed
Minor Updates: New features every 2-3 months
Major Updates: Significant changes yearly

Feedback Channels

In-app feedback form (future)
GitHub Issues
Email: support@tipsplit.app (if published)


📝 Changelog
Version 1.0.0 (Current - MVP)

Initial release with core features
Three main screens
Basic bill splitting calculator
Tipping etiquette guide


🤝 Contributing
Code Standards

Formatting: Prettier with 2-space indentation
Linting: ESLint with React/React Native rules
Naming: camelCase for variables, PascalCase for components
Comments: JSDoc for functions, inline for complex logic

Pull Request Process

Fork the repository
Create feature branch (feature/your-feature-name)
Commit with clear messages
Write/update tests if applicable
Submit PR with description


📄 License
MIT License (or specify your license)

👨‍💻 Contact & Support
Project Maintainer: [Your Name]
Email: [your.email@example.com]
GitHub: [github.com/yourusername/TipSplitApp]

Document Version: 1.0
Last Reviewed: September 30, 2025
Next Review: October 30, 2025