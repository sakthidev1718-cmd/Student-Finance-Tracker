import React, { useState } from 'react';

const AddTransactionModal = ({ onClose, onSubmit }) => {
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const incomeCategories = [
    'Salary', 'Part-time Job', 'Scholarship', 'Gift', 'Other Income'
  ];

  const expenseCategories = [
    'Food', 'Transport', 'Education', 'Entertainment', 
    'Shopping', 'Housing', 'Utilities', 'Healthcare', 'Other Expense'
  ];

  const categories = type === 'income' ? incomeCategories : expenseCategories;

};

export default AddTransactionModal;
