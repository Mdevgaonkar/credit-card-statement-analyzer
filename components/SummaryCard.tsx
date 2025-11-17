
import React from 'react';

interface SummaryCardProps {
  title: string;
  value: number;
  isPrimary: boolean;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, isPrimary }) => {
  const cardClasses = isPrimary
    ? 'bg-gradient-to-br from-indigo-500 to-indigo-700 text-white'
    : 'bg-gradient-to-br from-red-500 to-red-700 text-white';

  return (
    <div className={`p-6 rounded-xl shadow-lg ${cardClasses}`}>
      <h3 className="text-lg font-semibold opacity-80">{title}</h3>
      <p className="text-4xl font-bold mt-2">
        ₹{value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
    </div>
  );
};

export default SummaryCard;
