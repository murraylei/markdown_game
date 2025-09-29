import React from 'react';
import { GameMode, WeekData } from '../types';
import SubmitButton from './SubmitButton';

interface GameSummaryProps {
  finalRevenue: number;
  data: WeekData[];
  onPlayAgain: () => void;
  mode: GameMode;
  teamName: string;
  salvageValue: number;
  remainingInventory: number;
}

const GameSummary: React.FC<GameSummaryProps> = ({ finalRevenue, data, onPlayAgain, mode, teamName, salvageValue, remainingInventory }) => {
  const totalSales = data.reduce((sum, week) => sum + week.sales, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center p-4 z-50">
      <div className="bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-700 w-full max-w-3xl max-h-[90vh] flex flex-col">
        <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500 mb-2">
          Simulation Complete!
        </h2>
        {mode === GameMode.GAME && <p className="text-center text-slate-300 text-lg mb-4">Team: {teamName}</p>}
        
        <div className="grid grid-cols-2 gap-4 text-center mb-6">
            <div className="bg-slate-900/50 p-4 rounded-lg">
                <p className="text-slate-400 text-sm">Final Revenue</p>
                <p className="text-2xl font-bold text-green-400">${finalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
             <div className="bg-slate-900/50 p-4 rounded-lg">
                <p className="text-slate-400 text-sm">Total Units Sold</p>
                <p className="text-2xl font-bold text-sky-400">{totalSales.toLocaleString()}</p>
            </div>
        </div>

        <div className="flex-grow overflow-y-auto bg-slate-900/50 p-4 rounded-lg border border-slate-700 mb-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-200">Weekly Breakdown</h3>
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase">
              <tr>
                <th className="py-2 px-3">Week</th>
                <th className="py-2 px-3">Price</th>
                <th className="py-2 px-3">Demand</th>
                <th className="py-2 px-3">Sales</th>
                <th className="py-2 px-3 text-right">Ending Inv</th>
                <th className="py-2 px-3 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              {data.map(d => (
                <tr key={d.week} className="border-b border-slate-700 last:border-0">
                  <td className="py-2 px-3">{d.week}</td>
                  <td className="py-2 px-3">${d.price}</td>
                  <td className="py-2 px-3">{d.demand.toLocaleString()}</td>
                  <td className="py-2 px-3">{d.sales.toLocaleString()}</td>
                  <td className="py-2 px-3 text-right">{d.inventory.toLocaleString()}</td>
                  <td className="py-2 px-3 text-right">${d.revenue.toLocaleString(undefined, { minimumFractionDigits: 2})}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={onPlayAgain}
            className="w-full sm:w-1/2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
          >
            Play Again
          </button>
          {mode === GameMode.GAME && (
            <SubmitButton 
              teamName={teamName}
              finalRevenue={finalRevenue}
              totalSales={totalSales}
              remainingInventory={remainingInventory}
              salvageValue={salvageValue}
              weeklyData={data}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default GameSummary;