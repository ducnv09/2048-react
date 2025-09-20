import React from 'react';
import { Grid } from '../types/game';
import Cell from './Cell';
import './GameBoard.css';

interface GameBoardProps {
  grid: Grid;
  size: number;
}

const GameBoard: React.FC<GameBoardProps> = ({ grid, size }) => {
  const renderGrid = () => {
    const cells = [];
    
    // Render background cells (empty grid)
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        cells.push(
          <div
            key={`bg-${row}-${col}`}
            className="cell-background"
            style={{
              width: `calc((100% - ${(size + 1) * 10}px) / ${size})`,
              height: `calc((100% - ${(size + 1) * 10}px) / ${size})`,
              left: `calc(${col} * (calc((100% - ${(size + 1) * 10}px) / ${size}) + 10px) + 10px)`,
              top: `calc(${row} * (calc((100% - ${(size + 1) * 10}px) / ${size}) + 10px) + 10px)`,
              position: 'absolute',
            }}
          />
        );
      }
    }
    
    // Render actual cells with values
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const cell = grid[row][col];
        if (cell.value > 0) {
          cells.push(
            <Cell
              key={cell.id}
              cell={cell}
              size={size}
              position={{ row, col }}
            />
          );
        }
      }
    }
    
    return cells;
  };

  return (
    <div className={`game-board game-board-${size}x${size}`}>
      <div className="grid-container">
        {renderGrid()}
      </div>
    </div>
  );
};

export default GameBoard;
