
import React from 'react';

interface MetricsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-xl shadow-lg flex items-center space-x-4">
      <div className="bg-slate-900/50 p-3 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
};

export default MetricsCard;
