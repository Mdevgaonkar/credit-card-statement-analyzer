import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SpendingByCategory } from '../types';

interface SpendingPieChartProps {
  data: SpendingByCategory[];
  onCategoryClick: (category: string) => void;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1943', '#19D1FF', '#FFD119'];

const SpendingPieChart: React.FC<SpendingPieChartProps> = ({ data, onCategoryClick }) => {
  if (!data || data.length === 0) {
    return (
        <div className="text-center p-8 bg-gray-50 rounded-lg h-[400px] flex items-center justify-center">
            <p className="text-gray-600">No spending data available to display a chart.</p>
        </div>
    );
  }

  const handleClick = (payload: any) => {
    if (payload && payload.name) {
        onCategoryClick(payload.name);
    }
  }

  return (
    <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
            <PieChart>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                onClick={handleClick}
            >
                {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{ cursor: 'pointer' }}/>
                ))}
            </Pie>
            <Tooltip
                formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
            />
            <Legend />
            </PieChart>
        </ResponsiveContainer>
    </div>
  );
};

export default SpendingPieChart;
