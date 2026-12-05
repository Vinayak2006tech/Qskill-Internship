const express = require('express');
const {
  getJobs,
  getJobById,
  createJob,
  deleteJob,
  applyToJob,
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createJobSchema, applyJobSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', protect, authorize('admin'), validate(createJobSchema), createJob);
router.delete('/:id', protect, authorize('admin'), deleteJob);
router.post('/:id/apply', protect, validate(applyJobSchema), applyToJob);

module.exports = router;
