const express = require('express');
const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Set or update budget
router.post('/', auth, async (req, res) => {
  try {
    const { monthlyLimit, month } = req.body;

    if (!monthlyLimit || !month) {
      return res.status(400).json({ message: 'Please provide monthlyLimit and month' });
    }

    // Check if budget already exists for this month
    let budget = await Budget.findOne({ userId: req.userId, month });

    if (budget) {
      budget.monthlyLimit = monthlyLimit;
    } else {
      budget = new Budget({
        userId: req.userId,
        monthlyLimit,
        month
      });
    }

    await budget.save();

    res.json({
      message: 'Budget set successfully',
      budget
    });
  } catch (error) {
    res.status(500).json({ message: 'Error setting budget', error: error.message });
  }
});

// Get budget for a specific month
router.get('/', auth, async (req, res) => {
  try {
    const { month } = req.query;

    if (!month) {
      // Default to current month
      const now = new Date();
      month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    }

    const budget = await Budget.findOne({ userId: req.userId, month });

    res.json({ budget: budget || null });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching budget', error: error.message });
  }
});

// Get budget summary (budget vs spending)
router.get('/summary', auth, async (req, res) => {
  try {
    const { month } = req.query;

    let targetMonth = month;
    if (!targetMonth) {
      const now = new Date();
      targetMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    }

    // Get budget for the month
    const budget = await Budget.findOne({ userId: req.userId, month: targetMonth });

    // Get total expenses for the month
    const startDate = new Date(`${targetMonth}-01`);
    const endDate = new Date(`${targetMonth}-01`);
    endDate.setMonth(endDate.getMonth() + 1);

    const expenseSummary = await Transaction.aggregate([
      {
        $match: {
          userId: req.userId,
          type: 'expense',
          date: { $gte: startDate, $lt: endDate }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' }
        }
      }
    ]);

    const totalSpent = expenseSummary[0]?.total || 0;
    const budgetLimit = budget?.monthlyLimit || 0;
    const remaining = budgetLimit - totalSpent;

    res.json({
      month: targetMonth,
      budgetLimit,
      totalSpent,
      remaining,
      isOverBudget: totalSpent > budgetLimit
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching budget summary', error: error.message });
  }
});

module.exports = router;
