// Fallout Terminal Color Palette
export const terminalColors = {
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
};

// ASCII Art Characters
export const ascii = {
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

// Font Configuration
export const terminalFonts = {
  primary: 'Share Tech Mono',
  fallback: ['VT323', 'Courier New', 'Courier', 'monospace'],
  sizes: {
    display: 40,    // Large headers, logo
    h1: 32,         // Section headers
    h2: 24,         // Subsection headers
    h3: 20,         // Small headers
    body: 16,       // Regular text
    small: 14,      // Captions, labels
    tiny: 12,       // Metadata
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    loose: 1.8,
  }
};

// Layout Constants
export const terminalLayout = {
  padding: {
    screen: 16,
    section: 24,
    component: 12,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  dimensions: {
    buttonHeight: 56,
    inputHeight: 48,
    headerHeight: 100,
    footerHeight: 60,
  },
  borders: {
    thin: 1,
    normal: 2,
    thick: 3,
  },
};
