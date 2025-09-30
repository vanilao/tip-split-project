# 🖥️ Fallout Terminal Design System
## TipSplit - Wasteland Edition

> *"War... War never changes. But bill splitting? That's evolved."*

---

## 🎯 Design Philosophy

Transform TipSplit into an immersive Fallout-style terminal application that feels like you're using a Pip-Boy or Vault-Tec terminal from the post-apocalyptic wasteland. Every interaction should feel retro-futuristic with that iconic monochromatic green CRT aesthetic.

---

## 🎨 Visual Identity

### Color Palette

```javascript
// Primary Colors (Fallout Terminal Green)
const colors = {
  // CRT Green Monochrome
  terminal: {
    bg: '#0a0e0a',           // Deep black-green (screen background)
    bgDark: '#000000',        // Pure black (outer bezel)
    primary: '#00ff41',       // Bright terminal green (main text)
    secondary: '#33ff66',     // Lighter green (highlights)
    dim: '#00cc33',           // Dimmed green (secondary text)
    dark: '#006622',          // Dark green (borders/shadows)
    veryDark: '#003311',      // Very dark green (subtle elements)
  },
  
  // Accent Colors (Used Sparingly)
  accent: {
    warning: '#ffaa00',       // Amber warning
    error: '#ff0000',         // Red error/critical
    success: '#00ff41',       // Same as primary
    highlight: '#ffff00',     // Yellow highlight (rare)
  },
  
  // CRT Effects
  effects: {
    scanline: 'rgba(0, 255, 65, 0.05)',  // Scanline overlay
    glow: 'rgba(0, 255, 65, 0.5)',       // Text glow
    flicker: 'rgba(0, 255, 65, 0.1)',    // Flicker effect
  }
}
```

### Typography

```javascript
// Font Stack
const fonts = {
  // Primary: Monospace terminal fonts
  primary: [
    'Share Tech Mono',        // Best Fallout-like font
    'VT323',                  // Alternative retro font
    'Courier New',            // Fallback
    'Courier',
    'monospace'
  ],
  
  // Font Sizes (Larger for readability)
  sizes: {
    display: 40,    // Large headers, logo
    h1: 32,         // Section headers
    h2: 24,         // Subsection headers
    h3: 20,         // Small headers
    body: 16,       // Regular text
    small: 14,      // Captions, labels
    tiny: 12,       // Metadata
  },
  
  // Line Height (generous for CRT aesthetic)
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    loose: 1.8,
  }
}
```

**Font CDN Links (Add to index.html or App.tsx):**
```html
<!-- Primary Choice -->
<link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap" rel="stylesheet">

<!-- Alternative -->
<link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet">
```

---

## 🖼️ UI Components Design

### 1. Screen Layout

```
┌──────────────────────────────────────┐
│ ████ ROBCO INDUSTRIES TERMLINK ████ │ ← Header bar (always visible)
│ ████ TIPSPLIT v1.0 BETA ████████████ │
├──────────────────────────────────────┤
│                                      │
│  > WELCOME TO VAULT-TEC ACCOUNTING   │ ← Content area
│    TERMINAL [v1.0.0]                 │   (scrollable)
│                                      │
│  [1] CALCULATE BILL SPLIT            │
│  [2] TIPPING PROTOCOL DATABASE       │
│  [3] SYSTEM INFORMATION              │
│                                      │
│  > █                                 │ ← Cursor blink
│                                      │
├──────────────────────────────────────┤
│ STATUS: OPERATIONAL | CAPS: 0 |     │ ← Footer bar (status)
│ RAD: 0 | TIME: 14:23:10             │
└──────────────────────────────────────┘

// Layout Structure
<SafeAreaView style={terminalContainer}>
  <TerminalHeader />
  <TerminalContent />
  <TerminalFooter />
  <ScanlineOverlay />
  <CRTEffect />
</SafeAreaView>
```

### 2. Terminal Header

