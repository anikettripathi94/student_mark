const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: [true, 'Subject name is required'],
      trim: true,
      maxlength: [100, 'Subject name cannot exceed 100 characters'],
    },
    grade: {
      type: Number,
      required: [true, 'Grade is required'],
      min: [0, 'Grade cannot be less than 0'],
      max: [100, 'Grade cannot exceed 100'],
    },
    credits: {
      type: Number,
      default: 3,
      min: [1, 'Credits must be at least 1'],
      max: [6, 'Credits cannot exceed 6'],
    },
    semester: {
      type: String,
      trim: true,
      default: 'Spring 2025',
    },
  },
  { timestamps: true }
);

// Virtual: letter grade
gradeSchema.virtual('letterGrade').get(function () {
  if (this.grade >= 90) return 'A';
  if (this.grade >= 80) return 'B';
  if (this.grade >= 70) return 'C';
  if (this.grade >= 60) return 'D';
  return 'F';
});

// Virtual: grade points (4.0 scale)
gradeSchema.virtual('gradePoints').get(function () {
  if (this.grade >= 90) return 4.0;
  if (this.grade >= 80) return 3.0;
  if (this.grade >= 70) return 2.0;
  if (this.grade >= 60) return 1.0;
  return 0.0;
});

gradeSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Grade', gradeSchema);
