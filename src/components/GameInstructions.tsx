import React, { useState } from 'react';
import './GameInstructions.css';

const GameInstructions: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="game-instructions">
      <div className="instructions-header" onClick={toggleExpanded}>
        <h3>Cách chơi</h3>
        <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
          ▼
        </span>
      </div>
      
      {isExpanded && (
        <div className="instructions-content">
          <div className="instruction-section">
            <h4>🎯 Mục tiêu</h4>
            <p>Kết hợp các ô số để tạo ra ô <strong>2048</strong>!</p>
          </div>

          <div className="instruction-section">
            <h4>🎮 Điều khiển</h4>
            <div className="controls-grid">
              <div className="control-item">
                <div className="control-icon">⌨️</div>
                <div className="control-text">
                  <strong>Bàn phím:</strong><br />
                  Phím mũi tên hoặc WASD
                </div>
              </div>
              <div className="control-item">
                <div className="control-icon">👆</div>
                <div className="control-text">
                  <strong>Cảm ứng:</strong><br />
                  Vuốt theo hướng muốn di chuyển
                </div>
              </div>
              <div className="control-item">
                <div className="control-icon">🖱️</div>
                <div className="control-text">
                  <strong>Chuột:</strong><br />
                  Kéo thả theo hướng muốn di chuyển
                </div>
              </div>
            </div>
          </div>

          <div className="instruction-section">
            <h4>📋 Luật chơi</h4>
            <ul>
              <li>Mỗi lần di chuyển, tất cả các ô sẽ trượt theo hướng đó</li>
              <li>Hai ô có cùng số sẽ <strong>hợp nhất</strong> thành một ô có giá trị gấp đôi</li>
              <li>Sau mỗi nước đi, một ô mới (2 hoặc 4) sẽ xuất hiện ngẫu nhiên</li>
              <li>Game kết thúc khi không còn nước đi hợp lệ</li>
            </ul>
          </div>

          <div className="instruction-section">
            <h4>💡 Mẹo chơi</h4>
            <ul>
              <li>Giữ ô có giá trị cao nhất ở một góc</li>
              <li>Xây dựng chuỗi số tăng dần về phía góc đó</li>
              <li>Tránh di chuyển ô có giá trị cao ra khỏi góc</li>
              <li>Sử dụng tính năng <strong>Hoàn tác</strong> một cách khôn ngoan</li>
            </ul>
          </div>

          <div className="instruction-section">
            <h4>🏆 Điểm số</h4>
            <p>
              Điểm được tính bằng tổng giá trị của các ô được hợp nhất. 
              Ví dụ: hợp nhất hai ô 16 sẽ được <strong>32 điểm</strong>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameInstructions;
