import React, { useState } from 'react';
import { GameState, CellValue } from '../types/game';
import './CheatPanel.css';

interface CheatPanelProps {
  gameState: GameState;
  onRemoveValue: (value: CellValue) => void;
  onAddValueRandom: (value: CellValue) => void;
  onFillEmpty: (value: CellValue) => void;
  isVisible: boolean;
  onToggle: () => void;
}

const CheatPanel: React.FC<CheatPanelProps> = ({
  gameState,
  onRemoveValue,
  onAddValueRandom,
  onFillEmpty,
  isVisible,
  onToggle
}) => {
  const [mode, setMode] = useState<'remove' | 'add' | 'fill'>('remove');
  const cheatValues: CellValue[] = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048];

  const getValueCount = (value: CellValue): number => {
    return gameState.grid.flat().filter(cell => cell.value === value).length;
  };

  const getEmptyCount = (): number => {
    return gameState.grid.flat().filter(cell => cell.value === 0).length;
  };

  const handleAction = (value: CellValue) => {
    switch (mode) {
      case 'remove':
        const count = getValueCount(value);
        if (count > 0) {
          onRemoveValue(value);
        }
        break;
      case 'add':
        const emptyCount = getEmptyCount();
        if (emptyCount > 0) {
          onAddValueRandom(value);
        }
        break;
      case 'fill':
        const emptyCountForFill = getEmptyCount();
        if (emptyCountForFill > 0) {
          onFillEmpty(value);
        }
        break;
    }
  };

  return (
    <div className="cheat-panel">
      <button
        className="cheat-toggle"
        onClick={onToggle}
        title="Bật/tắt cheat panel"
      >
        🎮 {isVisible ? 'Ẩn' : 'Cheat'}
      </button>

      {isVisible && (
        <>
          <div className="cheat-backdrop" onClick={onToggle} />
          <div className="cheat-content">
            <div className="cheat-header">
              <h3>🔧 Cheat Panel</h3>
              <p>
                {mode === 'remove' && 'Xóa các số khỏi bảng game'}
                {mode === 'add' && 'Thêm 1 số vào vị trí ngẫu nhiên'}
                {mode === 'fill' && 'Fill tất cả ô trống với số'}
              </p>
            </div>

            <div className="cheat-modes">
              <button
                className={`mode-button ${mode === 'remove' ? 'active' : ''}`}
                onClick={() => setMode('remove')}
              >
                🗑️ Xóa
              </button>
              <button
                className={`mode-button ${mode === 'add' ? 'active' : ''}`}
                onClick={() => setMode('add')}
              >
                ➕ Thêm 1
              </button>
              <button
                className={`mode-button ${mode === 'fill' ? 'active' : ''}`}
                onClick={() => setMode('fill')}
              >
                🔄 Fill All
              </button>
            </div>

            <div className="cheat-buttons">
              {cheatValues.map(value => {
                let count = 0;
                let isDisabled = false;
                let title = '';

                switch (mode) {
                  case 'remove':
                    count = getValueCount(value);
                    isDisabled = count === 0;
                    title = `Xóa tất cả ô số ${value} (${count} ô)`;
                    break;
                  case 'add':
                    count = getEmptyCount();
                    isDisabled = count === 0;
                    title = `Thêm 1 ô số ${value} (${count} ô trống)`;
                    break;
                  case 'fill':
                    count = getEmptyCount();
                    isDisabled = count === 0;
                    title = `Fill ${count} ô trống với số ${value}`;
                    break;
                }

                return (
                  <button
                    key={value}
                    className={`cheat-button ${isDisabled ? 'disabled' : ''}`}
                    onClick={() => handleAction(value)}
                    disabled={isDisabled}
                    title={title}
                  >
                    <span className="cheat-value">{value}</span>
                    <span className="cheat-count">
                      {mode === 'remove' ? `(${getValueCount(value)})` : `(${getEmptyCount()})`}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              className="cheat-close"
              onClick={onToggle}
              title="Đóng cheat panel"
            >
              ✕ Đóng
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CheatPanel;
