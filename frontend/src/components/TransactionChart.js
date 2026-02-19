import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const TransactionChart = ({ transactions, summary }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  // Get expenses by category
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const incomeByCategory = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const pieData = {
    labels: Object.keys(expensesByCategory).length > 0 
      ? Object.keys(expensesByCategory) 
      : ['No expenses'],
    datasets: [
      {
        data: Object.keys(expensesByCategory).length > 0 
          ? Object.values(expensesByCategory) 
          : [1],
        backgroundColor: [
          '#ef4444',
          '#f97316',
          '#f59e0b',
          '#84cc16',
          '#22c55e',
          '#14b8a6',
          '#06b6d4',
          '#3b82f6',
          '#6366f1',
          '#8b5cf6',
          '#a855f7',
          '#ec4899',
        ],
        borderWidth: 0,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#94a3b8',
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const barData = {
    labels: ['Income', 'Expenses', 'Savings'],
    datasets: [
      {
        label: 'Amount',
        data: [summary.income, summary.expense, summary.savings],
        backgroundColor: [
          '#10b981',
          '#ef4444',
          '#6366f1',
        ],
        borderRadius: 8,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#334155',
        },
        ticks: {
          color: '#94a3b8',
          callback: (value) => formatCurrency(value),
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
        },
      },
    },
  };

  return (
    <>
      <div className="chart-card">
        <h3>Expenses by Category</h3>
        <div style={{ height: '250px' }}>
          {Object.keys(expensesByCategory).length > 0 ? (
            <Pie data={pieData} options={pieOptions} />
          ) : (
            <div className="empty-state">
              <p>No expense data to display</p>
            </div>
          )}
        </div>
      </div>

      <div className="chart-card">
        <h3>Income vs Expenses</h3>
        <div style={{ height: '250px' }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </>
  );
};

export default TransactionChart;
