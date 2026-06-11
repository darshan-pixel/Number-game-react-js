
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [secretNumber, setSecretNumber] = useState(null);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [guessHistory, setGuessHistory] = useState([]);

  // Initialize game
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setMessage('');
    setAttempts(0);
    setGameOver(false);
    setGameWon(false);
    setGuessHistory([]);
  };

  const handleGuess = (e) => {
    e.preventDefault();
    
    if (!guess || gameWon) return;

    const userGuess = parseInt(guess);

    if (userGuess < 1 || userGuess > 100) {
      setMessage('Please enter a number between 1 and 100!');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setGuessHistory([...guessHistory, userGuess]);

    if (userGuess === secretNumber) {
      setMessage(`🎉 You won! The number was ${secretNumber}!`);
      setGameWon(true);
      setGuess('');
    } else if (userGuess < secretNumber) {
      setMessage(`📈 Too low! Try a higher number.`);
      setGuess('');
    } else {
      setMessage(`📉 Too high! Try a lower number.`);
      setGuess('');
    }

    if (newAttempts >= 10 && userGuess !== secretNumber) {
      setMessage(`💔 Game Over! The number was ${secretNumber}. You took ${newAttempts} attempts.`);
      setGameOver(true);
      setGuess('');
    }
  };

  return (
    <div className="container">
      <div className="game-card">
        <h1>🎯 Number Guessing Game</h1>
        <p className="subtitle">Guess a number between 1 and 100</p>

        {!gameWon && !gameOver ? (
          <form onSubmit={handleGuess} className="form">
            <div className="input-group">
              <input
                type="number"
                min="1"
                max="100"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Enter your guess..."
                className="input-field"
                autoFocus
              />
              <button type="submit" className="guess-btn">
                Guess
              </button>
            </div>
          </form>
        ) : null}

        {message && (
          <div className={`message ${gameWon ? 'win' : gameOver ? 'lose' : 'feedback'}`}>
            {message}
          </div>
        )}

        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Attempts:</span>
            <span className="stat-value">{attempts}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Remaining:</span>
            <span className="stat-value">{Math.max(0, 10 - attempts)}</span>
          </div>
        </div>

        {guessHistory.length > 0 && (
          <div className="history">
            <h3>Previous Guesses:</h3>
            <div className="guess-list">
              {guessHistory.map((g, idx) => (
                <span key={idx} className="guess-tag">
                  {g}
                </span>
              ))}
            </div>
          </div>
        )}

        <button onClick={startNewGame} className="restart-btn">
          {gameWon || gameOver ? 'Play Again' : 'New Game'}
        </button>
      </div>
    </div>
  );
}

export default App;
