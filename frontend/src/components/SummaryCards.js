import React from 'react';

const SummaryCards = ({ summary, budgetSummary }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  return (
    <div className="summary-cards">
      <div className="summary-card">
        <div className="summary-card-header">
          <span className="summary-card-title">Total Income</span>
          <div className="summary-card-icon income">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <div className="summary-card-value income">{formatCurrency(summary.income)}</div>
        <div className="summary-card-change">This month</div>
      </div>

      <div className="summary-card">
        <div className="summary-card-header">
          <span className="summary-card-title">Total Expenses</span>
          <div className="summary-card-icon expense">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
        <div className="summary-card-value expense">{formatCurrency(summary.expense)}</div>
        <div className="summary-card-change">This month</div>
      </div>

      <div className="summary-card">
        <div className="summary-card-header">
          <span className="summary-card-title">Savings</span>
          <div className="summary-card-icon savings">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
        <div className="summary-card-value savings">{formatCurrency(summary.savings)}</div>
        <div className="summary-card-change">Income - Expenses</div>
      </div>

      <div className="summary-card">
        <div className="summary-card-header">
          <span className="summary-card-title">Budget</span>
          <div className="summary-card-icon budget">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
        <div className="summary-card-value budget">
          {budgetSummary ? formatCurrency(budgetSummary.remaining) : formatCurrency(0)}
        </div>
        <div className="summary-card-change">
          {budgetSummary ? `${formatCurrency(budgetSummary.totalSpent)} of ${formatCurrency(budgetSummary.budgetLimit)}` : 'No budget set'}
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
