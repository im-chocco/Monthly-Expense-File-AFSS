import React, { useState } from 'react';
import type { MonthlySetupData } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

interface MonthlySetupFormProps {
  onSave: (data: MonthlySetupData) => void;
  onReset: () => void;
  existingData: MonthlySetupData | null;
  onCancel?: () => void;
}

const defaultState: MonthlySetupData = {
  year: new Date().getFullYear(),
  month: new Date().toLocaleString('default', { month: 'long' }),
  instituteName: '',
  totalReceivablePaperMoney: 0,
  totalStudentsPaperMoney: 0,
  totalReceivableCurrentFee: 0,
  totalStudentsCurrentFee: 0,
  totalReceivablePendingFee: 0,
  totalStudentsPendingFee: 0,
  totalStaffMembers: 0,
  totalMonthlyStaffSalaries: 0,
  previousMonthCashInHand: 0,
};

const MonthlySetupForm: React.FC<MonthlySetupFormProps> = ({ onSave, onReset, existingData, onCancel }) => {
  const [formData, setFormData] = useState<MonthlySetupData>(existingData || defaultState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all application data? This cannot be undone.")) {
      onReset();
    }
  };

  return (
    <Card title={existingData ? "Edit Monthly Setup" : "Monthly Setup"} className="mb-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b pb-6">
            <Input label="Institute Name" id="instituteName" name="instituteName" type="text" value={formData.instituteName} onChange={handleChange} required />
            <Input label="Financial Year" id="year" name="year" type="number" value={formData.year} onChange={handleChange} required />
            <Input label="Month" id="month" name="month" type="text" value={formData.month} onChange={handleChange} required />
        </div>

        <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Receivables (Fees)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold">Paper Money</h4>
                <Input label="Total Receivable" id="totalReceivablePaperMoney" name="totalReceivablePaperMoney" type="number" min="0" value={formData.totalReceivablePaperMoney} onChange={handleChange} />
                <Input label="Total Students" id="totalStudentsPaperMoney" name="totalStudentsPaperMoney" type="number" min="0" value={formData.totalStudentsPaperMoney} onChange={handleChange} />
            </div>
            <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold">Current Fee</h4>
                <Input label="Total Receivable" id="totalReceivableCurrentFee" name="totalReceivableCurrentFee" type="number" min="0" value={formData.totalReceivableCurrentFee} onChange={handleChange} />
                <Input label="Total Students" id="totalStudentsCurrentFee" name="totalStudentsCurrentFee" type="number" min="0" value={formData.totalStudentsCurrentFee} onChange={handleChange} />
            </div>
            <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold">Pending Fee</h4>
                <Input label="Total Receivable" id="totalReceivablePendingFee" name="totalReceivablePendingFee" type="number" min="0" value={formData.totalReceivablePendingFee} onChange={handleChange} />
                <Input label="Total Students" id="totalStudentsPendingFee" name="totalStudentsPendingFee" type="number" min="0" value={formData.totalStudentsPendingFee} onChange={handleChange} />
            </div>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Staff & Salaries</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Total Staff Members" id="totalStaffMembers" name="totalStaffMembers" type="number" min="0" value={formData.totalStaffMembers} onChange={handleChange} />
            <Input label="Total Monthly Staff Salaries" id="totalMonthlyStaffSalaries" name="totalMonthlyStaffSalaries" type="number" min="0" value={formData.totalMonthlyStaffSalaries} onChange={handleChange} />
        </div>
        
        <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">Opening Balance</h3>
        <Input label="Previous Month Cash In Hand" id="previousMonthCashInHand" name="previousMonthCashInHand" type="number" value={formData.previousMonthCashInHand} onChange={handleChange} />

        <div className="flex justify-end space-x-4 pt-4">
          {existingData && onCancel && (
            <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
          )}
          <Button type="button" variant="secondary" onClick={handleReset}>Reset All Data</Button>
          <Button type="submit">Save Monthly Setup</Button>
        </div>
      </form>
    </Card>
  );
};

export default MonthlySetupForm;