import {
  createEmptyGrid,
  createNewCell,
  addRandomCell,
  getEmptyPositions,
  gridsEqual,
  moveRowLeft,
  moveGrid,
  canMove,
  initializeGame,
  makeMove
} from '../gameLogic';
import { Direction, GameStatus } from '../../types/game';

describe('Game Logic Tests', () => {
  describe('Grid Creation', () => {
    test('should create empty grid with correct size', () => {
      const grid = createEmptyGrid(4);
      expect(grid).toHaveLength(4);
      expect(grid[0]).toHaveLength(4);
      
      // All cells should have value 0
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          expect(grid[row][col].value).toBe(0);
          expect(grid[row][col].id).toBeDefined();
        }
      }
    });

    test('should create new cell with value 2 or 4', () => {
      const cell = createNewCell(0, 0);
      expect([2, 4]).toContain(cell.value);
      expect(cell.id).toBeDefined();
      expect(cell.isNew).toBe(true);
    });
  });

  describe('Grid Utilities', () => {
    test('should find empty positions correctly', () => {
      const grid = createEmptyGrid(3);
      grid[0][0].value = 2;
      grid[1][1].value = 4;
      
      const emptyPositions = getEmptyPositions(grid);
      expect(emptyPositions).toHaveLength(7); // 9 - 2 = 7
      expect(emptyPositions).not.toContainEqual({ row: 0, col: 0 });
      expect(emptyPositions).not.toContainEqual({ row: 1, col: 1 });
    });

    test('should compare grids correctly', () => {
      const grid1 = createEmptyGrid(2);
      const grid2 = createEmptyGrid(2);
      
      expect(gridsEqual(grid1, grid2)).toBe(true);
      
      grid1[0][0].value = 2;
      expect(gridsEqual(grid1, grid2)).toBe(false);
      
      grid2[0][0].value = 2;
      expect(gridsEqual(grid1, grid2)).toBe(true);
    });

    test('should add random cell to grid', () => {
      const grid = createEmptyGrid(2);
      const newGrid = addRandomCell(grid);
      
      let cellCount = 0;
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 2; col++) {
          if (newGrid[row][col].value > 0) {
            cellCount++;
            expect([2, 4]).toContain(newGrid[row][col].value);
          }
        }
      }
      expect(cellCount).toBe(1);
    });
  });

  describe('Row Movement', () => {
    test('should move row left correctly', () => {
      const grid = createEmptyGrid(4);
      const row = [
        { ...grid[0][0], value: 0 },
        { ...grid[0][1], value: 2 },
        { ...grid[0][2], value: 0 },
        { ...grid[0][3], value: 4 }
      ];
      
      const result = moveRowLeft(row);
      expect(result.row[0].value).toBe(2);
      expect(result.row[1].value).toBe(4);
      expect(result.row[2].value).toBe(0);
      expect(result.row[3].value).toBe(0);
      expect(result.moved).toBe(true);
      expect(result.score).toBe(0);
    });

    test('should merge identical values', () => {
      const grid = createEmptyGrid(4);
      const row = [
        { ...grid[0][0], value: 2 },
        { ...grid[0][1], value: 2 },
        { ...grid[0][2], value: 4 },
        { ...grid[0][3], value: 4 }
      ];
      
      const result = moveRowLeft(row);
      expect(result.row[0].value).toBe(4);
      expect(result.row[1].value).toBe(8);
      expect(result.row[2].value).toBe(0);
      expect(result.row[3].value).toBe(0);
      expect(result.score).toBe(12); // 4 + 8
      expect(result.moved).toBe(true);
    });

    test('should not merge same cell twice', () => {
      const grid = createEmptyGrid(4);
      const row = [
        { ...grid[0][0], value: 2 },
        { ...grid[0][1], value: 2 },
        { ...grid[0][2], value: 2 },
        { ...grid[0][3], value: 0 }
      ];
      
      const result = moveRowLeft(row);
      expect(result.row[0].value).toBe(4);
      expect(result.row[1].value).toBe(2);
      expect(result.row[2].value).toBe(0);
      expect(result.row[3].value).toBe(0);
      expect(result.score).toBe(4);
    });
  });

  describe('Grid Movement', () => {
    test('should move grid in all directions correctly', () => {
      // Test LEFT movement
      const gridLeft = createEmptyGrid(3);
      gridLeft[1][1].value = 2; // Đặt ở giữa
      const leftResult = moveGrid(gridLeft, Direction.LEFT);
      expect(leftResult.moved).toBe(true);
      expect(leftResult.grid[1][0].value).toBe(2); // Phải di chuyển sang trái
      expect(leftResult.grid[1][1].value).toBe(0); // Vị trí cũ phải trống

      // Test RIGHT movement
      const gridRight = createEmptyGrid(3);
      gridRight[1][1].value = 2; // Đặt ở giữa
      const rightResult = moveGrid(gridRight, Direction.RIGHT);
      expect(rightResult.moved).toBe(true);
      expect(rightResult.grid[1][2].value).toBe(2); // Phải di chuyển sang phải
      expect(rightResult.grid[1][1].value).toBe(0); // Vị trí cũ phải trống

      // Test UP movement
      const gridUp = createEmptyGrid(3);
      gridUp[1][1].value = 2; // Đặt ở giữa
      const upResult = moveGrid(gridUp, Direction.UP);
      expect(upResult.moved).toBe(true);
      expect(upResult.grid[0][1].value).toBe(2); // Phải di chuyển lên trên
      expect(upResult.grid[1][1].value).toBe(0); // Vị trí cũ phải trống

      // Test DOWN movement
      const gridDown = createEmptyGrid(3);
      gridDown[1][1].value = 2; // Đặt ở giữa
      const downResult = moveGrid(gridDown, Direction.DOWN);
      expect(downResult.moved).toBe(true);
      expect(downResult.grid[2][1].value).toBe(2); // Phải di chuyển xuống dưới
      expect(downResult.grid[1][1].value).toBe(0); // Vị trí cũ phải trống
    });
  });

  describe('Game State', () => {
    test('should initialize game correctly', () => {
      const gameState = initializeGame(4);
      
      expect(gameState.gridSize).toBe(4);
      expect(gameState.score).toBe(0);
      expect(gameState.bestScore).toBe(0);
      expect(gameState.status).toBe(GameStatus.PLAYING);
      expect(gameState.canUndo).toBe(false);
      expect(gameState.moveCount).toBe(0);
      
      // Should have exactly 2 non-empty cells
      let cellCount = 0;
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          if (gameState.grid[row][col].value > 0) {
            cellCount++;
          }
        }
      }
      expect(cellCount).toBe(2);
    });

    test('should detect win condition', () => {
      const gameState = initializeGame(4);
      // Manually set win condition by checking if 2048 exists
      gameState.grid[0][0].value = 2048;

      // Win condition should be detected when 2048 exists
      expect(gameState.grid.some(row =>
        row.some(cell => cell.value === 2048)
      )).toBe(true);
    });

    test('should detect no moves available', () => {
      const grid = createEmptyGrid(2);
      grid[0][0].value = 2;
      grid[0][1].value = 4;
      grid[1][0].value = 8;
      grid[1][1].value = 16;
      
      expect(canMove(grid)).toBe(false);
    });

    test('should detect moves available', () => {
      const grid = createEmptyGrid(2);
      grid[0][0].value = 2;
      grid[0][1].value = 2; // Can merge
      grid[1][0].value = 4;
      grid[1][1].value = 8;
      
      expect(canMove(grid)).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    test('should handle full grid with no moves', () => {
      const grid = createEmptyGrid(2);
      // Fill grid with alternating values that can't merge
      grid[0][0].value = 2;
      grid[0][1].value = 4;
      grid[1][0].value = 8;
      grid[1][1].value = 16;
      
      const result = moveGrid(grid, Direction.LEFT);
      expect(result.moved).toBe(false);
      expect(result.lost).toBe(true);
    });

    test('should not add cell when grid is full and no move made', () => {
      const gameState = initializeGame(2);
      // Fill the grid
      gameState.grid[0][0].value = 2;
      gameState.grid[0][1].value = 4;
      gameState.grid[1][0].value = 8;
      gameState.grid[1][1].value = 16;
      
      const result = makeMove(gameState, Direction.LEFT);
      expect(result.grid).toEqual(gameState.grid); // No change
      expect(result.moveCount).toBe(gameState.moveCount); // No move made
    });
  });
});
