
import React from 'react';
import type { Transaction } from '../types';

interface UserSpendsTableProps {
  spends: Transaction[];
}

const UserSpendsTable: React.FC<UserSpendsTableProps> = ({ spends }) => {
  if (spends.length === 0) {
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
              Transaction Description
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
          {spends.map((spend, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{spend.date}</td>
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{spend.description}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                 <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {spend.category}
                 </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-800 font-semibold">
                ₹{spend.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserSpendsTable;