```
████████████████████████████████████████
████ ROBCO INDUSTRIES (TM) TERMLINK ████
████ TIPSPLIT ACCOUNTING SYSTEM ████████
████ MODEL: PIPBOY-3000 COMPATIBLE █████
████████████████████████████████████████

Design Specs:
- Height: 100-120px
- Full width with "scan line" texture
- Animated typing effect on first load
- Subtle flicker animation
```

**React Native Code Example:**
```jsx
<View style={styles.header}>
  <Text style={styles.headerText}>
    ████ ROBCO INDUSTRIES TERMLINK ████{'\n'}
    ████ TIPSPLIT v1.0 BETA ████████████
  </Text>
  <View style={styles.headerBorder} />
</View>
```

### 3. Navigation Menu (Home Screen)

```
> SELECT OPERATION:
  
  [1] ► BILL CALCULATION MODULE
      Calculate and split restaurant bills
      
  [2] ► TIPPING PROTOCOL DATABASE
      Access cultural tipping information
      
  [3] ► SYSTEM INFORMATION
      View terminal specifications
      
  [4] ► EXIT TERMINAL
      Return to Pip-Boy menu

> ENTER SELECTION [1-4]: █

Design Elements:
- Use ASCII art brackets [  ]
- ► arrow for active selection
- Dim text for descriptions
- Blinking cursor █
- Keyboard shortcut numbers
```

### 4. Input Fields (Calculator Screen)

```
┌─────────────────────────────────────┐
│ BILL CALCULATION MODULE v1.2        │
├─────────────────────────────────────┤
│                                     │
│ > ENTER TOTAL BILL AMOUNT (CAPS):  │
│   [      300.00      ] CAPS        │
│                                     │
│ > ENTER NUMBER OF PERSONNEL:       │
│   [        4         ] PERSONS     │
│                                     │
│ > SELECT TIP PERCENTAGE:           │
│   [•] 10%  [ ] 15%  [ ] 18%  [ ] 20% │
│   CUSTOM: [___] %                  │
│                                     │
│ [EXECUTE CALCULATION]              │
│                                     │
└─────────────────────────────────────┘

Input Field Specs:
- Bordered with ASCII characters
- Monospace font
- Green text on black
- Glow effect on focus
- Typing sound effect (optional)
```

**Style Properties:**
```javascript
inputField: {
  backgroundColor: '#001a0d',
  borderColor: '#00ff41',
  borderWidth: 2,
  color: '#00ff41',
  fontFamily: 'Share Tech Mono',
  fontSize: 18,
  padding: 12,
  textAlign: 'center',
  textShadowColor: 'rgba(0, 255, 65, 0.8)',
  textShadowRadius: 8,
}
```

### 5. Results Display (Output Terminal)

```
╔═══════════════════════════════════════╗
║ CALCULATION COMPLETE - STATUS: OK     ║
╠═══════════════════════════════════════╣
║                                       ║
║ > ORIGINAL BILL:        300.00 CAPS   ║
║ > TIP AMOUNT (15%):      45.00 CAPS   ║
║ > ───────────────────────────────     ║
║ > TOTAL AMOUNT:         345.00 CAPS   ║
║ >                                     ║
║ > SPLIT BETWEEN 4 PERSONNEL           ║
║ > AMOUNT PER PERSON:     86.25 CAPS   ║
║                                       ║
║ [ SAVE TO HISTORY ]  [ NEW CALC ]    ║
║                                       ║
╚═══════════════════════════════════════╝

Result Card Specs:
- Double-line ASCII border
- Larger numbers for visibility
- Separator line between sections
- Action buttons at bottom
- Subtle pulsing glow animation
```

### 6. Button Styles

```
// Primary Action Button
┌─────────────────────────┐
│ ► EXECUTE CALCULATION   │
└─────────────────────────┘

// Secondary Button
┌─────────────────────────┐
│   NEW CALCULATION       │
└─────────────────────────┘

// Danger/Exit Button
┌─────────────────────────┐
│ ! EXIT TERMINAL         │
└─────────────────────────┘

Button Specs:
- ASCII box drawing characters
- Full width or fixed width (auto-adjust)
- Hover: Inverted colors (black text on green)
- Press: Slight flicker effect
- Tap sound feedback
```

