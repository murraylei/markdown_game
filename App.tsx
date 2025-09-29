
import React, { useState, useCallback } from 'react';
import { GameMode } from './types';
import ModeSelector from './components/ModeSelector';
import GameDashboard from './components/GameDashboard';

const App: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [teamName, setTeamName] = useState<string>('');
  const [gameId, setGameId] = useState<number>(1);

  const handleGameStart = useCallback((mode: GameMode, name: string) => {
    setGameMode(mode);
    setTeamName(name);
  }, []);

  const handleRestart = useCallback(() => {
    setGameMode(null);
    setTeamName('');
    setGameId(prevId => prevId + 1);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            Fashion Pricing Strategist
          </h1>
          <p className="text-slate-400 mt-2">Maximize your revenue over a 15-week season.</p>
        </header>
        <main>
          {!gameMode ? (
            <ModeSelector onGameStart={handleGameStart} />
          ) : (
            <GameDashboard
              key={gameId}
              mode={gameMode}
              teamName={teamName}
              onRestart={handleRestart}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
