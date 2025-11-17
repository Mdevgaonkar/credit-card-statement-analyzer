
import React, { useState } from 'react';
import type { AnalysisResult, Transaction } from '../types';
import SummaryCard from './SummaryCard';
import ChargesTable from './ChargesTable';
import SpendingPieChart from './SpendingPieChart';
import MonthlyBarChart from './MonthlyBarChart';
import TransactionDetailView from './TransactionDetailView';
import UserSpendsTable from './UserSpendsTable';

interface ResultsDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onReset }) => {
  const [detailViewData, setDetailViewData] = useState<{ title: string; transactions: Transaction[] } | null>(null);

  const hasSpendingData = result.spendingByCategory && result.spendingByCategory.length > 0;
  const hasMonthlyData = result.monthlySpending && result.monthlySpending.length > 0;

  const handleCategoryClick = (categoryName: string) => {
    const transactions = (result.userSpends || []).filter(
      (spend) => spend.category === categoryName
    );
    setDetailViewData({
      title: `Transactions for "${categoryName}"`,
      transactions,
    });
  };

  // Helper to format date string 'DD-MMM-YYYY' to 'MMM YY'
  const getMonthYear = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) { // Fallback for inconsistent date formats
          const parts = dateString.split(/[\s-]+/);
          if (parts.length === 3) return `${parts[1]} ${parts[2].slice(-2)}`;
          return dateString;
      }
      const month = date.toLocaleString('default', { month: 'short' });
      const year = date.getFullYear().toString().slice(-2);
      return `${month} ${year}`;
    } catch (e) {
      return dateString;
    }
  };

  const handleMonthClick = (monthName: string) => {
    const transactions = (result.userSpends || []).filter(
      (spend) => getMonthYear(spend.date) === monthName
    );
    setDetailViewData({
      title: `Transactions for ${monthName}`,
      transactions,
    });
  };

  return (
    <div className="space-y-8">
      {detailViewData && (
        <TransactionDetailView
          title={detailViewData.title}
          transactions={detailViewData.transactions}
          onClose={() => setDetailViewData(null)}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SummaryCard title="Total Statement Amount" value={result.totalStatementAmount} isPrimary={true} />
        <SummaryCard title="Total Fees & Charges" value={result.totalFeesAndCharges} isPrimary={false} />
      </div>
      
      {hasSpendingData && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Spending by Category</h2>
            <SpendingPieChart data={result.spendingByCategory} onCategoryClick={handleCategoryClick} />
        </div>
      )}

      {hasMonthlyData && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Monthly Spending Trend</h2>
            <MonthlyBarChart data={result.monthlySpending} onMonthClick={handleMonthClick} />
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Fees & Charges Details</h2>
        {result.charges && result.charges.length > 0 ? (
          <ChargesTable charges={result.charges} />
        ) : (
          <div className="text-center p-8 bg-gray-50 rounded-lg">
            <p className="text-green-600 font-semibold">🎉 Great news! No fees or extra charges found on this statement.</p>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Spending Transactions</h2>
        {result.userSpends && result.userSpends.length > 0 ? (
          <UserSpendsTable spends={result.userSpends} />
        ) : (
          <div className="text-center p-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No user spending transactions were found on this statement.</p>
          </div>
        )}
      </div>

      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Analyze Another Statement
        </button>
      </div>

      <details className="bg-gray-100 p-4 rounded-lg">
          <summary className="font-semibold cursor-pointer text-gray-700">View Raw Extracted Text</summary>
          <pre className="mt-2 text-xs bg-white p-4 rounded-md overflow-auto max-h-64 border">
              <code>{result.extractedText}</code>
          </pre>
      </details>
    </div>
  );
};

export default ResultsDashboard;
