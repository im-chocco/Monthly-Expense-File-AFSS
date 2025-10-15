
import React, { useState, useEffect } from 'react';
import type { DailyTransaction } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

interface DailyTransactionFormProps {
  onAddTransaction: (transaction: DailyTransaction) => void;
  existingTransaction: DailyTransaction | null;
}

const getTodayDateString = () => new Date().toISOString().split('T')[0];

const defaultState: DailyTransaction = {
  date: getTodayDateString(),
  paperMoneyReceivedToday: 0,
  studentsPaidPaperMoneyToday: 0,
  currentFeeReceivedToday: 0,
  studentsPaidCurrentFeeToday: 0,
  pendingFeeReceivedToday: 0,
  studentsPaidPendingFeeToday: 0,
  bankTransfersB1: 0,
  staffPaidP1MembersToday: 0,
  staffPaidP1AmountToday: 0,
  otherExpensesToday: 0,
};

const DailyTransactionForm: React.FC<DailyTransactionFormProps> = ({ onAddTransaction, existingTransaction }) => {
  const [formData, setFormData] = useState<DailyTransaction>(defaultState);

  useEffect(() => {
    setFormData(existingTransaction || { ...defaultState, date: getTodayDateString() });
  }, [existingTransaction]);
  
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTransaction(formData);
    setFormData(defaultState); // Reset form after submission
  };

  return (
    <Card title="Add/Update Daily Transaction" className="mb-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-600 mb-1">Transaction Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleDateChange}
            required
            className="w-full md:w-1/3 px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Income Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold">Paper Money</h4>
                <Input label="Amount Received" id="paperMoneyReceivedToday" name="paperMoneyReceivedToday" type="number" min="0" value={formData.paperMoneyReceivedToday} onChange={handleChange} />
                <Input label="Students Paid" id="studentsPaidPaperMoneyToday" name="studentsPaidPaperMoneyToday" type="number" min="0" value={formData.studentsPaidPaperMoneyToday} onChange={handleChange} />
            </div>
             <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold">Current Fee</h4>
                <Input label="Amount Received" id="currentFeeReceivedToday" name="currentFeeReceivedToday" type="number" min="0" value={formData.currentFeeReceivedToday} onChange={handleChange} />
                <Input label="Students Paid" id="studentsPaidCurrentFeeToday" name="studentsPaidCurrentFeeToday" type="number" min="0" value={formData.studentsPaidCurrentFeeToday} onChange={handleChange} />
            </div>
             <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold">Pending Fee</h4>
                <Input label="Amount Received" id="pendingFeeReceivedToday" name="pendingFeeReceivedToday" type="number" min="0" value={formData.pendingFeeReceivedToday} onChange={handleChange} />
                <Input label="Students Paid" id="studentsPaidPendingFeeToday" name="studentsPaidPendingFeeToday" type="number" min="0" value={formData.studentsPaidPendingFeeToday} onChange={handleChange} />
            </div>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Expense Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input label="Bank Transfers" id="bankTransfersB1" name="bankTransfersB1" type="number" min="0" value={formData.bankTransfersB1} onChange={handleChange} />
            <Input label="Staff Paid (Count)" id="staffPaidP1MembersToday" name="staffPaidP1MembersToday" type="number" min="0" value={formData.staffPaidP1MembersToday} onChange={handleChange} />
            <Input label="Staff Paid (Amount)" id="staffPaidP1AmountToday" name="staffPaidP1AmountToday" type="number" min="0" value={formData.staffPaidP1AmountToday} onChange={handleChange} />
            <Input label="Other Expenses" id="otherExpensesToday" name="otherExpensesToday" type="number" min="0" value={formData.otherExpensesToday} onChange={handleChange} />
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit">Save Transaction</Button>
        </div>
      </form>
    </Card>
  );
};

export default DailyTransactionForm;
