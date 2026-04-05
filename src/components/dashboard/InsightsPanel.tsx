import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { useStore } from '../../store/useStore';

export const InsightsPanel: React.FC = () => {
  const { transactions } = useStore();

  const insights = useMemo(() => {
    const expenses = transactions.filter((tx) => tx.type === 'expense');
    
    const categoryTotals: Record<string, number> = {};
    expenses.forEach((tx) => {
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + Math.abs(tx.amount);
    });
    
    const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    const avgExpense = expenses.length > 0
      ? expenses.reduce((sum, tx) => sum + Math.abs(tx.amount), 0) / expenses.length
      : 0;

    const now = new Date();
    const thisMonth = transactions.filter((tx) => {
      const txDate = new Date(tx.date);
      return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
    });

    const lastMonth = transactions.filter((tx) => {
      const txDate = new Date(tx.date);
      const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1);
      return txDate.getMonth() === lastMonthDate.getMonth() && txDate.getFullYear() === lastMonthDate.getFullYear();
    });

    const thisMonthExpenses = thisMonth
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    const lastMonthExpenses = lastMonth
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    const monthlyChange = lastMonthExpenses > 0
      ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
      : 0;

    return {
      topCategory,
      avgExpense,
      monthlyChange,
    };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Insights</h2>

      <Card>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <TrendingUp size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Highest Spending Category</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {insights.topCategory ? (
                  <>
                    <span className="font-medium">{insights.topCategory[0]}</span> - $
                    {insights.topCategory[1].toLocaleString()}
                  </>
                ) : (
                  'No data available'
                )}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <AlertCircle size={20} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Average Transaction</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                ${insights.avgExpense.toFixed(2)} per expense
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg ${
              insights.monthlyChange > 0
                ? 'bg-red-100 dark:bg-red-900/20'
                : 'bg-green-100 dark:bg-green-900/20'
            }`}>
              {insights.monthlyChange > 0 ? (
                <TrendingUp size={20} className="text-red-600 dark:text-red-400" />
              ) : (
                <TrendingDown size={20} className="text-green-600 dark:text-green-400" />
              )}
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Monthly Comparison</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {insights.monthlyChange > 0 ? 'Spending increased' : 'Spending decreased'} by{' '}
                <span className={insights.monthlyChange > 0 ? 'text-red-600' : 'text-green-600'}>
                  {Math.abs(insights.monthlyChange).toFixed(1)}%
                </span>{' '}
                compared to last month
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};