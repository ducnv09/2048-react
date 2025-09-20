// Core game logic cho 2048
import { 
  Grid, 
  Cell, 
  Direction, 
  GameState, 
  GameStatus, 
  MoveResult, 
  CellValue, 
  Position,
  DEFAULT_CONFIG 
} from '../types/game';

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

// Tạo cell mới với giá trị 2 hoặc 4
export const createNewCell = (row: number, col: number): Cell => {
  const value: CellValue = Math.random() < DEFAULT_CONFIG.newCellProbability.value2 ? 2 : 4;
  return {
    value,
    id: `${row}-${col}-${Date.now()}-${Math.random()}`,
    isNew: true
  };
};

// Lấy tất cả vị trí trống
export const getEmptyPositions = (grid: Grid): Position[] => {
  const positions: Position[] = [];
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col].value === 0) {
        positions.push({ row, col });
      }
    }
  }
  return positions;
};

// Thêm cell ngẫu nhiên vào grid
export const addRandomCell = (grid: Grid): Grid => {
  const emptyPositions = getEmptyPositions(grid);
  if (emptyPositions.length === 0) return grid;

  const randomIndex = Math.floor(Math.random() * emptyPositions.length);
  const { row, col } = emptyPositions[randomIndex];

  const newGrid = grid.map(row => row.map(cell => ({ ...cell, isNew: false })));
  const newCell = createNewCell(row, col);
  newGrid[row][col] = { ...newCell, isNew: true };

  return newGrid;
};

// Deep clone grid
export const cloneGrid = (grid: Grid): Grid => {
  return grid.map(row => row.map(cell => ({ ...cell })));
};

// Kiểm tra 2 grid có giống nhau không
export const gridsEqual = (grid1: Grid, grid2: Grid): boolean => {
  if (grid1.length !== grid2.length) return false;
  
  for (let row = 0; row < grid1.length; row++) {
    for (let col = 0; col < grid1[row].length; col++) {
      if (grid1[row][col].value !== grid2[row][col].value) {
        return false;
      }
    }
  }
  return true;
};

// Di chuyển một hàng về phía phải
export const moveRowRight = (row: Cell[]): { row: Cell[]; score: number; moved: boolean } => {
  // Đảo ngược hàng, áp dụng moveRowLeft, rồi đảo ngược lại
  const reversedRow = [...row].reverse();
  const result = moveRowLeft(reversedRow);
  const finalRow = result.row.reverse();

  return { row: finalRow, score: result.score, moved: result.moved };
};

// Di chuyển một cột lên trên
export const moveColumnUp = (column: Cell[]): { column: Cell[]; score: number; moved: boolean } => {
  const result = moveRowLeft(column);
  return { column: result.row, score: result.score, moved: result.moved };
};

// Di chuyển một cột xuống dưới
export const moveColumnDown = (column: Cell[]): { column: Cell[]; score: number; moved: boolean } => {
  // Đảo ngược cột, áp dụng moveRowLeft, rồi đảo ngược lại
  const reversedColumn = [...column].reverse();
  const result = moveRowLeft(reversedColumn);
  const finalColumn = result.row.reverse();

  return { column: finalColumn, score: result.score, moved: result.moved };
};

// Di chuyển và merge một hàng về phía trái
export const moveRowLeft = (row: Cell[]): { row: Cell[]; score: number; moved: boolean } => {
  // Lọc các cell không trống
  const nonEmptyCells = row.filter(cell => cell.value !== 0);
  const newRow: Cell[] = [];
  let score = 0;
  let moved = false;
  let i = 0;

  while (i < nonEmptyCells.length) {
    const current = nonEmptyCells[i];
    const next = nonEmptyCells[i + 1];

    if (next && current.value === next.value && current.value !== 0) {
      // Merge hai cell
      const mergedValue = (current.value * 2) as CellValue;
      newRow.push({
        ...current,
        value: mergedValue,
        isMerged: true
      });
      score += mergedValue;
      moved = true;
      i += 2; // Bỏ qua cell tiếp theo vì đã merge
    } else {
      newRow.push({ ...current });
      i++;
    }
  }

  // Thêm các cell trống vào cuối
  while (newRow.length < row.length) {
    newRow.push(createEmptyCell(0, newRow.length));
  }

  // Kiểm tra xem có di chuyển không
  if (!moved) {
    moved = !row.every((cell, index) => cell.value === newRow[index].value);
  }

  return { row: newRow, score, moved };
};

