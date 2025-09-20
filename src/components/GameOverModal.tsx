import React from 'react';
import { GameStatus } from '../types/game';
import './GameOverModal.css';

interface GameOverModalProps {
  status: GameStatus;
  score: number;
  bestScore: number;
  isNewBest: boolean;
  onNewGame: () => void;
  onContinue?: () => void;
  onClose: () => void;
  isVisible: boolean;
}

const GameOverModal: React.FC<GameOverModalProps> = ({
  status,
  score,
  bestScore,
  isNewBest,
  onNewGame,
  onContinue,
  onClose,
  isVisible
}) => {
  if (!isVisible || status === GameStatus.PLAYING) {
    return null;
  }

  const getModalContent = () => {
    switch (status) {
      case GameStatus.WON:
        return {
          title: '🎉 Chúc mừng!',
          message: 'Bạn đã đạt được 2048!',
          emoji: '🏆',
          className: 'modal-won'
        };
      case GameStatus.LOST:
        return {
          title: '😔 Game Over',
          message: 'Không còn nước đi nào!',
          emoji: '💔',
          className: 'modal-lost'
        };
      default:
        return {
          title: 'Game',
          message: '',
          emoji: '🎮',
          className: 'modal-default'
        };
    }
  };

  const { title, message, emoji, className } = getModalContent();

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className={`modal-backdrop ${isVisible ? 'visible' : ''}`}
      onClick={handleBackdropClick}
    >
      <div className={`game-modal ${className}`}>
        <div className="modal-header">
          <div className="modal-emoji">{emoji}</div>
          <h2 className="modal-title">{title}</h2>
          <button 
            className="modal-close"
            onClick={onClose}
            aria-label="Đóng"
          >
            ×
          </button>
        </div>

        <div className="modal-content">
          <p className="modal-message">{message}</p>
          
          <div className="modal-scores">
            <div className="modal-score">
              <span className="score-label">Điểm của bạn</span>
              <span className="score-value">{score.toLocaleString()}</span>
            </div>
            
            <div className="modal-score best">
              <span className="score-label">
                Điểm cao nhất
                {isNewBest && <span className="new-best">🆕</span>}
              </span>
              <span className="score-value">{bestScore.toLocaleString()}</span>
            </div>
          </div>

          {isNewBest && (
            <div className="new-record">
              <span className="new-record-text">🎊 Kỷ lục mới! 🎊</span>
            </div>
          )}
        </div>

        <div className="modal-actions">
          {status === GameStatus.WON && onContinue && (
            <button 
              className="modal-button continue-button"
              onClick={onContinue}
            >
              <span className="button-icon">🚀</span>
              <span>Tiếp tục</span>
            </button>
          )}
          
          <button 
            className="modal-button new-game-button"
            onClick={onNewGame}
          >
            <span className="button-icon">🎮</span>
            <span>Game mới</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
