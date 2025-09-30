# TipSplit 💸

A mobile-first bill splitting application built with React Native and Expo. TipSplit simplifies calculating tips and dividing restaurant bills among friends with cultural awareness.

## Features

### ✅ Phase 1 (MVP) - Completed
- **Home Screen**: Clean landing page with app branding
- **Calculator Screen**: Bill splitting with tip calculation
- **Info Screen**: Tipping etiquette guide by country
- **Real-time Calculation**: Auto-calculate as you type
- **Input Validation**: Proper error handling and validation
- **Quick Tip Buttons**: 10%, 15%, 18%, 20% quick select
- **Thai Language Support**: UI in Thai with proper typography
- **Responsive Design**: Works on both iOS and Android

### 🚧 Phase 2 (Planned)
- Calculation history with AsyncStorage
- Multiple currency support (฿, $, €, ¥)
- Enhanced UI animations
- Settings screen for preferences

### 🚧 Phase 3 (Planned)
- Unequal split options
- Bill scanning with camera
- Sharing results to messaging apps
- Group profiles

## Tech Stack

- **React Native** with Expo SDK 51+
- **TypeScript** for type safety
- **React Navigation** v6+ for navigation
- **NativeWind** (Tailwind CSS) for styling
- **Expo Go** for development and testing

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your mobile device

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tipsplit
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Scan the QR code with Expo Go app on your mobile device

### Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (requires macOS)
npm run ios

# Run on web
npm run web
```

## Project Structure

```
src/
├── navigation/
│   └── AppNavigator.tsx     # Navigation setup
├── screens/
│   ├── HomeScreen.tsx       # Landing page
│   ├── CalculatorScreen.tsx # Main calculator
│   └── InfoScreen.tsx       # Tipping guide
├── components/
│   ├── Button.tsx           # Reusable button
│   ├── Input.tsx            # Reusable input
│   ├── ResultCard.tsx       # Results display
│   └── TipButton.tsx        # Quick tip selector
├── utils/
│   ├── calculations.ts      # Calculation logic
│   └── formatters.ts        # Number/currency formatting
├── constants/
│   ├── colors.ts            # Color definitions
│   ├── countries.ts         # Tipping guide data
│   └── typography.ts        # Font styles
└── types/
    └── index.ts             # TypeScript interfaces
```

## Design System

### Colors
- Primary: #3B82F6 (Blue)
- Secondary: #64748B (Slate)
- Success: #10B981 (Green)
- Error: #EF4444 (Red)
- Background: #FFFFFF (White)

### Typography
- Heading 1: 32px, Bold
- Heading 2: 24px, SemiBold
- Body: 16px, Regular
- Caption: 14px, Regular

## Calculation Logic

```javascript
tipAmount = billAmount × (tipPercentage ÷ 100)
totalAmount = billAmount + tipAmount
perPersonAmount = totalAmount ÷ numberOfPeople
```

## Tipping Guide

The app includes cultural tipping information for:
- 🇹🇭 Thailand (10% considered generous)
- 🇺🇸 United States (15-20%)
- 🇯🇵 Japan (No tipping expected)
- 🇬🇧 United Kingdom (10-12.5%)
- 🇪🇺 Europe (5-10%)
- 🇦🇺 Australia (10% for exceptional service)

## Testing

The app has been tested on:
- ✅ iOS (via Expo Go)
- ✅ Android (via Expo Go)
- ✅ Input validation
- ✅ Calculation accuracy
- ✅ Navigation flow

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please open an issue on GitHub.

---

**TipSplit** - Making group dining experiences more enjoyable! 🍽️
