export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Salary'
  | 'Freelance'
  | 'Food'
  | 'Transport'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Healthcare'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export type Role = 'viewer' | 'admin';

export type Theme = 'light' | 'dark';

export interface FilterState {
  type: TransactionType | 'all';
  category: Category | 'all';
  search: string;
  dateFrom: string;
  dateTo: string;
}