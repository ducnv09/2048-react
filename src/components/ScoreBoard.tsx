import React from 'react';
import './ScoreBoard.css';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
  moveCount: number;
  onNewGame: () => void;
  onUndo: () => void;
  canUndo: boolean;
  undoCount?: number;
  maxUndoCount?: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  bestScore,
  moveCount,
  onNewGame,
  onUndo,
  canUndo,
  undoCount = 0,
  maxUndoCount = 3
}) => {
  const formatScore = (value: number): string => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toString();
  };

  return (
    <div className="score-board">
      <div className="score-section">
        <div className="score-container">
          <div className="score-label">Điểm</div>
          <div className="score-value">{formatScore(score)}</div>
        </div>
        
        <div className="score-container best-score">
          <div className="score-label">Cao nhất</div>
          <div className="score-value">{formatScore(bestScore)}</div>
        </div>
      </div>

      <div className="game-info">
        <div className="move-counter">
          <span className="info-label">Nước đi:</span>
          <span className="info-value">{moveCount}</span>
        </div>
      </div>

      <div className="controls">
        <button 
          className="control-button new-game-button"
          onClick={onNewGame}
          title="Bắt đầu game mới"
        >
          <span className="button-icon">🎮</span>
          <span className="button-text">Game mới</span>
        </button>
        
        <button 
          className={`control-button undo-button ${!canUndo ? 'disabled' : ''}`}
          onClick={onUndo}
          disabled={!canUndo}
          title={canUndo ? `Hoàn tác (còn ${maxUndoCount - undoCount} lần)` : 'Không thể hoàn tác'}
        >
          <span className="button-icon">↶</span>
          <span className="button-text">
            Hoàn tác
            {maxUndoCount > 0 && (
              <span className="undo-count">({maxUndoCount - undoCount})</span>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ScoreBoard;