**Button Styles:**
```javascript
button: {
  borderWidth: 2,
  borderColor: '#00ff41',
  backgroundColor: 'transparent',
  padding: 16,
  marginVertical: 8,
}

buttonPressed: {
  backgroundColor: '#00ff41',
  borderColor: '#00ff41',
}

buttonText: {
  color: '#00ff41',
  fontFamily: 'Share Tech Mono',
  fontSize: 16,
  textAlign: 'center',
  letterSpacing: 2,
}

buttonTextPressed: {
  color: '#0a0e0a',
}
```

### 7. Info Screen (Database Terminal)

```
████████████████████████████████████████
TIPPING PROTOCOL DATABASE v2.1
████████████████████████████████████████

> ACCESSING VAULT-TEC CULTURAL DATABASE...
> STATUS: CONNECTED
> LOADING ENTRIES...

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[REGION: THAILAND - CODE: TH]
  
  • STANDARD TIP: 10%
  • SERVICE CHARGE: Often included
  • CULTURAL NOTE: Tipping not mandatory
    but appreciated for good service
  • RECOMMENDATION: Check bill first
    
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[REGION: UNITED STATES - CODE: US]
  
  • STANDARD TIP: 15-20%
  • SERVICE CHARGE: Rarely included
  • CULTURAL NOTE: Servers depend on tips
    for primary income
  • RECOMMENDATION: 18% baseline standard
    
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[REGION: JAPAN - CODE: JP]
  
  • STANDARD TIP: 0% (NO TIPPING)
  • SERVICE CHARGE: N/A
  • CULTURAL NOTE: Tipping can be seen
    as insulting or confusing
  • RECOMMENDATION: Do not tip
    
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> SCROLL FOR MORE ENTRIES...
> [SPACE] TO CONTINUE | [ESC] TO EXIT

Info Screen Specs:
- Scrollable content
- Clear section separators
- Bullet points with •
- Proper spacing for readability
- Loading animation on entry
```

---

## 🎭 Visual Effects

### 1. CRT Scanline Effect

```javascript
// Scanline Overlay Component
const ScanlineOverlay = () => (
  <View style={styles.scanlineContainer}>
    {/* Repeating horizontal lines */}
    <View style={styles.scanlines} />
  </View>
);

const styles = {
  scanlineContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    opacity: 0.1,
  },
  scanlines: {
    width: '100%',
    height: '100%',
    backgroundImage: 'repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 255, 65, 0.05) 2px,
      rgba(0, 255, 65, 0.05) 4px
    )',
  }
}
```

### 2. Text Glow Effect

```javascript
textGlow: {
  textShadowColor: 'rgba(0, 255, 65, 0.8)',
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 10,
}

// Stronger glow for headers
headerGlow: {
  textShadowColor: 'rgba(0, 255, 65, 1)',
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 20,
}
```

### 3. Flicker Animation

```javascript
import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

const FlickerEffect = () => {
  const flickerAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const flicker = () => {
      Animated.sequence([
        Animated.timing(flickerAnim, {
          toValue: 0.95,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(flickerAnim, {
          toValue: 1,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
      
      // Random flicker every 3-8 seconds
      setTimeout(flicker, Math.random() * 5000 + 3000);
    };
    
    flicker();
  }, []);
  
  return flickerAnim;
};
```

### 4. Typing Animation (Boot Screen)

```javascript
const BootSequence = ({ onComplete }) => {
  const [text, setText] = useState('');
  const fullText = `
> ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM
> COPYRIGHT 2075-2077 ROBCO INDUSTRIES
> -Server 1-
  
> INITIATING BOOT SEQUENCE...
> LOADING TIPSPLIT.EXE
> CHECKING MEMORY... OK
> CHECKING STORAGE... OK
> ESTABLISHING CONNECTION... OK
  
> SYSTEM READY
> WELCOME TO TIPSPLIT TERMINAL
`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 30); // 30ms per character
    
    return () => clearInterval(interval);
  }, []);
  
  return <Text style={styles.bootText}>{text}█</Text>;
};
```

