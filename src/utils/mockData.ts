import type{ Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2024-01-15',
    description: 'Monthly Salary',
    amount: 5000,
    category: 'Salary',
    type: 'income'
  },
  {
    id: '2',
    date: '2024-01-16',
    description: 'Grocery Shopping',
    amount: -150,
    category: 'Food',
    type: 'expense'
  },
  {
    id: '3',
    date: '2024-01-17',
    description: 'Uber Rides',
    amount: -45,
    category: 'Transport',
    type: 'expense'
  },
  {
    id: '4',
    date: '2024-01-18',
    description: 'Netflix Subscription',
    amount: -15,
    category: 'Entertainment',
    type: 'expense'
  },
  {
    id: '5',
    date: '2024-01-20',
    description: 'Freelance Project',
    amount: 1200,
    category: 'Freelance',
    type: 'income'
  },
  {
    id: '6',
    date: '2024-01-22',
    description: 'Restaurant Dinner',
    amount: -85,
    category: 'Food',
    type: 'expense'
  },
  {
    id: '7',
    date: '2024-01-25',
    description: 'Online Shopping',
    amount: -200,
    category: 'Shopping',
    type: 'expense'
  },
  {
    id: '8',
    date: '2024-01-28',
    description: 'Electricity Bill',
    amount: -120,
    category: 'Bills',
    type: 'expense'
  },
  {
    id: '9',
    date: '2024-02-01',
    description: 'Monthly Salary',
    amount: 5000,
    category: 'Salary',
    type: 'income'
  },
  {
    id: '10',
    date: '2024-02-03',
    description: 'Gas Station',
    amount: -60,
    category: 'Transport',
    type: 'expense'
  },
];