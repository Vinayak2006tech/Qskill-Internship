const Job = require('../models/Job');
const Application = require('../models/Application');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const getJobs = asyncHandler(async (req, res) => {
  const {
    search = '',
    location = '',
    type = '',
    page = '1',
    limit = '6',
  } = req.query;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 6));

  const filter = {};

  if (search && search.trim()) {
    const safeSearch = escapeRegex(search.trim());
    const regex = new RegExp(safeSearch, 'i');
    filter.$or = [
      { title: regex },
      { company: regex },
      { description: regex },
      { location: regex },
    ];
  }

  if (location && location.trim()) {
    filter.location = new RegExp(escapeRegex(location.trim()), 'i');
  }

  if (type && type.trim()) {
    filter.type = type.trim().toLowerCase();
  }

  const [jobs, total, locations] = await Promise.all([
    Job.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .populate('createdBy', 'name'),
    Job.countDocuments(filter),
    Job.distinct('location'),
  ]);

  res.status(200).json({
    success: true,
    jobs,
    locations: locations.sort(),
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.max(1, Math.ceil(total / limitNum)),
    },
  });
});

const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate('createdBy', 'name');
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  res.status(200).json({
    success: true,
    job,
  });
});

const createJob = asyncHandler(async (req, res) => {
  const job = await Job.create({
    ...req.body,
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: 'Job posting published.',
    job,
  });
});

const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  await Application.deleteMany({ job: job._id });
  await job.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Job posting removed.',
  });
});

const applyToJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  const existing = await Application.findOne({
    user: req.user._id,
    job: job._id,
  });

  if (existing) {
    throw new AppError('You have already applied to this role.', 409);
  }

  const application = await Application.create({
    user: req.user._id,
    job: job._id,
    coverNote: req.body.coverNote || '',
  });

  await application.populate('job');

  res.status(201).json({
    success: true,
    message: 'Application sent. Fingers crossed!',
    application,
  });
});

module.exports = {
  getJobs,
  getJobById,
  createJob,
  deleteJob,
  applyToJob,
};
