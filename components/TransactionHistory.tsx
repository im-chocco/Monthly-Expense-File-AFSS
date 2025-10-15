
import React from 'react';
import type { DailyTransaction } from '../types';
import Card from './ui/Card';

interface TransactionHistoryProps {
  transactions: DailyTransaction[];
  onEdit: (transaction: DailyTransaction) => void;
}

const formatCurrency = (value: number) => {
    if (value === 0) return '-';
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
};

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions, onEdit }) => {
  const sortedTransactions = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Card title="Daily Transaction Log">
      <div className="overflow-x-auto">
        {transactions.length === 0 ? (
          <p className="text-slate-500 text-center py-4">No transactions recorded yet.</p>
        ) : (
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Total Income</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Total Expenses</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {sortedTransactions.map((tx) => {
                const totalIncome = tx.paperMoneyReceivedToday + tx.currentFeeReceivedToday + tx.pendingFeeReceivedToday;
                const totalExpenses = tx.bankTransfersB1 + tx.staffPaidP1AmountToday + tx.otherExpensesToday;

                return (
                  <tr key={tx.date} className="hover:bg-slate-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{new Date(tx.date + 'T00:00:00').toLocaleDateString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600">{formatCurrency(totalIncome)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-600">{formatCurrency(totalExpenses)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button onClick={() => onEdit(tx)} className="text-sky-600 hover:text-sky-900">Edit</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
};

export default TransactionHistory;
