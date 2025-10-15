
import React from 'react';
import type { FinancialSummary } from '../types';
import Card from './ui/Card';

interface DashboardProps {
  summary: FinancialSummary;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
};

const MetricCard: React.FC<{ title: string; value: string; colorClass: string }> = ({ title, value, colorClass }) => (
    <Card className="flex flex-col">
        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</h3>
        <p className={`text-3xl font-bold mt-2 ${colorClass}`}>{value}</p>
    </Card>
);

const Dashboard: React.FC<DashboardProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <MetricCard title="Remaining Cash In Hand" value={formatCurrency(summary.remainingCashInHand)} colorClass="text-sky-600" />
      <MetricCard title="Overall Income Received" value={formatCurrency(summary.overallIncome)} colorClass="text-emerald-600" />
      <MetricCard title="Overall Expenses" value={formatCurrency(summary.overallExpenses)} colorClass="text-amber-600" />

      <Card title="Receivables Summary" className="md:col-span-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
                <h4 className="font-semibold text-slate-700">Paper Money</h4>
                <p className="text-emerald-500">Received: {formatCurrency(summary.totalPaperMoneyReceived)}</p>
                <p className="text-amber-500">Remaining: {formatCurrency(summary.remainingPaperMoneyToReceive)}</p>
            </div>
            <div>
                <h4 className="font-semibold text-slate-700">Current Fee</h4>
                <p className="text-emerald-500">Received: {formatCurrency(summary.totalCurrentFeeReceived)}</p>
                <p className="text-amber-500">Remaining: {formatCurrency(summary.remainingCurrentFeeToReceive)}</p>
            </div>
            <div>
                <h4 className="font-semibold text-slate-700">Pending Fee</h4>
                <p className="text-emerald-500">Received: {formatCurrency(summary.totalPendingFeeReceived)}</p>
                <p className="text-amber-500">Remaining: {formatCurrency(summary.remainingPendingFeeToReceive)}</p>
            </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
