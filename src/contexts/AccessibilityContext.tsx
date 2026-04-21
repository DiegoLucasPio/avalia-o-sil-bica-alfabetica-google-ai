import React, { createContext, useContext, useState, useEffect } from 'react';

type InteractionMode = 'click' | 'hover';

interface AccessibilityContextType {
  interactionMode: InteractionMode;
  setInteractionMode: (mode: InteractionMode) => void;
  headTracking: boolean;
  setHeadTracking: (enabled: boolean) => void;
  virtualCursorPos: { x: number; y: number };
  setVirtualCursorPos: (pos: { x: number; y: number }) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [interactionMode, setInteractionMode] = useState<InteractionMode>(() => {
    const saved = localStorage.getItem('interactionMode');
    return (saved as InteractionMode) || 'hover';
  });

  const [headTracking, setHeadTracking] = useState(() => {
    const saved = localStorage.getItem('headTracking');
    return saved === 'true';
  });

  const [virtualCursorPos, setVirtualCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    localStorage.setItem('interactionMode', interactionMode);
  }, [interactionMode]);

  useEffect(() => {
    localStorage.setItem('headTracking', String(headTracking));
    if (!headTracking) {
      setVirtualCursorPos({ x: -100, y: -100 });
    }
  }, [headTracking]);

  return (
    <AccessibilityContext.Provider value={{ 
      interactionMode, setInteractionMode, 
      headTracking, setHeadTracking,
      virtualCursorPos, setVirtualCursorPos
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
