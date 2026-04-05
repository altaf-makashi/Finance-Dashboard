import React, { useMemo } from 'react';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp } from 'lucide-react';
import { Card } from '../ui/Card';
import { useStore } from '../../store/useStore';

export const SummaryCards: React.FC = () => {
  const { transactions } = useStore();

  const summary = useMemo(() => {
    const income = transactions
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const expenses = transactions
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

    const balance = income - expenses;
    const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : '0';

    return { income, expenses, balance, savingsRate };
  }, [transactions]);

  const cards = [
    {
      title: 'Total Balance',
      value: `$${summary.balance.toLocaleString()}`,
      icon: Wallet,
      color: 'blue',
      trend: '+12.5%',
      trendUp: true,
    },
    {
      title: 'Total Income',
      value: `$${summary.income.toLocaleString()}`,
      icon: ArrowUpRight,
      color: 'green',
      trend: '+8.2%',
      trendUp: true,
    },
    {
      title: 'Total Expenses',
      value: `$${summary.expenses.toLocaleString()}`,
      icon: ArrowDownRight,
      color: 'red',
      trend: '-3.1%',
      trendUp: false,
    },
    {
      title: 'Savings Rate',
      value: `${summary.savingsRate}%`,
      icon: TrendingUp,
      color: 'purple',
      trend: '+2.4%',
      trendUp: true,
    },
  ];

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    green: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    red: 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400',
    purple: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  {card.title}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {card.value}
                </h3>
                <p className={`text-sm mt-2 ${card.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                  {card.trend} from last month
                </p>
              </div>
              <div className={`p-3 rounded-lg ${colorClasses[card.color]}`}>
                <Icon size={24} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};