// Di chuyển toàn bộ grid theo hướng
export const moveGrid = (grid: Grid, direction: Direction): MoveResult => {
  const size = grid.length;
  let newGrid = cloneGrid(grid);
  let totalScore = 0;
  let gridMoved = false;

  switch (direction) {
    case Direction.LEFT:
      // Di chuyển từng hàng sang trái
      for (let row = 0; row < size; row++) {
        const result = moveRowLeft(newGrid[row]);
        newGrid[row] = result.row;
        totalScore += result.score;
        if (result.moved) gridMoved = true;
      }
      break;

    case Direction.RIGHT:
      // Di chuyển từng hàng sang phải
      for (let row = 0; row < size; row++) {
        const result = moveRowRight(newGrid[row]);
        newGrid[row] = result.row;
        totalScore += result.score;
        if (result.moved) gridMoved = true;
      }
      break;

    case Direction.UP:
      // Di chuyển từng cột lên trên
      for (let col = 0; col < size; col++) {
        const column = [];
        for (let row = 0; row < size; row++) {
          column.push(newGrid[row][col]);
        }

        const result = moveColumnUp(column);

        for (let row = 0; row < size; row++) {
          newGrid[row][col] = result.column[row];
        }

        totalScore += result.score;
        if (result.moved) gridMoved = true;
      }
      break;

    case Direction.DOWN:
      // Di chuyển từng cột xuống dưới
      for (let col = 0; col < size; col++) {
        const column = [];
        for (let row = 0; row < size; row++) {
          column.push(newGrid[row][col]);
        }

        const result = moveColumnDown(column);

        for (let row = 0; row < size; row++) {
          newGrid[row][col] = result.column[row];
        }

        totalScore += result.score;
        if (result.moved) gridMoved = true;
      }
      break;
  }

  // Kiểm tra điều kiện thắng
  const won = newGrid.some((row: Cell[]) =>
    row.some((cell: Cell) => cell.value === DEFAULT_CONFIG.winValue)
  );

  // Kiểm tra điều kiện thua
  const lost = !gridMoved && getEmptyPositions(newGrid).length === 0 && !canMove(newGrid);

  return {
    grid: newGrid,
    score: totalScore,
    moved: gridMoved,
    won,
    lost
  };
};

// Kiểm tra có thể di chuyển không
export const canMove = (grid: Grid): boolean => {
  // Kiểm tra có ô trống không
  if (getEmptyPositions(grid).length > 0) return true;

  // Kiểm tra có thể merge không
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const current = grid[row][col].value;
      
      // Kiểm tra hàng ngang
      if (col < grid[row].length - 1 && current === grid[row][col + 1].value) {
        return true;
      }
      
      // Kiểm tra hàng dọc
      if (row < grid.length - 1 && current === grid[row + 1][col].value) {
        return true;
      }
    }
  }

  return false;
};

// Khởi tạo game state
export const initializeGame = (gridSize: number = 4): GameState => {
  let grid = createEmptyGrid(gridSize);

  // Thêm 2 cell ban đầu
  grid = addRandomCell(grid);
  grid = addRandomCell(grid);

  return {
    grid,
    score: 0,
    bestScore: 0,
    status: GameStatus.PLAYING,
    gridSize,
    canUndo: false,
    moveCount: 0
  };
};

// Thực hiện một nước đi
export const makeMove = (gameState: GameState, direction: Direction): GameState => {
  if (gameState.status !== GameStatus.PLAYING && gameState.status !== GameStatus.CONTINUE) {
    return gameState;
  }

  const moveResult = moveGrid(gameState.grid, direction);

  if (!moveResult.moved) {
    return gameState; // Không có thay đổi
  }

  // Thêm cell mới sau khi di chuyển
  const gridWithNewCell = addRandomCell(moveResult.grid);

  let newStatus: GameStatus = gameState.status;

  if (moveResult.won && gameState.status === GameStatus.PLAYING) {
    newStatus = GameStatus.WON;
  } else if (moveResult.lost || (!canMove(gridWithNewCell) && getEmptyPositions(gridWithNewCell).length === 0)) {
    newStatus = GameStatus.LOST;
  }

  return {
    ...gameState,
    grid: gridWithNewCell,
    score: gameState.score + moveResult.score,
    status: newStatus,
    moveCount: gameState.moveCount + 1,
    canUndo: true
  };
};

// Tiếp tục chơi sau khi thắng
export const continueGame = (gameState: GameState): GameState => {
  if (gameState.status !== GameStatus.WON) {
    return gameState;
  }

  return {
    ...gameState,
    status: GameStatus.CONTINUE
  };
};

