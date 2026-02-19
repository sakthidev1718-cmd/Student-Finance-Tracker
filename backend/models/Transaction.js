const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Salary', 
      'Part-time Job', 
      'Scholarship', 
      'Gift', 
      'Other Income',
      'Food', 
      'Transport', 
      'Education', 
      'Entertainment', 
      'Shopping', 
      'Housing', 
      'Utilities', 
      'Healthcare', 
      'Other Expense'
    ]
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Transaction', transactionSchema);
