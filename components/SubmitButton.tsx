import React, { useState } from 'react';
import { WeekData } from '../types';

interface SubmitButtonProps {
  teamName: string;
  finalRevenue: number;
  totalSales: number;
  remainingInventory: number;
  salvageValue: number;
  weeklyData: WeekData[];
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

// IMPORTANT: Replace this with your actual Google Apps Script Web App URL
const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

const SubmitButton: React.FC<SubmitButtonProps> = ({
  teamName,
  finalRevenue,
  totalSales,
  remainingInventory,
  salvageValue,
  weeklyData,
}) => {
  const [status, setStatus] = useState<SubmissionStatus>('idle');

  const handleSubmit = async () => {
    if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      alert("Error: The script URL has not been configured by the developer.");
      setStatus('error');
      return;
    }

    setStatus('submitting');
    
    // We only send the raw data. The script will handle creating headers.
    const resultsData = weeklyData.map(d => [
      d.week, d.price, d.demand, d.sales, d.inventory, d.revenue
    ]);

    const payload = {
      teamName,
      summary: {
        finalRevenue,
        totalSales,
        remainingInventory,
        salvageValue,
      },
      results: resultsData,
    };

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for simple POST requests to Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });
      
      // Since mode is 'no-cors', we can't inspect the response. 
      // We optimistically assume success if the request doesn't throw an error.
      setStatus('success');

    } catch (error) {
      console.error('Submission failed:', error);
      setStatus('error');
    }
  };

  const getButtonState = () => {
    switch (status) {
      case 'submitting':
        return { text: 'Submitting...', disabled: true, className: 'bg-yellow-600' };
      case 'success':
        return { text: 'Submitted Successfully!', disabled: true, className: 'bg-green-700' };
      case 'error':
        return { text: 'Submission Failed - Retry?', disabled: false, className: 'bg-red-600 hover:bg-red-700' };
      case 'idle':
      default:
        return { text: 'Submit Results', disabled: false, className: 'bg-green-600 hover:bg-green-700' };
    }
  };

  const { text, disabled, className } = getButtonState();

  return (
    <button
      onClick={handleSubmit}
      disabled={disabled}
      className={`w-full sm:w-1/2 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 ${className} ${disabled ? 'cursor-not-allowed' : ''}`}
    >
      {text}
    </button>
  );
};

export default SubmitButton;