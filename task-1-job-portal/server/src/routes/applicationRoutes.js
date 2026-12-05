const express = require('express');
const {
  getMyApplications,
  deleteApplication,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/me', getMyApplications);
router.delete('/:id', deleteApplication);

module.exports = router;
