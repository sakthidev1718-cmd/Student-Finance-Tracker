import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import SummaryCards from '../components/SummaryCards';
import TransactionChart from '../components/TransactionChart';
import TransactionTable from '../components/TransactionTable';
import AddTransactionModal from '../components/AddTransactionModal';
import BudgetSection from '../components/BudgetSection';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, savings: 0 });
  const [budgetSummary, setBudgetSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  useEffect(() => {
    fetchData();
  }, [currentMonth]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [transactionsRes, summaryRes, budgetRes] = await Promise.all([
        api.get(`/transactions?month=${currentMonth}`),
        api.get(`/transactions/summary?month=${currentMonth}`),
        api.get(`/budget/summary?month=${currentMonth}`)
      ]);

      setTransactions(transactionsRes.data.transactions);
      setSummary(summaryRes.data);
      setBudgetSummary(budgetRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = async (transactionData) => {
    try {
      await api.post('/transactions', { ...transactionData, date: new Date() });
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error('Error adding transaction:', error);
      alert('Failed to add transaction');
    }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  const handleBudgetUpdate = async (monthlyLimit) => {
    try {
      await api.post('/budget', { monthlyLimit, month: currentMonth });
      fetchData();
    } catch (error) {
      console.error('Error updating budget:', error);
    }
  };

  const changeMonth = (delta) => {
    const [year, month] = currentMonth.split('-').map(Number);
    const newDate = new Date(year, month - 1 + delta, 1);
    setCurrentMonth(`${newDate.getFullYear()}-${String(newDate.getMonth() + 1).padStart(2, '0')}`);
  };

  const getMonthName = (monthStr) => {
    const [year, month] = monthStr.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar user={user} logout={logout} />
        <div className="main-content">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar user={user} logout={logout} />
      
      <div className="main-content">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.name}! Here's your financial overview</p>
        </div>

        <div className="month-selector">
          <button onClick={() => changeMonth(-1)}>← Previous</button>
          <span>{getMonthName(currentMonth)}</span>
          <button onClick={() => changeMonth(1)}>Next →</button>
        </div>

        <SummaryCards summary={summary} budgetSummary={budgetSummary} />

        <BudgetSection 
          budgetSummary={budgetSummary} 
          onBudgetUpdate={handleBudgetUpdate} 
          currentMonth={currentMonth}
        />

        <div className="charts-section">
          <TransactionChart 
            transactions={transactions} 
            summary={summary} 
          />
        </div>

        <div className="transactions-section">
          <div className="section-header">
            <h3>Recent Transactions</h3>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              + Add Transaction
            </button>
          </div>
          
          <TransactionTable 
            transactions={transactions} 
            onDelete={handleDeleteTransaction} 
          />
        </div>
      </div>

      {showModal && (
        <AddTransactionModal 
          onClose={() => setShowModal(false)} 
          onSubmit={handleAddTransaction} 
        />
      )}
    </div>
  );
};

export default Dashboard;
