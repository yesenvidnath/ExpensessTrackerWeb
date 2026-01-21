// Types for the application

export interface User {
  id: string;
  email: string;
  name: string;
  profileImage: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Income {
  id?: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'yearly' | 'one-time';
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id?: string;
  name: string;
  amount: number;
  category: string;
  date: Date;
  recurring: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  upcomingExpenses: number;
}
