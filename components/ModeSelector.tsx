
import React, { useState } from 'react';
import { GameMode } from '../types';

interface ModeSelectorProps {
  onGameStart: (mode: GameMode, teamName: string) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onGameStart }) => {
  const [selectedMode, setSelectedMode] = useState<GameMode>(GameMode.TRY);
  const [teamName, setTeamName] = useState('');
  const [error, setError] = useState('');

  const handleStart = () => {
    if (selectedMode === GameMode.GAME && !teamName.trim()) {
      setError('Team Name is required for Game Mode.');
      return;
    }
    setError('');
    onGameStart(selectedMode, teamName.trim());
  };

  return (
    <div className="max-w-md mx-auto bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-lg p-8 border border-slate-700">
      <h2 className="text-2xl font-bold text-center text-white mb-2">Choose Your Mode</h2>
      <p className="text-center text-slate-400 mb-6">Select how you want to play.</p>
      
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setSelectedMode(GameMode.TRY)}
          className={`w-1/2 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
            selectedMode === GameMode.TRY
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          Try Mode
        </button>
        <button
          onClick={() => setSelectedMode(GameMode.GAME)}
          className={`w-1/2 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
            selectedMode === GameMode.GAME
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          Game Mode
        </button>
      </div>

      {selectedMode === GameMode.GAME && (
        <div className="mb-4">
          <label htmlFor="teamName" className="block text-sm font-medium text-slate-300 mb-2">
            Team Name
          </label>
          <input
            type="text"
            id="teamName"
            value={teamName}
            onChange={(e) => {
              setTeamName(e.target.value);
              if (error) setError('');
            }}
            className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="Enter your team name"
          />
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      )}

      <button
        onClick={handleStart}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 shadow-lg"
      >
        Start Simulation
      </button>
    </div>
  );
};

export default ModeSelector;
