import React from 'react';
import './index.css';
import { useGameLogic } from './hooks/useGameLogic';
import Home from './pages/Home';
import Game from './pages/Game';
import Result from './pages/Result';

function App() {
  const {
    gameState,
    playerId,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    score,
    passThreshold,
    loading,
    error,
    startGame,
    handleAnswer,
    restartGame
  } = useGameLogic();

  return (
    <div className="app-container">
      <div className="crt-overlay"></div>
      <div style={{ padding: '20px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', textShadow: '4px 4px #000' }}>PIXEL QUIZ</h1>

        {gameState === 'lobby' && (
          <Home onStart={startGame} loading={loading} error={error} />
        )}

        {gameState === 'playing' && (
          <Game
            question={currentQuestion}
            currentRawIndex={currentQuestionIndex}
            totalQuestions={totalQuestions}
            onAnswer={handleAnswer}
          />
        )}

        {gameState === 'result' && (
          <Result
            score={score}
            total={totalQuestions}
            passThreshold={passThreshold}
            playerId={playerId}
            onRestart={restartGame}
          />
        )}
      </div>
    </div>
  );
}

export default App;
