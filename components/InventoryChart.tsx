import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, TooltipProps } from 'recharts';
import { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import { WeekData } from '../types';
import { INITIAL_INVENTORY, TOTAL_WEEKS } from '../constants';

interface InventoryChartProps {
  data: WeekData[];
}

const CustomTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-700/80 backdrop-blur-sm border border-slate-600 p-3 rounded-lg shadow-lg text-white">
          <p className="label font-bold text-indigo-300">{`Week ${label}`}</p>
          <p className="text-sm text-green-300">{`Inventory: ${payload[0].value?.toLocaleString()} units`}</p>
        </div>
      );
    }
    return null;
};

const InventoryChart: React.FC<InventoryChartProps> = ({ data }) => {
  // Add an initial data point for week 0 to show the starting inventory level.
  const chartData = [{ week: 0, inventory: INITIAL_INVENTORY }, ...data];

  return (
    <div>
        <h3 className="text-xl font-semibold text-white mb-4">Inventory Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis 
              dataKey="week" 
              stroke="#94a3b8" 
              domain={[0, TOTAL_WEEKS]} 
              ticks={[0, 3, 6, 9, 12, 15]} 
              type="number"
            />
            <YAxis 
              stroke="#94a3b8" 
              domain={[0, INITIAL_INVENTORY]} 
              label={{ value: 'Units', angle: -90, position: 'insideLeft', fill: '#94a3b8', style: {textAnchor: 'middle'} }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="inventory" 
              name="Remaining Inventory" 
              stroke="#22c55e" 
              strokeWidth={2} 
              dot={{ r: 4, fill: '#22c55e' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
    </div>
  );
};

export default InventoryChart;
