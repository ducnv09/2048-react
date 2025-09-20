import { useState, useCallback } from 'react';
import { GameState, GameSnapshot, DEFAULT_CONFIG } from '../types/game';
import { storageService } from '../services/storageService';

interface UseGameHistoryReturn {
  history: GameSnapshot[];
  undoCount: number;
  canUndo: boolean;
  saveSnapshot: (gameState: GameState) => void;
  undo: () => GameSnapshot | null;
  clearHistory: () => void;
  resetUndoCount: () => void;
}

export const useGameHistory = (initialHistory: GameSnapshot[] = []): UseGameHistoryReturn => {
  const [history, setHistory] = useState<GameSnapshot[]>(initialHistory);
  const [undoCount, setUndoCount] = useState(0);

  // Save a snapshot of the current game state
  const saveSnapshot = useCallback((gameState: GameState) => {
    const snapshot: GameSnapshot = {
      grid: gameState.grid.map(row => row.map(cell => ({ ...cell }))), // Deep clone
      score: gameState.score,
      status: gameState.status,
      moveCount: gameState.moveCount
    };

    setHistory(prev => {
      const newHistory = [...prev, snapshot];
      // Keep only the last 10 snapshots to save memory
      const limitedHistory = newHistory.slice(-10);
      
      // Save to localStorage
      storageService.saveGameHistory(limitedHistory);
      
      return limitedHistory;
    });
  }, []);

  // Undo the last move
  const undo = useCallback((): GameSnapshot | null => {
    if (history.length === 0 || undoCount >= DEFAULT_CONFIG.maxUndoCount) {
      return null;
    }

    const lastSnapshot = history[history.length - 1];
    
    // Remove the last snapshot from history
    setHistory(prev => {
      const newHistory = prev.slice(0, -1);
      storageService.saveGameHistory(newHistory);
      return newHistory;
    });
    
    // Increment undo count
    setUndoCount(prev => prev + 1);
    
    return lastSnapshot;
  }, [history, undoCount]);

  // Clear all history
  const clearHistory = useCallback(() => {
    setHistory([]);
    setUndoCount(0);
    storageService.clearGameHistory();
  }, []);

  // Reset undo count (called after a successful move)
  const resetUndoCount = useCallback(() => {
    setUndoCount(0);
  }, []);

  // Check if undo is possible
  const canUndo = history.length > 0 && undoCount < DEFAULT_CONFIG.maxUndoCount;

  return {
    history,
    undoCount,
    canUndo,
    saveSnapshot,
    undo,
    clearHistory,
    resetUndoCount
  };
};