// Reset game
export const resetGame = (gridSize: number = 4): GameState => {
  return initializeGame(gridSize);
};

// Tính điểm cao nhất từ grid
export const calculateMaxTile = (grid: Grid): CellValue => {
  let maxValue: CellValue = 0;

  for (const row of grid) {
    for (const cell of row) {
      if (cell.value > maxValue) {
        maxValue = cell.value;
      }
    }
  }

  return maxValue;
};

// Kiểm tra game có thể tiếp tục không
export const canContinue = (gameState: GameState): boolean => {
  return gameState.status === GameStatus.PLAYING ||
         gameState.status === GameStatus.CONTINUE ||
         (gameState.status === GameStatus.WON);
};

// Tính tỷ lệ hoàn thành (để hiển thị progress)
export const getGameProgress = (grid: Grid): number => {
  const maxTile = calculateMaxTile(grid);
  if (maxTile === 0) return 0;

  // Tính log2 để biết đã đạt được bao nhiêu level
  const level = Math.log2(maxTile);
  const targetLevel = Math.log2(DEFAULT_CONFIG.winValue); // 2048 = level 11

  return Math.min((level / targetLevel) * 100, 100);
};

// Cheat function: Xóa tất cả các ô có giá trị cụ thể
export const removeValueFromGrid = (gameState: GameState, valueToRemove: CellValue): GameState => {
  const newGrid = gameState.grid.map((row, rowIndex) =>
    row.map((cell, colIndex) => {
      if (cell.value === valueToRemove) {
        return createEmptyCell(rowIndex, colIndex);
      }
      return cell;
    })
  );

  // Kiểm tra điều kiện thua sau khi xóa
  const hasEmptySpaces = getEmptyPositions(newGrid).length > 0;
  const canMakeMove = canMove(newGrid);
  const newStatus = (!hasEmptySpaces && !canMakeMove) ? GameStatus.LOST : gameState.status;

  return {
    ...gameState,
    grid: newGrid,
    status: newStatus
  };
};

// Cheat function: Thêm 1 số vào vị trí ngẫu nhiên
export const addValueToRandomPosition = (gameState: GameState, valueToAdd: CellValue): GameState => {
  const emptyPositions = getEmptyPositions(gameState.grid);

  if (emptyPositions.length === 0) {
    return gameState; // Không có chỗ trống
  }

  const randomIndex = Math.floor(Math.random() * emptyPositions.length);
  const { row, col } = emptyPositions[randomIndex];

  const newGrid = gameState.grid.map((gridRow, rowIndex) =>
    gridRow.map((cell, colIndex) => {
      if (rowIndex === row && colIndex === col) {
        return {
          ...cell,
          value: valueToAdd,
          isNew: true
        };
      }
      return { ...cell, isNew: false };
    })
  );

  // Kiểm tra điều kiện thắng
  const won = newGrid.some((row: Cell[]) =>
    row.some((cell: Cell) => cell.value === DEFAULT_CONFIG.winValue)
  );

  // Kiểm tra điều kiện thua
  const hasEmptySpaces = getEmptyPositions(newGrid).length > 0;
  const canMakeMove = canMove(newGrid);
  const newStatus = won && gameState.status === GameStatus.PLAYING ? GameStatus.WON :
                   (!hasEmptySpaces && !canMakeMove) ? GameStatus.LOST : gameState.status;

  return {
    ...gameState,
    grid: newGrid,
    status: newStatus
  };
};

// Cheat function: Fill tất cả ô trống với giá trị cụ thể
export const fillEmptyWithValue = (gameState: GameState, valueToAdd: CellValue): GameState => {
  const newGrid = gameState.grid.map(row =>
    row.map(cell => {
      if (cell.value === 0) {
        return {
          ...cell,
          value: valueToAdd,
          isNew: true
        };
      }
      return { ...cell, isNew: false };
    })
  );

  // Kiểm tra điều kiện thắng
  const won = newGrid.some((row: Cell[]) =>
    row.some((cell: Cell) => cell.value === DEFAULT_CONFIG.winValue)
  );

  // Sau khi fill, chắc chắn không còn ô trống và không thể di chuyển
  const newStatus = won && gameState.status === GameStatus.PLAYING ? GameStatus.WON : GameStatus.LOST;

  return {
    ...gameState,
    grid: newGrid,
    status: newStatus
  };
};
