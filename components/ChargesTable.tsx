
import React from 'react';
import type { Transaction } from '../types';

interface ChargesTableProps {
  charges: Transaction[];
}

const ChargesTable: React.FC<ChargesTableProps> = ({ charges }) => {
  if (charges.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Date
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Charge Description
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Category
            </th>
            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Amount
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {charges.map((charge, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{charge.date}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{charge.description}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                 <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                    {charge.category}
                 </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-red-600 font-bold">
                ₹{charge.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ChargesTable;
