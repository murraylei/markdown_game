import React, { useState, useCallback, useMemo } from 'react';
import { GameMode, WeekData } from '../types';
import { INITIAL_INVENTORY, TOTAL_WEEKS, PRICES, SALVAGE_PRICE } from '../constants';
import MetricsCard from './MetricsCard';
import PriceControls from './PriceControls';
import ResultsChart from './ResultsChart';
import InventoryChart from './InventoryChart';
import GameSummary from './GameSummary';
import { CalendarIcon, InventoryIcon, RevenueIcon, PriceTagIcon } from './icons';

interface GameDashboardProps {
  mode: GameMode;
  teamName: string;
  onRestart: () => void;
}

const GameDashboard: React.FC<GameDashboardProps> = ({ mode, teamName, onRestart }) => {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [currentPrice, setCurrentPrice] = useState(PRICES.FULL);
  const [nextPrice, setNextPrice] = useState(PRICES.FULL);
  const [cumulativeRevenue, setCumulativeRevenue] = useState(0);
  const [weeklyData, setWeeklyData] = useState<WeekData[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [finalRevenue, setFinalRevenue] = useState(0);

  const generateDemand = (price: number): number => {
    let min, max;
    switch (price) {
      case PRICES.FULL:
        min = 60; max = 120; break;
      case PRICES.DISCOUNT_10:
        min = 75; max = 150; break;
      case PRICES.DISCOUNT_20:
        min = 100; max = 210; break;
      case PRICES.DISCOUNT_40:
        min = 160; max = 280; break;
      default:
        min = 50; max = 100; // Fallback
    }
    // Generate a random number within the range [min, max]
    const demand = min + Math.random() * (max - min);
    return Math.round(demand);
  };

  const advanceWeek = useCallback(() => {
    if (isGameOver) return;

    // --- Process Current Week ---
    const demand = generateDemand(currentPrice);
    const sales = Math.min(demand, inventory);
    const revenueThisWeek = sales * currentPrice;
    const newInventory = inventory - sales;
    const newCumulativeRevenue = cumulativeRevenue + revenueThisWeek;

    const newWeekDataEntry: WeekData = {
      week: currentWeek,
      price: currentPrice,
      demand,
      sales,
      revenue: revenueThisWeek,
      inventory: newInventory
    };
    
    let updatedWeeklyData = [...weeklyData, newWeekDataEntry];

    // --- Check for End-of-Game or Fast-Forward Conditions ---
    const shouldFastForward = (nextPrice === PRICES.DISCOUNT_40 || newInventory <= 0) && currentWeek < TOTAL_WEEKS;

    if (shouldFastForward) {
        let week = currentWeek + 1;
        let tempInventory = newInventory;
        let tempCumulativeRevenue = newCumulativeRevenue;
        
        // Price is locked for all remaining weeks
        const fastForwardPrice = newInventory <= 0 ? currentPrice : nextPrice;

        while (week <= TOTAL_WEEKS) {
            const ffDemand = generateDemand(fastForwardPrice);
            const ffSales = Math.min(ffDemand, tempInventory); // Will be 0 if tempInventory is 0
            const ffRevenue = ffSales * fastForwardPrice;
            tempInventory -= ffSales;
            tempCumulativeRevenue += ffRevenue;

            updatedWeeklyData.push({
                week,
                price: fastForwardPrice,
                demand: ffDemand,
                sales: ffSales,
                revenue: ffRevenue,
                inventory: tempInventory,
            });
            week++;
        }
        
        setWeeklyData(updatedWeeklyData);
        setInventory(tempInventory);
        setCumulativeRevenue(tempCumulativeRevenue);
        
        const salvageValue = tempInventory * SALVAGE_PRICE;
        setFinalRevenue(tempCumulativeRevenue + salvageValue);
        setIsGameOver(true);
        // Update week display to show the end
        setCurrentWeek(TOTAL_WEEKS);
    } else if (currentWeek >= TOTAL_WEEKS) {
        // --- Standard Game End (Reached Week 15) ---
        setWeeklyData(updatedWeeklyData);
        setInventory(newInventory);
        setCumulativeRevenue(newCumulativeRevenue);
        
        const salvageValue = newInventory * SALVAGE_PRICE;
        setFinalRevenue(newCumulativeRevenue + salvageValue);
        setIsGameOver(true);
    } else {
        // --- Standard Week Progression ---
        setWeeklyData(updatedWeeklyData);
        setInventory(newInventory);
        setCumulativeRevenue(newCumulativeRevenue);
        setCurrentWeek(prev => prev + 1);
        setCurrentPrice(nextPrice);
    }
  }, [currentWeek, inventory, currentPrice, nextPrice, cumulativeRevenue, isGameOver, weeklyData]);


  const handleSetNextPrice = (price: number) => {
    if (price <= currentPrice) {
      setNextPrice(price);
    }
  };

  const memoizedSalesChart = useMemo(() => <ResultsChart data={weeklyData} />, [weeklyData]);
  const memoizedInventoryChart = useMemo(() => <InventoryChart data={weeklyData} />, [weeklyData]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard title="Week" value={`${isGameOver ? TOTAL_WEEKS : currentWeek} / ${TOTAL_WEEKS}`} icon={<CalendarIcon className="w-8 h-8 text-indigo-400" />} />
        <MetricsCard title="Inventory" value={inventory.toLocaleString()} icon={<InventoryIcon className="w-8 h-8 text-green-400" />} />
        <MetricsCard title="Current Price" value={`$${currentPrice.toFixed(2)}`} icon={<PriceTagIcon className="w-8 h-8 text-amber-400" />} />
        <MetricsCard title="Total Revenue" value={`$${cumulativeRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} icon={<RevenueIcon className="w-8 h-8 text-sky-400" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-slate-800/50 p-6 rounded-xl border border-slate-700 space-y-4">
            <h3 className="text-xl font-semibold text-white">Decision Center</h3>
            {currentWeek > 1 && (
                <PriceControls currentPrice={currentPrice} selectedPrice={nextPrice} onSelectPrice={handleSetNextPrice} />
            )}
            {currentWeek === 1 && (
                <p className="text-slate-400">Price is locked at ${PRICES.FULL} for the first week.</p>
            )}
            <button
                onClick={advanceWeek}
                disabled={isGameOver}
                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
                {isGameOver ? 'Simulation Finished' : 'Advance to Next Week'}
            </button>
            <button
                onClick={onRestart}
                className="w-full bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 hover:bg-slate-700"
            >
                Restart Game
            </button>
        </div>
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="text-xl font-semibold text-white mb-4">Weekly Performance</h3>
                {memoizedSalesChart}
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                {memoizedInventoryChart}
            </div>
        </div>
      </div>
      
      {isGameOver && (
        <GameSummary 
          finalRevenue={finalRevenue} 
          data={weeklyData} 
          onPlayAgain={onRestart}
          mode={mode}
          teamName={teamName}
          salvageValue={inventory * SALVAGE_PRICE}
          remainingInventory={inventory}
        />
      )}
    </div>
  );
};

export default GameDashboard;