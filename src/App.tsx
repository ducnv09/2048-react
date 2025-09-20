import { useState, useEffect, useCallback } from 'react';
import { GameState, GameStatus, Direction, DEFAULT_CONFIG, CellValue } from './types/game';
import { initializeGame, makeMove, continueGame, resetGame, removeValueFromGrid, addValueToRandomPosition, fillEmptyWithValue } from './utils/gameLogic';
import { storageService } from './services/storageService';
import { useInputHandler } from './hooks/useInputHandler';
import { useGameHistory } from './hooks/useGameHistory';
import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import GameOverModal from './components/GameOverModal';
import GameInstructions from './components/GameInstructions';
import GameProgress from './components/GameProgress';
import CheatPanel from './components/CheatPanel';
import './App.css';

function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    // Try to load saved game state
    const savedState = storageService.loadGameState();
    if (savedState) {
      return {
        ...savedState,
        bestScore: Math.max(savedState.bestScore, storageService.loadBestScore())
      };
    }

    // Initialize new game with best score from storage
    const newGame = initializeGame(DEFAULT_CONFIG.gridSize);
    return {
      ...newGame,
      bestScore: storageService.loadBestScore()
    };
  });

  // Initialize game history hook
  const gameHistory = useGameHistory(storageService.loadGameHistory());

  // Cheat panel state
  const [isCheatPanelVisible, setIsCheatPanelVisible] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);

  // Save game state whenever it changes
  useEffect(() => {
    storageService.saveGameState(gameState);

    // Update best score if needed
    if (gameState.score > gameState.bestScore) {
      const newBestScore = gameState.score;
      setGameState(prev => ({ ...prev, bestScore: newBestScore }));
      storageService.saveBestScore(newBestScore);
      setIsNewBest(true);
    }
  }, [gameState]);

  // Show modal when game ends
  useEffect(() => {
    if (gameState.status === GameStatus.WON || gameState.status === GameStatus.LOST) {
      setIsModalVisible(true);
    }
  }, [gameState.status]);

  // Handle move
  const handleMove = useCallback((direction: Direction) => {
    if (gameState.status !== GameStatus.PLAYING && gameState.status !== GameStatus.CONTINUE) {
      return;
    }

    // Save current state to history before making move
    gameHistory.saveSnapshot(gameState);

    const newGameState = makeMove(gameState, direction);
    setGameState(newGameState);

    // Reset undo count if move was successful
    if (newGameState.moveCount > gameState.moveCount) {
      gameHistory.resetUndoCount();
    }
  }, [gameState, gameHistory]);

  // Handle new game
  const handleNewGame = useCallback(() => {
    const newGame = resetGame(gameState.gridSize);
    setGameState({
      ...newGame,
      bestScore: gameState.bestScore
    });
    gameHistory.clearHistory();
    setIsModalVisible(false);
    setIsNewBest(false);
  }, [gameState.bestScore, gameState.gridSize, gameHistory]);

  // Handle continue after winning
  const handleContinue = useCallback(() => {
    const continuedGame = continueGame(gameState);
    setGameState(continuedGame);
    setIsModalVisible(false);
  }, [gameState]);

  // Handle undo
  const handleUndo = useCallback(() => {
    if (!gameHistory.canUndo || !gameState.canUndo) {
      return;
    }

    const lastSnapshot = gameHistory.undo();
    if (lastSnapshot) {
      setGameState(prev => ({
        ...prev,
        grid: lastSnapshot.grid,
        score: lastSnapshot.score,
        status: lastSnapshot.status,
        moveCount: lastSnapshot.moveCount,
        canUndo: false
      }));
    }
  }, [gameHistory, gameState.canUndo]);

  // Close modal
  const handleCloseModal = useCallback(() => {
    setIsModalVisible(false);
  }, []);

  // Handle cheat: remove specific value from grid
  const handleRemoveValue = useCallback((value: CellValue) => {
    const newGameState = removeValueFromGrid(gameState, value);
    setGameState(newGameState);

    // Save the modified state
    storageService.saveGameState(newGameState);
  }, [gameState]);

  // Handle cheat: add random value
  const handleAddValueRandom = useCallback((value: CellValue) => {
    const newGameState = addValueToRandomPosition(gameState, value);
    setGameState(newGameState);

    // Save the modified state
    storageService.saveGameState(newGameState);
  }, [gameState]);

  // Handle cheat: fill empty with value
  const handleFillEmpty = useCallback((value: CellValue) => {
    const newGameState = fillEmptyWithValue(gameState, value);
    setGameState(newGameState);

    // Save the modified state
    storageService.saveGameState(newGameState);
  }, [gameState]);

  // Toggle cheat panel visibility
  const handleToggleCheatPanel = useCallback(() => {
    setIsCheatPanelVisible(prev => !prev);
  }, []);

  // Determine if game is active for input handling
  const isGameActive = gameState.status === GameStatus.PLAYING || gameState.status === GameStatus.CONTINUE;

  // Set up input handlers
  const inputHandlers = useInputHandler({
    onMove: handleMove,
    isGameActive
  });

  return (
    <div className="App">
      <div className="game-container">
        <header className="game-header">
          <h1 className="game-title">2048</h1>
          <p className="game-subtitle">
            Kết hợp các số để đạt được ô <strong>2048</strong>!
          </p>
        </header>

        <ScoreBoard
          score={gameState.score}
          bestScore={gameState.bestScore}
          moveCount={gameState.moveCount}
          onNewGame={handleNewGame}
          onUndo={handleUndo}
          canUndo={gameState.canUndo && gameHistory.canUndo}
          undoCount={gameHistory.undoCount}
          maxUndoCount={DEFAULT_CONFIG.maxUndoCount}
        />

        <GameProgress
          grid={gameState.grid}
          score={gameState.score}
        />

        <div
          className="game-board-container"
          onMouseDown={inputHandlers.onMouseDown}
          onMouseUp={inputHandlers.onMouseUp}
          onMouseLeave={inputHandlers.onMouseLeave}
        >
          <GameBoard
            grid={gameState.grid}
            size={gameState.gridSize}
          />
        </div>

        <GameInstructions />

        <CheatPanel
          gameState={gameState}
          onRemoveValue={handleRemoveValue}
          onAddValueRandom={handleAddValueRandom}
          onFillEmpty={handleFillEmpty}
          isVisible={isCheatPanelVisible}
          onToggle={handleToggleCheatPanel}
        />

        <GameOverModal
          status={gameState.status}
          score={gameState.score}
          bestScore={gameState.bestScore}
          isNewBest={isNewBest}
          onNewGame={handleNewGame}
          onContinue={gameState.status === GameStatus.WON ? handleContinue : undefined}
          onClose={handleCloseModal}
          isVisible={isModalVisible}
        />
      </div>
    </div>
  );
}

export default App;
