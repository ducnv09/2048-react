import React, { useEffect, useCallback, useRef } from 'react';
import { Direction, TouchPosition, SwipeData } from '../types/game';

interface UseInputHandlerProps {
  onMove: (direction: Direction) => void;
  isGameActive: boolean;
}

export const useInputHandler = ({ onMove, isGameActive }: UseInputHandlerProps) => {
  const touchStartRef = useRef<TouchPosition | null>(null);
  const touchEndRef = useRef<TouchPosition | null>(null);
  const isSwipingRef = useRef(false);

  // Keyboard handler
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!isGameActive) return;

    // Prevent default behavior for arrow keys to avoid page scrolling
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
    }

    switch (event.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        onMove(Direction.UP);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        onMove(Direction.DOWN);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        onMove(Direction.LEFT);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        onMove(Direction.RIGHT);
        break;
    }
  }, [onMove, isGameActive]);

  // Touch handlers
  const handleTouchStart = useCallback((event: TouchEvent) => {
    if (!isGameActive) return;

    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY
    };
    touchEndRef.current = null;
    isSwipingRef.current = true;

    // Prevent default to avoid scrolling
    event.preventDefault();
  }, [isGameActive]);

  const handleTouchMove = useCallback((event: TouchEvent) => {
    if (!isGameActive || !isSwipingRef.current) return;

    const touch = event.touches[0];
    touchEndRef.current = {
      x: touch.clientX,
      y: touch.clientY
    };

    // Prevent default to avoid scrolling
    event.preventDefault();
  }, [isGameActive]);

  const handleTouchEnd = useCallback((event: TouchEvent) => {
    if (!isGameActive || !isSwipingRef.current || !touchStartRef.current) return;

    // Use the last known position if touchEnd doesn't have the final position
    const finalTouch = touchEndRef.current || touchStartRef.current;
    
    const swipeData: SwipeData = {
      startPos: touchStartRef.current,
      endPos: finalTouch,
      distance: 0
    };

    // Calculate distance and direction
    const deltaX = swipeData.endPos.x - swipeData.startPos.x;
    const deltaY = swipeData.endPos.y - swipeData.startPos.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    swipeData.distance = distance;

    // Minimum swipe distance to register as a move
    const minSwipeDistance = 30;

    if (distance >= minSwipeDistance) {
      // Determine direction based on the larger delta
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        swipeData.direction = deltaX > 0 ? Direction.RIGHT : Direction.LEFT;
      } else {
        // Vertical swipe
        swipeData.direction = deltaY > 0 ? Direction.DOWN : Direction.UP;
      }

      if (swipeData.direction) {
        onMove(swipeData.direction);
      }
    }

    // Reset touch state
    touchStartRef.current = null;
    touchEndRef.current = null;
    isSwipingRef.current = false;

    event.preventDefault();
  }, [onMove, isGameActive]);

  // Mouse drag handlers (for desktop)
  const mouseStartRef = useRef<TouchPosition | null>(null);
  const isDraggingRef = useRef(false);

  const handleMouseDown = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (!isGameActive) return;

    mouseStartRef.current = {
      x: event.clientX,
      y: event.clientY
    };
    isDraggingRef.current = true;

    event.preventDefault();
  }, [isGameActive]);

  const handleMouseUp = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (!isGameActive || !isDraggingRef.current || !mouseStartRef.current) return;

    const endPos = {
      x: event.clientX,
      y: event.clientY
    };

    const deltaX = endPos.x - mouseStartRef.current.x;
    const deltaY = endPos.y - mouseStartRef.current.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Minimum drag distance
    const minDragDistance = 20;

    if (distance >= minDragDistance) {
      let direction: Direction;

      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        direction = deltaX > 0 ? Direction.RIGHT : Direction.LEFT;
      } else {
        direction = deltaY > 0 ? Direction.DOWN : Direction.UP;
      }

      onMove(direction);
    }

    // Reset mouse state
    mouseStartRef.current = null;
    isDraggingRef.current = false;

    event.preventDefault();
  }, [onMove, isGameActive]);

  const handleMouseLeave = useCallback(() => {
    // Reset mouse state when mouse leaves the game area
    mouseStartRef.current = null;
    isDraggingRef.current = false;
  }, []);

  // Set up event listeners
  useEffect(() => {
    // Keyboard events
    document.addEventListener('keydown', handleKeyDown);

    // Touch events
    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleKeyDown, handleTouchStart, handleTouchMove, handleTouchEnd]);

  // Return mouse handlers for the game board component
  return {
    onMouseDown: handleMouseDown,
    onMouseUp: handleMouseUp,
    onMouseLeave: handleMouseLeave,
    // Utility functions
    getSwipeDirection: (start: TouchPosition, end: TouchPosition): Direction | null => {
      const deltaX = end.x - start.x;
      const deltaY = end.y - start.y;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance < 30) return null;

      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        return deltaX > 0 ? Direction.RIGHT : Direction.LEFT;
      } else {
        return deltaY > 0 ? Direction.DOWN : Direction.UP;
      }
    }
  };
};
