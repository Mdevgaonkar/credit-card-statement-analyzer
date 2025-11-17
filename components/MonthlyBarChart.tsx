import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { MonthlySpending } from '../types';

interface MonthlyBarChartProps {
  data: MonthlySpending[];
  onMonthClick: (month: string) => void;
}

const MonthlyBarChart: React.FC<MonthlyBarChartProps> = ({ data, onMonthClick }) => {
    if (!data || data.length === 0) {
        return (
            <div className="text-center p-8 bg-gray-50 rounded-lg h-[400px] flex items-center justify-center">
                <p className="text-gray-600">No monthly spending data available to display a chart.</p>
            </div>
        );
      }

    const handleClick = (payload: any) => {
        if (payload && payload.activePayload && payload.activePayload.length > 0) {
            onMonthClick(payload.activePayload[0].payload.month);
        }
    }

  return (
    <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
            <BarChart
                data={data}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
                onClick={handleClick}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis
                    tickFormatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
                    width={80}
                />
                <Tooltip
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                />
                <Legend />
                <Bar dataKey="amount" fill="#8884d8" name="Total Spend" style={{ cursor: 'pointer' }}/>
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default MonthlyBarChart;
