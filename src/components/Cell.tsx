import React from 'react';
import { Cell as CellType } from '../types/game';
import './Cell.css';

interface CellProps {
  cell: CellType;
  size: number;
  position: { row: number; col: number };
}

const Cell: React.FC<CellProps> = ({ cell, size, position }) => {
  const getCellClass = () => {
    const classes = ['cell'];
    
    if (cell.value > 0) {
      classes.push(`cell-${cell.value}`);
    } else {
      classes.push('cell-empty');
    }
    
    if (cell.isNew) {
      classes.push('cell-new');
    }
    
    if (cell.isMerged) {
      classes.push('cell-merged');
    }
    
    return classes.join(' ');
  };

  const getCellStyle = () => {
    const cellSize = `calc((100% - ${(size + 1) * 10}px) / ${size})`;
    const left = `calc(${position.col} * (${cellSize} + 10px) + 10px)`;
    const top = `calc(${position.row} * (${cellSize} + 10px) + 10px)`;
    
    return {
      width: cellSize,
      height: cellSize,
      left,
      top,
      position: 'absolute' as const,
    };
  };

  const formatValue = (value: number): string => {
    if (value === 0) return '';
    if (value >= 1000) {
      return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
    }
    return value.toString();
  };

  return (
    <div 
      className={getCellClass()} 
      style={getCellStyle()}
      data-value={cell.value}
    >
      {cell.value > 0 && (
        <span className="cell-value">
          {formatValue(cell.value)}
        </span>
      )}
    </div>
  );
};

export default Cell;
