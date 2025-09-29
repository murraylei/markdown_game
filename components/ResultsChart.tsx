
import React from 'react';
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, TooltipProps } from 'recharts';
import { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import { WeekData } from '../types';

interface ResultsChartProps {
  data: WeekData[];
}

const CustomTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as WeekData;
      return (
        <div className="bg-slate-700/80 backdrop-blur-sm border border-slate-600 p-4 rounded-lg shadow-lg text-white">
          <p className="label font-bold text-indigo-300">{`Week ${label}`}</p>
          <p className="text-sm">{`Price: $${data.price.toFixed(2)}`}</p>
          <p className="text-sm text-sky-300">{`Sales: ${data.sales.toLocaleString()} units`}</p>
          <p className="text-sm text-green-300">{`Revenue: $${data.revenue.toLocaleString(undefined, {minimumFractionDigits: 2})}`}</p>
          <p className="text-sm text-amber-300">{`Demand: ${data.demand.toLocaleString()} units`}</p>
        </div>
      );
    }
  
    return null;
  };
  

const ResultsChart: React.FC<ResultsChartProps> = ({ data }) => {
  if (data.length === 0) {
    return <div className="flex items-center justify-center h-full text-slate-500">No data yet. Advance to the next week to see results.</div>
  }
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
        <XAxis dataKey="week" stroke="#94a3b8" />
        <YAxis yAxisId="left" label={{ value: 'Units Sold', angle: -90, position: 'insideLeft', fill: '#7dd3fc', style: {textAnchor: 'middle'} }} stroke="#7dd3fc" />
        <YAxis yAxisId="right" orientation="right" label={{ value: 'Revenue ($)', angle: 90, position: 'insideRight', fill: '#86efac', style: {textAnchor: 'middle'} }} stroke="#86efac" />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ color: '#e2e8f0' }} />
        <Bar yAxisId="left" dataKey="sales" name="Sales (units)" fill="#38bdf8" barSize={20} />
        <Line yAxisId="right" type="monotone" dataKey="revenue" name="Revenue" stroke="#4ade80" strokeWidth={2} />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default ResultsChart;
