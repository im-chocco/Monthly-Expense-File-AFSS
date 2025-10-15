import React from 'react';
import type { DailyTransaction, FinancialSummary, MonthlySetupData } from '../types';
import Button from './ui/Button';

declare global {
  interface Window {
    jspdf: any;
  }
}

interface HeaderProps {
    monthlySetup: MonthlySetupData | null;
    transactions: DailyTransaction[];
    summary: FinancialSummary | null;
}

const formatCurrency = (value: number) => {
    if (value === 0) return '₹0';
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);
};

const Header: React.FC<HeaderProps> = ({ monthlySetup, transactions, summary }) => {
    const handleGeneratePdf = () => {
        if (!monthlySetup || !summary || typeof window.jspdf === 'undefined') {
            alert("PDF generation is not available or there is no data to report.");
            return;
        }

        const { jsPDF, autoTable } = window.jspdf;
        
        if (typeof autoTable !== 'function') {
            alert("Error: The jspdf-autotable plugin is not loaded correctly. Please check the script tags in index.html.");
            console.error("jspdf.autoTable is not a function. Check plugin loading.", window.jspdf);
            return;
        }

        const doc = new jsPDF();

        // Title
        doc.setFontSize(18);
        doc.text(`${monthlySetup.instituteName} - Financial Report`, 14, 22);
        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text(`For ${monthlySetup.month} ${monthlySetup.year}`, 14, 30);

        // Overall Summary Table
        doc.setFontSize(12);
        doc.text("Overall Summary", 14, 45);
        autoTable(doc, {
            startY: 50,
            head: [['Metric', 'Amount']],
            body: [
                ['Overall Income Received', formatCurrency(summary.overallIncome)],
                ['Overall Expenses', formatCurrency(summary.overallExpenses)],
                ['Remaining Cash In Hand', formatCurrency(summary.remainingCashInHand)],
            ],
            theme: 'striped',
            headStyles: { fillColor: [30, 64, 175] }, // blue-800
        });

        // Daily Transactions Table
        const lastTableY = (doc as any).lastAutoTable.finalY;
        doc.text("Daily Transaction Log", 14, lastTableY + 15);
        
        const sortedTransactions = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
        
        const tableBody = sortedTransactions.map(tx => {
            const income = tx.paperMoneyReceivedToday + tx.currentFeeReceivedToday + tx.pendingFeeReceivedToday;
            const expenses = tx.bankTransfersB1 + tx.staffPaidP1AmountToday + tx.otherExpensesToday;
            return [
                new Date(tx.date + 'T00:00:00').toLocaleDateString('en-GB'),
                formatCurrency(income),
                formatCurrency(expenses),
            ];
        });

        autoTable(doc, {
            startY: lastTableY + 20,
            head: [['Date', 'Total Income', 'Total Expenses']],
            body: tableBody,
            theme: 'grid',
        });

        doc.save(`Financial_Report_${monthlySetup.month}_${monthlySetup.year}.pdf`);
    };

  return (
    <header className="bg-white shadow-md mb-8">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold leading-tight text-slate-900">
                Financial Tracker
            </h1>
            {monthlySetup && (
                <p className="text-slate-500 mt-1">
                    {monthlySetup.instituteName} - {monthlySetup.month} {monthlySetup.year}
                </p>
            )}
        </div>
        {monthlySetup && (
            <div>
                <Button onClick={handleGeneratePdf} disabled={!monthlySetup}>
                    Generate PDF Report
                </Button>
            </div>
        )}
      </div>
    </header>
  );
};

export default Header;
