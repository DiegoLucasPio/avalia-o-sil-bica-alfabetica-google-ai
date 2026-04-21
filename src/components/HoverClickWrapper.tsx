import { useState, useRef, ReactNode, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAccessibility } from '../contexts/AccessibilityContext';

interface HoverClickWrapperProps {
  children: ReactNode;
  onAction: () => void;
  disabled?: boolean;
  className?: string;
}

export function HoverClickWrapper({ children, onAction, disabled, className = "" }: HoverClickWrapperProps) {
  const { interactionMode, headTracking, virtualCursorPos } = useAccessibility();
  const [isHovering, setIsHovering] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const startTimer = useCallback(() => {
    if (disabled) return;
    setIsHovering(true);
    timerRef.current = setTimeout(() => {
      onAction();
      setIsHovering(false);
    }, 2000);
  }, [disabled, onAction]);

  const stopTimer = useCallback(() => {
    setIsHovering(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleMouseEnter = () => {
    if (interactionMode !== 'hover' || headTracking) return;
    startTimer();
  };

  const handleMouseLeave = () => {
    if (headTracking) return;
    stopTimer();
  };

  // Virtual Collision Detection for Head Tracking
  useEffect(() => {
    if (!headTracking || disabled) {
      if (headTracking) stopTimer();
      return;
    }

    const checkCollision = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const isHit = 
        virtualCursorPos.x >= rect.left && 
        virtualCursorPos.x <= rect.right && 
        virtualCursorPos.y >= rect.top && 
        virtualCursorPos.y <= rect.bottom;

      if (isHit && !isHovering) {
        startTimer();
      } else if (!isHit && isHovering) {
        stopTimer();
      }
    };

    checkCollision();
  }, [virtualCursorPos, headTracking, disabled, isHovering, startTimer, stopTimer]);

  return (
    <div 
      ref={containerRef}
      className={`relative group ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <AnimatePresence>
        {isHovering && !disabled && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-0 left-0 w-full h-1.5 bg-indigo-500/10 pointer-events-none rounded-b-xl overflow-hidden z-50 shadow-[0_2px_4px_rgba(99,102,241,0.2)]"
          >
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "linear" }}
              className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
