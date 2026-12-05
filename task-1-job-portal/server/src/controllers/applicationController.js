const Application = require('../models/Application');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ user: req.user._id })
    .populate('job')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    applications,
  });
});

const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  if (application.user.toString() !== req.user._id.toString()) {
    throw new AppError(
      'You can only withdraw your own applications.',
      403
    );
  }

  await application.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Application withdrawn.',
  });
});

module.exports = {
  getMyApplications,
  deleteApplication,
};
