import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';
import { terminalColors } from '../constants/terminalColors';

// Scanline Overlay Component
export const ScanlineOverlay: React.FC = () => (
  <View style={styles.scanlineContainer}>
    <View style={styles.scanlines} />
  </View>
);

// Flicker Effect Component
export const FlickerEffect: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const flickerAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const flicker = () => {
      Animated.sequence([
      Animated.timing(flickerAnim, {
        toValue: 0.95,
        duration: 50,
        useNativeDriver: false,
      }),
      Animated.timing(flickerAnim, {
        toValue: 1,
        duration: 50,
        useNativeDriver: false,
      }),
      ]).start();
      
      // Random flicker every 3-8 seconds
      setTimeout(flicker, Math.random() * 5000 + 3000);
    };
    
    flicker();
  }, [flickerAnim]);
  
  return (
    <Animated.View style={{ opacity: flickerAnim }}>
      {children}
    </Animated.View>
  );
};

// Blinking Cursor Component
export const BlinkingCursor: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const [cursorVisible, setCursorVisible] = useState(true);
  
  useEffect(() => {
    if (visible) {
      const interval = setInterval(() => {
        setCursorVisible(v => !v);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [visible]);
  
  return (
    <View style={[styles.cursor, { opacity: cursorVisible ? 1 : 0 }]}>
      {/* Cursor will be rendered by parent */}
    </View>
  );
};

// Terminal Glow Effect
export const TerminalGlow: React.FC<{ children: React.ReactNode; intensity?: number }> = ({ 
  children, 
  intensity = 1 
}) => (
  <View style={[styles.glowContainer, { 
    boxShadow: `0 0 ${20 * intensity}px ${terminalColors.terminal.primary}` 
  }]}>
    {children}
  </View>
);

// Boot Sequence Component
export const BootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [text, setText] = useState('');
  const [currentLine, setCurrentLine] = useState(0);
  
  const bootLines = [
    '> ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM',
    '> COPYRIGHT 2075-2077 ROBCO INDUSTRIES',
    '> -Server 1-',
    '',
    '> INITIATING BOOT SEQUENCE...',
    '> LOADING TIPSPLIT.EXE',
    '> CHECKING MEMORY... OK',
    '> CHECKING STORAGE... OK',
    '> ESTABLISHING CONNECTION... OK',
    '',
    '> SYSTEM READY',
    '> WELCOME TO TIPSPLIT TERMINAL',
  ];

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    
    const typeNextChar = () => {
      if (lineIndex < bootLines.length) {
        const currentLineText = bootLines[lineIndex];
        
        if (charIndex < currentLineText.length) {
          setText(prev => prev + currentLineText[charIndex]);
          charIndex++;
          setTimeout(typeNextChar, 30); // 30ms per character
        } else {
          setText(prev => prev + '\n');
          setCurrentLine(lineIndex);
          lineIndex++;
          charIndex = 0;
          setTimeout(typeNextChar, 100); // Pause between lines
        }
      } else {
        setTimeout(onComplete, 500);
      }
    };
    
    typeNextChar();
  }, [onComplete]);

  return (
    <View style={styles.bootContainer}>
      <View style={styles.bootText}>
        {text.split('\n').map((line, index) => (
          <View key={index} style={styles.bootLine}>
            <Text style={styles.bootTextStyle}>{line}</Text>
            {index === currentLine && (
              <Text style={styles.cursor}>█</Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    // Note: React Native doesn't support CSS gradients
    // We'll use a different approach for scanlines
    backgroundColor: 'transparent',
  },
  cursor: {
    width: 8,
    height: 16,
    backgroundColor: terminalColors.terminal.primary,
  },
  glowContainer: {
    // Dynamic boxShadow applied inline
  },
  bootContainer: {
    flex: 1,
    backgroundColor: terminalColors.terminal.bgDark,
    padding: 20,
    justifyContent: 'center',
  },
  bootText: {
    fontFamily: 'monospace',
  },
  bootLine: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bootTextStyle: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: terminalColors.terminal.primary,
    lineHeight: 20,
  },
});
