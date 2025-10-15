import React, { useState, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import type { MonthlySetupData, DailyTransaction, FinancialSummary } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MonthlySetupForm from './components/MonthlySetupForm';
import DailyTransactionForm from './components/DailyTransactionForm';
import TransactionHistory from './components/TransactionHistory';
import Card from './components/ui/Card';
import Button from './components/ui/Button';

function App() {
  const [monthlySetup, setMonthlySetup] = useLocalStorage<MonthlySetupData | null>('monthlySetup', null);
  const [dailyTransactions, setDailyTransactions] = useLocalStorage<DailyTransaction[]>('dailyTransactions', []);
  const [editingTransaction, setEditingTransaction] = useState<DailyTransaction | null>(null);
  const [isEditingMonthlySetup, setIsEditingMonthlySetup] = useState(false);

  const handleSaveMonthlySetup = (data: MonthlySetupData) => {
    setMonthlySetup(data);
    setIsEditingMonthlySetup(false);
  };

  const handleAddOrUpdateTransaction = (transaction: DailyTransaction) => {
    const existingIndex = dailyTransactions.findIndex(t => t.date === transaction.date);
    if (existingIndex > -1) {
      const updatedTransactions = [...dailyTransactions];
      updatedTransactions[existingIndex] = transaction;
      setDailyTransactions(updatedTransactions);
    } else {
      setDailyTransactions(prev => [...prev, transaction]);
    }
    setEditingTransaction(null); // Clear editing state
  };
  
  const handleEditTransaction = (transaction: DailyTransaction) => {
      setEditingTransaction(transaction);
      window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const handleResetApp = () => {
    setMonthlySetup(null);
    setDailyTransactions([]);
    setEditingTransaction(null);
    setIsEditingMonthlySetup(false);
  };

  const summary = useMemo<FinancialSummary | null>(() => {
    if (!monthlySetup) return null;

    const totals = dailyTransactions.reduce((acc, tx) => {
      acc.totalPaperMoneyReceived += tx.paperMoneyReceivedToday;
      acc.totalCurrentFeeReceived += tx.currentFeeReceivedToday;
      acc.totalPendingFeeReceived += tx.pendingFeeReceivedToday;
      acc.overallExpenses += tx.bankTransfersB1 + tx.staffPaidP1AmountToday + tx.otherExpensesToday;
      return acc;
    }, {
      totalPaperMoneyReceived: 0,
      totalCurrentFeeReceived: 0,
      totalPendingFeeReceived: 0,
      overallExpenses: 0,
    });
    
    const overallIncome = totals.totalPaperMoneyReceived + totals.totalCurrentFeeReceived + totals.totalPendingFeeReceived;
    const remainingCashInHand = monthlySetup.previousMonthCashInHand + overallIncome - totals.overallExpenses;

    return {
      ...totals,
      overallIncome,
      remainingPaperMoneyToReceive: monthlySetup.totalReceivablePaperMoney - totals.totalPaperMoneyReceived,
      remainingCurrentFeeToReceive: monthlySetup.totalReceivableCurrentFee - totals.totalCurrentFeeReceived,
      remainingPendingFeeToReceive: monthlySetup.totalReceivablePendingFee - totals.totalPendingFeeReceived,
      remainingCashInHand,
      todaysCashInHand: remainingCashInHand // This is the same as remaining cash in hand till now
    };
  }, [monthlySetup, dailyTransactions]);

  return (
    <>
      <Header monthlySetup={monthlySetup} transactions={dailyTransactions} summary={summary} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {!monthlySetup ? (
          <MonthlySetupForm onSave={handleSaveMonthlySetup} onReset={handleResetApp} existingData={monthlySetup} />
        ) : (
          <>
            {summary && <Dashboard summary={summary} />}
            <DailyTransactionForm onAddTransaction={handleAddOrUpdateTransaction} existingTransaction={editingTransaction}/>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
              <div className="lg:col-span-2">
                <TransactionHistory transactions={dailyTransactions} onEdit={handleEditTransaction} />
              </div>
              <div className="lg:col-span-1">
                 {isEditingMonthlySetup ? (
                    <MonthlySetupForm 
                        onSave={handleSaveMonthlySetup} 
                        onReset={handleResetApp} 
                        existingData={monthlySetup}
                        onCancel={() => setIsEditingMonthlySetup(false)}
                    />
                 ) : (
                    <Card title="Monthly Setup">
                        <p className="text-slate-600 mb-4">Initial monthly values have been set. Use the button below to make changes.</p>
                        <div className="flex justify-end mt-4">
                            <Button onClick={() => setIsEditingMonthlySetup(true)}>
                                Edit Monthly Setup
                            </Button>
                        </div>
                    </Card>
                 )}
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default App;