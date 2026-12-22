const mongoose = require('mongoose');
const Application = require('../models/Application');
const { JOB_TYPES, STATUSES } = require('../models/Application');

function validatePayload(payload, { partial = false } = {}) {
  const errors = [];
  const required = ['companyName', 'jobRole', 'appliedDate'];

  for (const field of required) {
    if (!partial || Object.prototype.hasOwnProperty.call(payload, field)) {
      const value = payload[field];
      if (value === undefined || value === null || String(value).trim() === '') {
        errors.push({ field, message: `${field === 'appliedDate' ? 'Application date' : field === 'companyName' ? 'Company name' : 'Job role'} is required.` });
      }
    }
  }

  if (payload.appliedDate !== undefined && Number.isNaN(new Date(payload.appliedDate).getTime())) {
    errors.push({ field: 'appliedDate', message: 'Enter a valid application date.' });
  }
  if (payload.status !== undefined && !STATUSES.includes(payload.status)) {
    errors.push({ field: 'status', message: 'Choose a valid application status.' });
  }
  if (payload.jobType !== undefined && !JOB_TYPES.includes(payload.jobType)) {
    errors.push({ field: 'jobType', message: 'Choose a valid job type.' });
  }
  if (payload.applicationLink) {
    try {
      const url = new URL(payload.applicationLink);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsupported protocol');
    } catch {
      errors.push({ field: 'applicationLink', message: 'Enter a valid URL beginning with http:// or https://.' });
    }
  }

  return errors;
}

function validId(id) {
  return mongoose.isValidObjectId(id);
}

async function createApplication(req, res, next) {
  try {
    const errors = validatePayload(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, message: 'Please correct the application details.', errors });
    }
    const application = await Application.create(req.body);
    res.status(201).json({ success: true, message: 'Application created successfully.', data: application });
  } catch (error) {
    next(error);
  }
}

async function getApplications(req, res, next) {
  try {
    const { q = '', status, jobType } = req.query;
    if (typeof q !== 'string') return res.status(400).json({ success: false, message: 'Search query must be plain text.' });
    if (status && !STATUSES.includes(status)) return res.status(400).json({ success: false, message: 'Choose a valid application status.' });
    if (jobType && !JOB_TYPES.includes(jobType)) return res.status(400).json({ success: false, message: 'Choose a valid job type.' });
    const filter = {};
    if (status) filter.status = status;
    if (jobType) filter.jobType = jobType;
    if (q.trim()) {
      const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { companyName: { $regex: escaped, $options: 'i' } },
        { jobRole: { $regex: escaped, $options: 'i' } }
      ];
    }
    const applications = await Application.find(filter).sort({ appliedDate: -1, createdAt: -1 });
    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
}

async function getApplication(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'The application ID is invalid.' });
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
}

async function updateApplication(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'The application ID is invalid.' });
    const allowed = ['companyName', 'jobRole', 'location', 'jobType', 'appliedDate', 'status', 'description', 'applicationLink', 'notes'];
    const payload = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const errors = validatePayload(payload, { partial: true });
    if (errors.length) return res.status(400).json({ success: false, message: 'Please correct the application details.', errors });
    const application = await Application.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, message: 'Application updated successfully.', data: application });
  } catch (error) {
    next(error);
  }
}

async function deleteApplication(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'The application ID is invalid.' });
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, message: 'Application deleted successfully.', data: { id: application.id } });
  } catch (error) {
    next(error);
  }
}

async function getStats(req, res, next) {
  try {
    const [total, byStatus] = await Promise.all([
      Application.countDocuments(),
      Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }])
    ]);
    const counts = Object.fromEntries(byStatus.map(({ _id, count }) => [_id, count]));
    res.json({
      success: true,
      data: {
        total,
        applied: counts.Applied || 0,
        interview: counts.Interview || 0,
        selected: counts.Selected || 0,
        rejected: counts.Rejected || 0
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { createApplication, getApplications, getApplication, updateApplication, deleteApplication, getStats };