### 5. Cursor Blink

```javascript
const BlinkingCursor = () => {
  const [visible, setVisible] = useState(true);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(v => !v);
    }, 500);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <Text style={[styles.cursor, { opacity: visible ? 1 : 0 }]}>
      █
    </Text>
  );
};
```

---

## 🎵 Audio Design (Optional)

### Sound Effects

```javascript
const sounds = {
  boot: 'terminal_boot.mp3',        // Startup sound
  typing: 'keyboard_click.mp3',     // Key press
  buttonPress: 'button_beep.mp3',   // Button tap
  error: 'error_beep.mp3',          // Error/invalid input
  success: 'success_chime.mp3',     // Calculation complete
  navigation: 'menu_nav.mp3',       // Screen transition
}

// Implementation with Expo AV
import { Audio } from 'expo-av';

const playSound = async (soundName) => {
  const { sound } = await Audio.Sound.createAsync(
    require(`./assets/sounds/${soundName}`)
  );
  await sound.playAsync();
};
```

**Sound Design Guidelines:**
- Short, crisp beeps (50-200ms)
- Mono, 8-bit style
- Low volume (not annoying)
- Toggle option in settings

---

## 🎬 Animations & Transitions

### Screen Transitions

```javascript
// Fade in from black (like terminal boot)
const FadeTransition = {
  gestureDirection: 'vertical',
  transitionSpec: {
    open: { animation: 'timing', config: { duration: 300 } },
    close: { animation: 'timing', config: { duration: 300 } },
  },
  cardStyleInterpolator: ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  }),
};

// Apply to navigation
<Stack.Screen 
  name="Calculator"
  component={CalculatorScreen}
  options={{ ...FadeTransition }}
/>
```

### Loading States

```javascript
// Dots animation for loading
const LoadingDots = () => {
  const [dots, setDots] = useState('.');
  
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(d => d.length >= 3 ? '.' : d + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);
  
  return <Text style={styles.loading}>LOADING{dots}</Text>;
};

// Spinner alternative (ASCII art)
const Spinner = () => {
  const frames = ['|', '/', '-', '\\'];
  const [frame, setFrame] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % frames.length);
    }, 150);
    return () => clearInterval(interval);
  }, []);
  
  return <Text style={styles.spinner}>{frames[frame]}</Text>;
};
```

---

## 📐 Layout Specifications

### Grid System

```javascript
const layout = {
  // Screen padding
  padding: {
    screen: 16,
    section: 24,
    component: 12,
  },
  
  // Component spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  
  // Component dimensions
  dimensions: {
    buttonHeight: 56,
    inputHeight: 48,
    headerHeight: 100,
    footerHeight: 60,
  },
  
  // Border widths
  borders: {
    thin: 1,
    normal: 2,
    thick: 3,
  },
}
```

### ASCII Art Elements

```javascript
// Box drawing characters (use these for borders)
const ascii = {
  // Single line
  horizontal: '─',
  vertical: '│',
  topLeft: '┌',
  topRight: '┐',
  bottomLeft: '└',
  bottomRight: '┘',
  
  // Double line
  doubleHorizontal: '═',
  doubleVertical: '║',
  doubleTopLeft: '╔',
  doubleTopRight: '╗',
  doubleBottomLeft: '╚',
  doubleBottomRight: '╝',
  
  // Intersections
  cross: '┼',
  teeDown: '┬',
  teeUp: '┴',
  teeRight: '├',
  teeLeft: '┤',
  
  // Special characters
  block: '█',
  shade: '░',
  mediumShade: '▒',
  darkShade: '▓',
  bullet: '•',
  arrow: '►',
  cursor: '█',
};

// Helper function to create bordered text
const createBorder = (text, width = 40) => {
  const topBorder = ascii.topLeft + ascii.horizontal.repeat(width - 2) + ascii.topRight;
  const bottomBorder = ascii.bottomLeft + ascii.horizontal.repeat(width - 2) + ascii.bottomRight;
  const paddedText = ascii.vertical + ' ' + text.padEnd(width - 4) + ' ' + ascii.vertical;
  
  return `${topBorder}\n${paddedText}\n${bottomBorder}`;
};
```

