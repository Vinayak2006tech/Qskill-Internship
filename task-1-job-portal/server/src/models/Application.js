const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    coverNote: {
      type: String,
      trim: true,
      maxlength: [500, 'Cover note cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['submitted', 'reviewing', 'shortlisted', 'rejected'],
      default: 'submitted',
    },
  },
  { timestamps: true }
);

// Prevent duplicate applications from the same user for the same job
applicationSchema.index({ user: 1, job: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
