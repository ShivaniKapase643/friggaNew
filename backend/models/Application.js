const mongoose = require('mongoose');

const JOB_TYPES = ['Full-time', 'Internship', 'Part-time'];
const STATUSES = ['Applied', 'Interview', 'Selected', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true, trim: true, maxlength: 120 },
    jobRole: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, trim: true, maxlength: 120, default: '' },
    jobType: { type: String, enum: JOB_TYPES, default: 'Full-time' },
    appliedDate: { type: Date, required: true },
    status: { type: String, enum: STATUSES, default: 'Applied' },
    description: { type: String, trim: true, maxlength: 5000, default: '' },
    applicationLink: { type: String, trim: true, maxlength: 2048, default: '' },
    notes: { type: String, trim: true, maxlength: 5000, default: '' }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Application', applicationSchema);
module.exports.JOB_TYPES = JOB_TYPES;
module.exports.STATUSES = STATUSES;