---

## 🎨 Component Gallery

### Terminal Window Component

```jsx
// Reusable terminal window wrapper
const TerminalWindow = ({ title, children, footer }) => (
  <View style={styles.terminalWindow}>
    {/* Header */}
    <View style={styles.windowHeader}>
      <Text style={styles.windowTitle}>
        {ascii.block.repeat(4)} {title} {ascii.block.repeat(4)}
      </Text>
    </View>
    
    {/* Content */}
    <View style={styles.windowContent}>
      {children}
    </View>
    
    {/* Footer (optional) */}
    {footer && (
      <View style={styles.windowFooter}>
        {footer}
      </View>
    )}
  </View>
);
```

### Terminal Text Component

```jsx
// Pre-styled terminal text
const TerminalText = ({ 
  children, 
  type = 'normal',  // 'normal', 'dim', 'bright', 'error'
  glow = false,
}) => {
  const textStyles = [
    styles.terminalText,
    type === 'dim' && styles.dimText,
    type === 'bright' && styles.brightText,
    type === 'error' && styles.errorText,
    glow && styles.glowText,
  ];
  
  return <Text style={textStyles}>{children}</Text>;
};
```

### Terminal Button Component

```jsx
const TerminalButton = ({ 
  title, 
  onPress, 
  icon,
  variant = 'primary', // 'primary', 'secondary', 'danger'
}) => {
  const [pressed, setPressed] = useState(false);
  
  return (
    <Pressable
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      style={[
        styles.button,
        variant === 'danger' && styles.dangerButton,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
        {icon && `${icon} `}{title}
      </Text>
    </Pressable>
  );
};
```

---

## 📱 Screen-Specific Designs

### Home Screen Layout

```
████████████████████████████████████████
████ ROBCO INDUSTRIES TERMLINK ████
████ TIPSPLIT v1.0 BETA ████████████████
████████████████████████████████████████

> SYSTEM INITIALIZED
> USER: VAULT_DWELLER
> LOCATION: VAULT 101
> DATE: 2287-09-30

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MAIN MENU - SELECT OPTION:

┌────────────────────────────────────┐
│ [1] ► BILL CALCULATOR              │
│       Split bills with precision   │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│ [2] ► TIP PROTOCOLS                │
│       Cultural tipping database    │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│ [3] ► SYSTEM INFO                  │
│       Terminal specifications      │
└────────────────────────────────────┘

> AWAITING INPUT █

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STATUS: READY | POWER: 100% | V1.0.0
```

### Calculator Screen Layout

```
████████████████████████████████████████
████ BILL CALCULATION MODULE ███████████
████████████████████████████████████████

┌──────────────────────────────────────┐
│ INPUT PARAMETERS                     │
├──────────────────────────────────────┤
│                                      │
│ TOTAL BILL AMOUNT (CAPS)             │
│ ┌──────────────────────────────────┐ │
│ │       0.00                       │ │
│ └──────────────────────────────────┘ │
│                                      │
│ NUMBER OF PEOPLE                     │
│ ┌──────────────────────────────────┐ │
│ │       1                          │ │
│ └──────────────────────────────────┘ │
│                                      │
│ TIP PERCENTAGE                       │
│ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──────┐       │
│ │10│ │15│ │18│ │20│ │CUSTOM│       │
│ └──┘ └──┘ └──┘ └──┘ └──────┘       │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │   ► EXECUTE CALCULATION          │ │
│ └──────────────────────────────────┘ │
└──────────────────────────────────────┘

> PRESS BUTTON TO CALCULATE █
```

### Results Screen Layout

