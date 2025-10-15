
export interface MonthlySetupData {
  year: number;
  month: string;
  instituteName: string;
  
  totalReceivablePaperMoney: number;
  totalStudentsPaperMoney: number;
  totalReceivableCurrentFee: number;
  totalStudentsCurrentFee: number;
  totalReceivablePendingFee: number;
  totalStudentsPendingFee: number;
  
  totalStaffMembers: number;
  totalMonthlyStaffSalaries: number;
  
  previousMonthCashInHand: number;
}

export interface DailyTransaction {
  date: string; // YYYY-MM-DD
  
  paperMoneyReceivedToday: number;
  studentsPaidPaperMoneyToday: number;
  currentFeeReceivedToday: number;
  studentsPaidCurrentFeeToday: number;
  pendingFeeReceivedToday: number;
  studentsPaidPendingFeeToday: number;
  
  bankTransfersB1: number;
  staffPaidP1MembersToday: number;
  staffPaidP1AmountToday: number;
  otherExpensesToday: number;
}

export interface FinancialSummary {
  totalPaperMoneyReceived: number;
  totalCurrentFeeReceived: number;
  totalPendingFeeReceived: number;
  
  remainingPaperMoneyToReceive: number;
  remainingCurrentFeeToReceive: number;
  remainingPendingFeeToReceive: number;
  
  overallIncome: number;
  overallExpenses: number;
  
  remainingCashInHand: number;
  todaysCashInHand: number;
}
