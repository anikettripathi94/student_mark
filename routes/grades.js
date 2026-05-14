const express = require('express');
const router = express.Router();
const Grade = require('../models/Grade');

// GET all grades + GPA summary
router.get('/', async (req, res) => {
  try {
    const grades = await Grade.find().sort({ createdAt: -1 });

    // Calculate GPA
    let totalWeightedPoints = 0;
    let totalCredits = 0;
    grades.forEach((g) => {
      totalWeightedPoints += g.gradePoints * g.credits;
      totalCredits += g.credits;
    });
    const gpa = totalCredits > 0 ? (totalWeightedPoints / totalCredits).toFixed(2) : '0.00';

    res.json({ success: true, data: grades, gpa, totalCredits, count: grades.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single grade
router.get('/:id', async (req, res) => {
  try {
    const grade = await Grade.findById(req.params.id);
    if (!grade) return res.status(404).json({ success: false, message: 'Grade not found' });
    res.json({ success: true, data: grade });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create grade
router.post('/', async (req, res) => {
  try {
    const { subject, grade, credits, semester } = req.body;
    const newGrade = await Grade.create({ subject, grade, credits, semester });
    res.status(201).json({ success: true, data: newGrade, message: 'Subject added successfully' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update grade
router.put('/:id', async (req, res) => {
  try {
    const { subject, grade, credits, semester } = req.body;
    const updated = await Grade.findByIdAndUpdate(
      req.params.id,
      { subject, grade, credits, semester },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Grade not found' });
    res.json({ success: true, data: updated, message: 'Grade updated successfully' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE grade
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Grade.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Grade not found' });
    res.json({ success: true, message: `"${deleted.subject}" removed successfully` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
