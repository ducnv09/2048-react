import React from 'react';
import { Grid } from '../types/game';
import { getGameProgress, calculateMaxTile } from '../utils/gameLogic';
import './GameProgress.css';

interface GameProgressProps {
  grid: Grid;
  score: number;
}

const GameProgress: React.FC<GameProgressProps> = ({ grid, score }) => {
  const progress = getGameProgress(grid);
  const maxTile = calculateMaxTile(grid);
  
  const getProgressColor = (progress: number): string => {
    if (progress < 25) return '#f67c5f'; // Red-orange
    if (progress < 50) return '#f2b179'; // Orange
    if (progress < 75) return '#edcf72'; // Yellow
    if (progress < 90) return '#edcc61'; // Gold
    return '#edc22e'; // Bright gold
  };

  const getNextTarget = (maxTile: number): number => {
    if (maxTile < 2) return 2;
    if (maxTile < 4) return 4;
    if (maxTile < 8) return 8;
    if (maxTile < 16) return 16;
    if (maxTile < 32) return 32;
    if (maxTile < 64) return 64;
    if (maxTile < 128) return 128;
    if (maxTile < 256) return 256;
    if (maxTile < 512) return 512;
    if (maxTile < 1024) return 1024;
    if (maxTile < 2048) return 2048;
    if (maxTile < 4096) return 4096;
    return 8192;
  };

  const nextTarget = getNextTarget(maxTile);
  const progressColor = getProgressColor(progress);

  return (
    <div className="game-progress">
      <div className="progress-header">
        <div className="progress-info">
          <span className="current-max">Cao nhất: <strong>{maxTile}</strong></span>
          <span className="next-target">Mục tiêu: <strong>{nextTarget}</strong></span>
        </div>
        <div className="progress-percentage">
          {progress.toFixed(1)}%
        </div>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ 
            width: `${Math.min(progress, 100)}%`,
            backgroundColor: progressColor
          }}
        >
          <div className="progress-shine"></div>
        </div>
      </div>
      
      <div className="progress-milestones">
        {[2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048].map((milestone) => {
          const milestoneProgress = (Math.log2(milestone) / Math.log2(2048)) * 100;
          const isReached = maxTile >= milestone;
          
          return (
            <div
              key={milestone}
              className={`milestone ${isReached ? 'reached' : ''}`}
              style={{ left: `${milestoneProgress}%` }}
              title={`${milestone}${isReached ? ' ✓' : ''}`}
            >
              <div className="milestone-dot"></div>
              <div className="milestone-label">{milestone}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GameProgress;
