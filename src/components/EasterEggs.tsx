import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { TerminalText } from './TerminalText';
import { TerminalButton } from './TerminalButton';
import { TerminalWindow } from './TerminalWindow';
import { terminalColors, ascii, terminalFonts, terminalLayout } from '../constants/terminalColors';

// Konami Code Easter Egg
export const KonamiCode: React.FC<{ onActivate: () => void }> = ({ onActivate }) => {
  const [code, setCode] = useState<string[]>([]);
  const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const newCode = [...code, event.code];
      setCode(newCode);

      if (newCode.length > konamiSequence.length) {
        setCode(newCode.slice(-konamiSequence.length));
      }

      if (newCode.join(',') === konamiSequence.join(',')) {
        onActivate();
        setCode([]);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [code, onActivate]);

  return null;
};

// Vault-Boy ASCII Art
export const VaultBoy: React.FC = () => (
  <TerminalWindow title="SPECIAL ACCESS GRANTED" variant="double">
    <TerminalText size="small" type="bright" glow>
      {ascii.block.repeat(4)} VAULT-TEC SPECIAL PROJECT {ascii.block.repeat(4)}
    </TerminalText>
    
    <View style={styles.vaultBoyContainer}>
      <TerminalText size="tiny" type="dim">
        {`    ╔══════════════╗
    ║   VAULT-BOY   ║
    ║      👤       ║
    ║   ╔═══════╗   ║
    ║   ║  👁   ║   ║
    ║   ║   👁  ║   ║
    ║   ╚═══════╝   ║
    ║      👃       ║
    ║     ╔═══╗     ║
    ║     ║   ║     ║
    ║     ╚═══╝     ║
    ║      👔       ║
    ║     ╔═══╗     ║
    ║     ║   ║     ║
    ║     ╚═══╝     ║
    ║      👖       ║
    ║     ╔═══╗     ║
    ║     ║   ║     ║
    ║     ╚═══╝     ║
    ║      👟👟     ║
    ╚══════════════╝`}
      </TerminalText>
    </View>

    <TerminalText size="small" type="success" glow>
      WELCOME TO THE SPECIAL VAULT-TEC TERMINAL!
    </TerminalText>
    
    <TerminalText size="small" type="dim">
      You've discovered the hidden Vault-Boy interface!
      This terminal has been enhanced with special features.
    </TerminalText>

    <TerminalText size="small" type="warning" glow>
      S.P.E.C.I.A.L. STATS:
      • STRENGTH: 10 (Perfect for carrying heavy bills)
      • PERCEPTION: 10 (Can spot hidden charges)
      • ENDURANCE: 10 (Never gets tired of calculating)
      • CHARISMA: 10 (Makes everyone want to split bills)
      • INTELLIGENCE: 10 (Master of mathematics)
      • AGILITY: 10 (Quick at entering amounts)
      • LUCK: 10 (Always gets the right change)
    </TerminalText>
  </TerminalWindow>
);

// Gary Reference Easter Egg
export const GaryReference: React.FC = () => (
  <TerminalWindow title="SYSTEM ERROR" variant="double">
    <TerminalText size="small" type="error" glow>
      ERROR: UNKNOWN REFERENCE DETECTED
    </TerminalText>
    
    <TerminalText size="small" type="dim">
      {`> GARY? GARY! GARY!
> VAULT 108 PERSONNEL RECORDS
> STATUS: [REDACTED]
> LAST KNOWN LOCATION: [REDACTED]
> SPECIAL NOTES: [REDACTED]`}
    </TerminalText>

    <TerminalText size="small" type="warning">
      WARNING: This reference has been classified by Vault-Tec.
      Accessing restricted data may result in termination.
    </TerminalText>

    <TerminalText size="small" type="dim">
      {`> SYSTEM RECOVERY INITIATED...
> RETURNING TO MAIN MENU...
> GARY? GARY! GARY!`}
    </TerminalText>
  </TerminalWindow>
);

// Hacking Minigame Easter Egg
export const HackingMinigame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [attempts, setAttempts] = useState(0);
  const [password, setPassword] = useState('');
  const [hacking, setHacking] = useState(false);

  const correctPassword = 'VAULT101';

  const handleHack = () => {
    setHacking(true);
    setAttempts(prev => prev + 1);
    
    setTimeout(() => {
      if (password.toUpperCase() === correctPassword) {
        Alert.alert('ACCESS GRANTED', 'You successfully hacked the terminal!');
        onComplete();
      } else {
        Alert.alert('ACCESS DENIED', `Incorrect password. Attempts: ${attempts + 1}/3`);
        if (attempts >= 2) {
          Alert.alert('TERMINAL LOCKED', 'Too many failed attempts. Terminal locked for security.');
        }
      }
      setHacking(false);
    }, 2000);
  };

  return (
    <TerminalWindow title="VAULT-TEC SECURITY TERMINAL" variant="double">
      <TerminalText size="small" type="error" glow>
        UNAUTHORIZED ACCESS DETECTED
      </TerminalText>
      
      <TerminalText size="small" type="dim">
        {`> VAULT-TEC SECURITY PROTOCOL v2.1
> ENTER MASTER PASSWORD TO CONTINUE
> ATTEMPTS REMAINING: ${3 - attempts}
> WARNING: FAILED ATTEMPTS WILL LOCK TERMINAL`}
      </TerminalText>

      <View style={styles.hackingContainer}>
        <TerminalText size="small" type="bright">
          PASSWORD: {password || '_______'}
        </TerminalText>
        
        {hacking && (
          <TerminalText size="small" type="warning">
            HACKING... {ascii.cursor}
          </TerminalText>
        )}
      </View>

      <TerminalText size="small" type="dim">
        HINT: The vault where it all began...
      </TerminalText>
    </TerminalWindow>
  );
};

// Main Easter Egg Handler
export const EasterEggHandler: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showVaultBoy, setShowVaultBoy] = useState(false);
  const [showGary, setShowGary] = useState(false);
  const [showHacking, setShowHacking] = useState(false);

  const handleKonamiActivate = () => {
    setShowVaultBoy(true);
    setTimeout(() => setShowVaultBoy(false), 10000);
  };

  const handleGaryActivate = () => {
    setShowGary(true);
    setTimeout(() => setShowGary(false), 5000);
  };

  const handleHackingComplete = () => {
    setShowHacking(false);
    Alert.alert('SUCCESS', 'You are now a certified Vault-Tec hacker!');
  };

  return (
    <View style={styles.container}>
      {children}
      
      <KonamiCode onActivate={handleKonamiActivate} />
      
      {showVaultBoy && <VaultBoy />}
      {showGary && <GaryReference />}
      {showHacking && <HackingMinigame onComplete={handleHackingComplete} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  vaultBoyContainer: {
    alignItems: 'center',
    marginVertical: terminalLayout.spacing.lg,
  },
  hackingContainer: {
    marginVertical: terminalLayout.spacing.md,
    padding: terminalLayout.spacing.md,
    backgroundColor: terminalColors.terminal.bgDark,
    borderWidth: 1,
    borderColor: terminalColors.terminal.dark,
  },
});
