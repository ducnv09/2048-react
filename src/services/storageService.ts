// Service để quản lý localStorage cho game 2048
import { GameState, GameSnapshot, StorageData, STORAGE_KEYS } from '../types/game';

class StorageService {
  private isStorageAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  private safeGetItem(key: string): string | null {
    if (!this.isStorageAvailable()) return null;
    
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn(`Không thể đọc từ localStorage với key: ${key}`, error);
      return null;
    }
  }

  private safeSetItem(key: string, value: string): boolean {
    if (!this.isStorageAvailable()) return false;
    
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(`Không thể ghi vào localStorage với key: ${key}`, error);
      return false;
    }
  }

  private safeRemoveItem(key: string): boolean {
    if (!this.isStorageAvailable()) return false;
    
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn(`Không thể xóa từ localStorage với key: ${key}`, error);
      return false;
    }
  }

  // Lưu game state
  saveGameState(gameState: GameState): boolean {
    try {
      const data = JSON.stringify(gameState);
      return this.safeSetItem(STORAGE_KEYS.GAME_STATE, data);
    } catch (error) {
      console.error('Lỗi khi lưu game state:', error);
      return false;
    }
  }

  // Load game state
  loadGameState(): GameState | null {
    try {
      const data = this.safeGetItem(STORAGE_KEYS.GAME_STATE);
      if (!data) return null;
      
      const gameState = JSON.parse(data) as GameState;
      
      // Validate game state structure
      if (this.isValidGameState(gameState)) {
        return gameState;
      } else {
        console.warn('Game state không hợp lệ, xóa dữ liệu cũ');
        this.clearGameState();
        return null;
      }
    } catch (error) {
      console.error('Lỗi khi load game state:', error);
      this.clearGameState();
      return null;
    }
  }

  // Xóa game state
  clearGameState(): boolean {
    return this.safeRemoveItem(STORAGE_KEYS.GAME_STATE);
  }

  // Lưu best score
  saveBestScore(score: number): boolean {
    try {
      return this.safeSetItem(STORAGE_KEYS.BEST_SCORE, score.toString());
    } catch (error) {
      console.error('Lỗi khi lưu best score:', error);
      return false;
    }
  }

  // Load best score
  loadBestScore(): number {
    try {
      const data = this.safeGetItem(STORAGE_KEYS.BEST_SCORE);
      if (!data) return 0;
      
      const score = parseInt(data, 10);
      return isNaN(score) ? 0 : score;
    } catch (error) {
      console.error('Lỗi khi load best score:', error);
      return 0;
    }
  }

  // Lưu game history cho undo
  saveGameHistory(history: GameSnapshot[]): boolean {
    try {
      // Giới hạn history để tránh localStorage quá lớn
      const limitedHistory = history.slice(-10); // Chỉ giữ 10 bước gần nhất
      const data = JSON.stringify(limitedHistory);
      return this.safeSetItem(STORAGE_KEYS.GAME_HISTORY, data);
    } catch (error) {
      console.error('Lỗi khi lưu game history:', error);
      return false;
    }
  }

  // Load game history
  loadGameHistory(): GameSnapshot[] {
    try {
      const data = this.safeGetItem(STORAGE_KEYS.GAME_HISTORY);
      if (!data) return [];
      
      const history = JSON.parse(data) as GameSnapshot[];
      return Array.isArray(history) ? history : [];
    } catch (error) {
      console.error('Lỗi khi load game history:', error);
      return [];
    }
  }

  // Xóa game history
  clearGameHistory(): boolean {
    return this.safeRemoveItem(STORAGE_KEYS.GAME_HISTORY);
  }

  // Load tất cả dữ liệu
  loadAllData(): StorageData {
    return {
      gameState: this.loadGameState() || undefined,
      bestScore: this.loadBestScore(),
      gameHistory: this.loadGameHistory()
    };
  }

  // Xóa tất cả dữ liệu
  clearAllData(): boolean {
    const results = [
      this.clearGameState(),
      this.safeRemoveItem(STORAGE_KEYS.BEST_SCORE),
      this.clearGameHistory()
    ];
    
    return results.every(result => result);
  }

  // Validate game state structure
  private isValidGameState(gameState: any): gameState is GameState {
    if (!gameState || typeof gameState !== 'object') return false;
    
    const required = ['grid', 'score', 'bestScore', 'status', 'gridSize', 'canUndo', 'moveCount'];
    
    for (const field of required) {
      if (!(field in gameState)) return false;
    }
    
    // Validate grid structure
    if (!Array.isArray(gameState.grid)) return false;
    
    const gridSize = gameState.gridSize;
    if (typeof gridSize !== 'number' || gridSize < 3 || gridSize > 8) return false;
    
    if (gameState.grid.length !== gridSize) return false;
    
    for (const row of gameState.grid) {
      if (!Array.isArray(row) || row.length !== gridSize) return false;
      
      for (const cell of row) {
        if (!cell || typeof cell !== 'object' || typeof cell.value !== 'number' || !cell.id) {
          return false;
        }
      }
    }
    
    return true;
  }

  // Export data để backup
  exportData(): string | null {
    try {
      const allData = this.loadAllData();
      return JSON.stringify(allData, null, 2);
    } catch (error) {
      console.error('Lỗi khi export data:', error);
      return null;
    }
  }

  // Import data từ backup
  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData) as StorageData;
      
      let success = true;
      
      if (data.gameState && this.isValidGameState(data.gameState)) {
        success = success && this.saveGameState(data.gameState);
      }
      
      if (typeof data.bestScore === 'number') {
        success = success && this.saveBestScore(data.bestScore);
      }
      
      if (Array.isArray(data.gameHistory)) {
        success = success && this.saveGameHistory(data.gameHistory);
      }
      
      return success;
    } catch (error) {
      console.error('Lỗi khi import data:', error);
      return false;
    }
  }

  // Kiểm tra dung lượng localStorage đã sử dụng
  getStorageUsage(): { used: number; total: number; percentage: number } {
    if (!this.isStorageAvailable()) {
      return { used: 0, total: 0, percentage: 0 };
    }

    try {
      let used = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length;
        }
      }

      // Ước tính giới hạn localStorage (thường là 5-10MB)
      const total = 5 * 1024 * 1024; // 5MB
      const percentage = (used / total) * 100;

      return { used, total, percentage };
    } catch (error) {
      console.error('Lỗi khi kiểm tra storage usage:', error);
      return { used: 0, total: 0, percentage: 0 };
    }
  }
}

// Export singleton instance
export const storageService = new StorageService();
export default storageService;