```
████████████████████████████████████████
████ CALCULATION RESULTS ████████████████
████████████████████████████████████████

╔════════════════════════════════════════╗
║                                        ║
║  > CALCULATION STATUS: SUCCESS         ║
║                                        ║
║  ┌──────────────────────────────────┐  ║
║  │ ORIGINAL BILL:        300.00 ฿   │  ║
║  │ TIP AMOUNT (15%):      45.00 ฿   │  ║
║  │ ─────────────────────────────    │  ║
║  │ TOTAL AMOUNT:         345.00 ฿   │  ║
║  └──────────────────────────────────┘  ║
║                                        ║
║  ┌──────────────────────────────────┐  ║
║  │ SPLIT: 4 PEOPLE                  │  ║
║  │                                  │  ║
║  │ ►►► EACH PERSON PAYS: 86.25 ฿   │  ║
║  └──────────────────────────────────┘  ║
║                                        ║
╚════════════════════════════════════════╝

┌────────────────────┐ ┌────────────────┐
│ ✓ NEW CALCULATION  │ │ ⮌ BACK TO MENU │
└────────────────────┘ └────────────────┘

> TRANSACTION COMPLETE
```

---

## 🎯 Implementation Checklist

### Phase 1: Basic Theming
- [ ] Install custom fonts (Share Tech Mono)
- [ ] Create color constants file
- [ ] Apply terminal green color scheme
- [ ] Add monospace font to all text
- [ ] Create basic ASCII borders

### Phase 2: Components
- [ ] Create TerminalWindow wrapper
- [ ] Create TerminalButton component
- [ ] Create TerminalInput component
- [ ] Create TerminalText component
- [ ] Add ASCII art helpers

### Phase 3: Effects
- [ ] Add scanline overlay
- [ ] Implement text glow effect
- [ ] Add cursor blink animation
- [ ] Create flicker effect
- [ ] Add boot sequence animation

### Phase 4: Screens
- [ ] Redesign Home Screen
- [ ] Redesign Calculator Screen
- [ ] Redesign Info Screen
- [ ] Add terminal header/footer
- [ ] Implement transitions

### Phase 5: Polish
- [ ] Add sound effects
- [ ] Fine-tune animations
- [ ] Test on multiple devices
- [ ] Optimize performance
- [ ] Add Easter eggs (Vault-Boy references)

---

## 🎨 NativeWind Classes Reference

```javascript
// Since we're using custom terminal style, minimize Tailwind usage
// Use these sparingly and override with inline styles when needed

const terminalClasses = {
  // Container
  container: 'flex-1 bg-[#0a0e0a]',
  
  // Text (override with custom font)
  text: 'text-[#00ff41] font-mono',
  heading: 'text-[#00ff41] font-mono text-2xl',
  
  // Layout
  centered: 'items-center justify-center',
  padding: 'p-4',
  margin: 'my-2',
  
  // Effects (use custom styles instead)
  // Don't use: shadows, rounded corners, gradients
  // These break the terminal aesthetic
}
```

---

## 💡 Pro Tips

### 1. **Keep It Authentic**
- No rounded corners (except very subtle)
- No shadows except text glow
- No gradients
- No modern smooth animations
- Embrace the jank (subtle flicker is good)

### 2. **Typography**
- UPPERCASE for headers and important text
- Monospace everything
- Generous line spacing
- ASCII art for visual elements

### 3. **Interactions**
- Instant feedback (no delays)
- Slight "stutter" animation acceptable
- Click sounds add immersion
- Typing effects for long text

### 4. **Performance**
- Scanline overlay can be heavy - use sparingly
- Cache fonts
- Limit simultaneous animations
- Profile on low-end devices

### 5. **Easter Eggs** (Optional)
- Konami code for special screen
- "GARY?" reference (Fallout 3)
- Vault-Boy ASCII art
- Hidden "hacking" minigame
- S.P.E.C.I.A.L. stats parody

---

## 📚 References

### Fallout Terminal Screenshots
- Fallout 3 terminal screens
- Fallout 4 Pip-Boy interface
- Fallout 76 CAMP terminals

### Inspiration Sources
- [Fallout Wiki - Terminals](https://fallout.fandom.com/wiki/Terminal)
- Retro terminal aesthetic Pinterest boards
- CRT shader examples
- ASCII art generators

### Tools
- [ASCII Art Generator](https://www.ascii