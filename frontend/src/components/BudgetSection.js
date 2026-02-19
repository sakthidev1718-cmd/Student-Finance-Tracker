import React, { useState } from 'react';

const BudgetSection = ({ budgetSummary, onBudgetUpdate, currentMonth }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [monthlyLimit, setMonthlyLimit] = useState(budgetSummary?.monthlyLimit || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onBudgetUpdate(monthlyLimit);
    setIsEditing(false);
  };

  const spent = budgetSummary?.spent || 0;
  const remaining = budgetSummary?.remaining || monthlyLimit;
  const percentage = monthlyLimit > 0 ? Math.min((spent / monthlyLimit) * 100, 100) : 0;

  return (
    <div className="budget-section">
      <div className="section-header">
        <h3>Budget for {currentMonth}</h3>
        {!isEditing && (
          <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
            Edit Budget
          </button>
        )}
      </div>

      {isEditing ? (
        <form className="budget-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="monthlyLimit">Monthly Limit:</label>
            <input
              type="number"
              id="monthlyLimit"
              value={monthlyLimit}
              onChange={(e) => setMonthlyLimit(Number(e.target.value))}
              min="0"
              step="0.01"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Save</button>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>
        </form>
      ) : (
        <div className="budget-info">
          <div className="budget-stat">
            <span className="label">Monthly Limit:</span>
            <span className="value">${monthlyLimit.toFixed(2)}</span>
          </div>
          <div className="budget-stat">
            <span className="label">Spent:</span>
            <span className="value">${spent.toFixed(2)}</span>
          </div>
          <div className="budget-stat">
            <span className="label">Remaining:</span>
            <span className={`value ${remaining < 0 ? 'text-danger' : 'text-success'}`}>
              ${remaining.toFixed(2)}
            </span>
          </div>
          
          <div className="budget-progress">
            <div className="progress-bar">
              <div 
                className={`progress-fill ${percentage > 90 ? 'danger' : percentage > 70 ? 'warning' : ''}`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <span className="progress-text">{percentage.toFixed(1)}% used</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetSection;
