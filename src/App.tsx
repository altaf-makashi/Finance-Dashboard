import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { BalanceTrendChart } from './components/dashboard/BalanceTrendChart';
import { SpendingBreakdown } from './components/dashboard/SpendingBreakdown';
import { TransactionList } from './components/transactions/TransactionList';
import { TransactionFilters } from './components/transactions/TransactionFilters';
import { InsightsPanel } from './components/dashboard/InsightsPanel';
import { useStore } from './store/useStore';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { theme } = useStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
              <SummaryCards />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BalanceTrendChart />
                <SpendingBreakdown />
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h2>
              <TransactionFilters />
              <TransactionList />
            </div>
          )}

          {activeTab === 'insights' && (
            <InsightsPanel />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;