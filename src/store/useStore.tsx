import { create } from 'zustand';
import type{ Transaction, Role, Theme, FilterState } from '../types';
import { mockTransactions } from '../utils/mockData';

interface Store {
  transactions: Transaction[];
  currentRole: Role;
  theme: Theme;
  filters: FilterState;
  
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: Role) => void;
  toggleTheme: () => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
}

const defaultFilters: FilterState = {
  type: 'all',
  category: 'all',
  search: '',
  dateFrom: '',
  dateTo: '',
};

const loadTransactions = (): Transaction[] => {
  const saved = localStorage.getItem('transactions');
  return saved ? JSON.parse(saved) : mockTransactions;
};

const loadTheme = (): Theme => {
  const saved = localStorage.getItem('theme') as Theme;
  return saved || 'light';
};

export const useStore = create<Store>((set, get) => ({
  transactions: loadTransactions(),
  currentRole: 'viewer',
  theme: loadTheme(),
  filters: defaultFilters,

  addTransaction: (transaction) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    const updated = [...get().transactions, newTransaction];
    set({ transactions: updated });
    localStorage.setItem('transactions', JSON.stringify(updated));
  },

  updateTransaction: (id, updates) => {
    const updated = get().transactions.map((tx) =>
      tx.id === id ? { ...tx, ...updates } : tx
    );
    set({ transactions: updated });
    localStorage.setItem('transactions', JSON.stringify(updated));
  },

  deleteTransaction: (id) => {
    const updated = get().transactions.filter((tx) => tx.id !== id);
    set({ transactions: updated });
    localStorage.setItem('transactions', JSON.stringify(updated));
  },

  setRole: (role) => set({ currentRole: role }),

  toggleTheme: () => {
    const newTheme = get().theme === 'light' ? 'dark' : 'light';
    set({ theme: newTheme });
    localStorage.setItem('theme', newTheme);
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),

  resetFilters: () => set({ filters: defaultFilters }),
}));