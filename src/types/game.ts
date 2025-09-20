// Định nghĩa các types và interfaces cho game 2048

export type CellValue = 0 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 | 2048 | 4096 | 8192;

export interface Cell {
  value: CellValue;
  id: string;
  isNew?: boolean;
  isMerged?: boolean;
  previousPosition?: { row: number; col: number };
}

export type Grid = Cell[][];

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

export enum GameStatus {
  PLAYING = 'PLAYING',
  WON = 'WON',
  LOST = 'LOST',
  CONTINUE = 'CONTINUE'
}

export interface GameState {
  grid: Grid;
  score: number;
  bestScore: number;
  status: GameStatus;
  gridSize: number;
  canUndo: boolean;
  moveCount: number;
}

export interface GameSnapshot {
  grid: Grid;
  score: number;
  status: GameStatus;
  moveCount: number;
}

export interface GameConfig {
  gridSize: number;
  winValue: CellValue;
  maxUndoCount: number;
  newCellProbability: {
    value2: number; // 0.9 = 90%
    value4: number; // 0.1 = 10%
  };
}

export interface MoveResult {
  grid: Grid;
  score: number;
  moved: boolean;
  won: boolean;
  lost: boolean;
}

export interface StorageData {
  gameState?: GameState | null;
  bestScore: number;
  gameHistory?: GameSnapshot[];
}

// Animation types
export interface CellAnimation {
  id: string;
  type: 'move' | 'merge' | 'appear';
  from?: { row: number; col: number };
  to: { row: number; col: number };
  value: CellValue;
}

// Touch/Swipe types
export interface TouchPosition {
  x: number;
  y: number;
}

export interface SwipeData {
  startPos: TouchPosition;
  endPos: TouchPosition;
  direction?: Direction;
  distance: number;
}

// Constants
export const DEFAULT_CONFIG: GameConfig = {
  gridSize: 4,
  winValue: 2048,
  maxUndoCount: 3,
  newCellProbability: {
    value2: 0.9,
    value4: 0.1
  }
};

export const STORAGE_KEYS = {
  GAME_STATE: 'game2048_state',
  BEST_SCORE: 'game2048_best_score',
  GAME_HISTORY: 'game2048_history'
} as const;

// Utility types
export type Position = {
  row: number;
  col: number;
};

export type MoveDirection = keyof typeof Direction;
