const express = require('express');
const Transaction = require('../models/Transaction');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Add new transaction
router.post('/', auth, async (req, res) => {
  try {
    const { type, category, amount, description, date } = req.body;

    const transaction = new Transaction({
      userId: req.userId,
      type,
      category,
      amount,
      description,
      date: date || new Date()
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction added successfully',
      transaction
    });
  } catch (error) {
    res.status(500).json({ message: 'Error adding transaction', error: error.message });
  }
});

// Get all transactions for current user
router.get('/', auth, async (req, res) => {
  try {
    const { month, type } = req.query;
    
    let query = { userId: req.userId };

    // Filter by month if provided (format: YYYY-MM)
    if (month) {
      const startDate = new Date(`${month}-01`);
      const endDate = new Date(`${month}-01`);
      endDate.setMonth(endDate.getMonth() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    // Filter by type if provided
    if (type) {
      query.type = type;
    }

    const transactions = await Transaction.find(query).sort({ date: -1 });

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching transactions', error: error.message });
  }
});

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting transaction', error: error.message });
  }
});

// Get transaction summary
router.get('/summary', auth, async (req, res) => {
  try {
    const { month } = req.query;
    
    let matchQuery = { userId: req.userId };

    // Filter by month if provided
    if (month) {
      const startDate = new Date(`${month}-01`);
      const endDate = new Date(`${month}-01`);
      endDate.setMonth(endDate.getMonth() + 1);
      matchQuery.date = { $gte: startDate, $lt: endDate };
    }

    const summary = await Transaction.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    const income = summary.find(s => s._id === 'income')?.total || 0;
    const expense = summary.find(s => s._id === 'expense')?.total || 0;
    const savings = income - expense;

    res.json({
      income,
      expense,
      savings,
      balance: savings
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching summary', error: error.message });
  }
});

module.exports = router;
