
import React from 'react';
import { PRICE_OPTIONS } from '../constants';

interface PriceControlsProps {
  currentPrice: number;
  selectedPrice: number;
  onSelectPrice: (price: number) => void;
}

const PriceControls: React.FC<PriceControlsProps> = ({ currentPrice, selectedPrice, onSelectPrice }) => {
  return (
    <div>
      <h4 className="font-semibold text-slate-300 mb-3">Set Price for Next Week:</h4>
      <div className="grid grid-cols-2 gap-3">
        {PRICE_OPTIONS.map(option => {
          const isDisabled = option.value > currentPrice;
          return (
            <button
              key={option.value}
              onClick={() => onSelectPrice(option.value)}
              disabled={isDisabled}
              className={`p-3 rounded-md text-left transition-all duration-200 ${
                selectedPrice === option.value
                  ? 'bg-indigo-500 text-white ring-2 ring-indigo-300'
                  : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
              } ${
                isDisabled
                  ? 'opacity-50 cursor-not-allowed'
                  : ''
              }`}
            >
              <span className="font-bold">{option.label.split(' ')[0]}</span>
              <span className="block text-xs">{option.label.split(' ').slice(1).join(' ')}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PriceControls;
