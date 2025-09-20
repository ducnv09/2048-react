# 🛠️ Development Guide - Game 2048

Hướng dẫn chi tiết từng bước để code lại game 2048 từ đầu.

## 📋 Phase 1: Foundation & MVP

### Step 1: Project Setup
```bash
npx create-react-app 2048-game --template typescript
cd 2048-game
npm start  # Test initial setup
```

### Step 2: Create Types (QUAN TRỌNG NHẤT)
**File: `src/types/game.ts`**

```typescript
// Định nghĩa tất cả types trước khi code logic
export type CellValue = 0 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 | 2048;

export interface Cell {
  value: CellValue;
  id: string;
  isNew?: boolean;
  isMerged?: boolean;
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

export const DEFAULT_CONFIG = {
  gridSize: 4,
  winValue: 2048 as CellValue,
  maxUndoCount: 3,
  newCellProbability: {
    value2: 0.9,
    value4: 0.1
  }
};
```

### Step 3: Core Game Logic (Từng function một)
**File: `src/utils/gameLogic.ts`**

**3.1 Basic Functions:**
```typescript
// Tạo cell trống
export const createEmptyCell = (row: number, col: number): Cell => ({
  value: 0,
  id: `${row}-${col}-${Date.now()}-${Math.random()}`
});

// Tạo grid trống
export const createEmptyGrid = (size: number): Grid => {
  return Array(size).fill(null).map((_, row) =>
    Array(size).fill(null).map((_, col) => createEmptyCell(row, col))
  );
};

// Test ngay: console.log(createEmptyGrid(4));
```

**3.2 Movement Logic (KHÚC KHÓ NHẤT):**
```typescript
// Bắt đầu với moveRowLeft (đơn giản nhất)
export const moveRowLeft = (row: Cell[]): { row: Cell[]; score: number; moved: boolean } => {
  // Filter non-empty cells
  const nonEmptyCells = row.filter(cell => cell.value !== 0);
  const newRow: Cell[] = [];
  let score = 0;
  let moved = false;
  let i = 0;

  // Merge logic
  while (i < nonEmptyCells.length) {
    const current = nonEmptyCells[i];
    const next = nonEmptyCells[i + 1];

    if (next && current.value === next.value && current.value !== 0) {
      // Merge
      const mergedValue = (current.value * 2) as CellValue;
      newRow.push({
        ...current,
        value: mergedValue,
        isMerged: true
      });
      score += mergedValue;
      moved = true;
      i += 2; // Skip next cell
    } else {
      newRow.push({ ...current });
      i++;
    }
  }

  // Fill empty cells
  while (newRow.length < row.length) {
    newRow.push(createEmptyCell(0, newRow.length));
  }

  // Check if moved
  if (!moved) {
    moved = !row.every((cell, index) => cell.value === newRow[index].value);
  }

  return { row: newRow, score, moved };
};

// Test: console.log(moveRowLeft([{value: 2}, {value: 2}, {value: 0}, {value: 4}]));
```

### Step 4: Simple Cell Component
**File: `src/components/Cell.tsx`**

```typescript
import React from 'react';
import { Cell as CellType } from '../types/game';
import './Cell.css';

interface CellProps {
  cell: CellType;
}

const Cell: React.FC<CellProps> = ({ cell }) => {
  const cellClass = `cell cell-${cell.value} ${cell.isNew ? 'cell-new' : ''} ${cell.isMerged ? 'cell-merged' : ''}`;
  
  return (
    <div className={cellClass}>
      {cell.value !== 0 && cell.value}
    </div>
  );
};

export default Cell;
```

**File: `src/components/Cell.css`**
```css
.cell {
  width: 60px;
  height: 60px;
  background: #cdc1b4;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
}

.cell-2 { background: #eee4da; color: #776e65; }
.cell-4 { background: #ede0c8; color: #776e65; }
.cell-8 { background: #f2b179; color: #f9f6f2; }
/* Add more cell styles... */
```

### Step 5: Simple GameBoard
**File: `src/components/GameBoard.tsx`**

```typescript
import React from 'react';
import { Grid } from '../types/game';
import Cell from './Cell';
import './GameBoard.css';

interface GameBoardProps {
  grid: Grid;
  size: number;
}

const GameBoard: React.FC<GameBoardProps> = ({ grid, size }) => {
  return (
    <div className="game-board" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
      {grid.flat().map((cell, index) => (
        <Cell key={cell.id || index} cell={cell} />
      ))}
    </div>
  );
};

export default GameBoard;
```

### Step 6: Basic App Integration
**File: `src/App.tsx`**

```typescript
import React, { useState } from 'react';
import { GameState } from './types/game';
import { initializeGame } from './utils/gameLogic';
import GameBoard from './components/GameBoard';
import './App.css';

function App() {
  const [gameState, setGameState] = useState<GameState>(() => 
    initializeGame(4)
  );

  return (
    <div className="App">
      <h1>2048</h1>
      <div>Score: {gameState.score}</div>
      <GameBoard grid={gameState.grid} size={gameState.gridSize} />
    </div>
  );
}

export default App;
```

## 🧪 Testing Strategy

### Test Each Step:
1. **Types**: TypeScript compilation
2. **Logic**: Unit tests cho từng function
3. **Components**: Visual testing trong browser
4. **Integration**: Full game flow

### Example Test:
```typescript
// src/utils/__tests__/gameLogic.test.ts
import { moveRowLeft, createEmptyGrid } from '../gameLogic';

test('moveRowLeft should merge cells correctly', () => {
  const row = [
    { value: 2, id: '1' },
    { value: 2, id: '2' },
    { value: 0, id: '3' },
    { value: 4, id: '4' }
  ];
  
  const result = moveRowLeft(row);
  expect(result.row[0].value).toBe(4);
  expect(result.row[1].value).toBe(4);
  expect(result.score).toBe(4);
  expect(result.moved).toBe(true);
});
```

## 🎯 Development Tips

### Debugging Strategy:
1. **Console.log everything** trong development
2. **Test từng function riêng** trước khi integrate
3. **Visual debugging** với React DevTools
4. **Step-by-step approach** - không rush

### Common Issues:
- **State mutation**: Luôn clone state trước khi modify
- **Key props**: Đảm bảo unique keys cho React lists
- **TypeScript errors**: Fix ngay, đừng ignore
- **CSS layout**: Test responsive từ đầu

### Performance Tips:
- **useCallback** cho event handlers
- **useMemo** cho expensive calculations
- **React.memo** cho components không thay đổi thường xuyên

## 📚 Resources

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Jest Testing Framework](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

**Happy Coding! 🚀**
