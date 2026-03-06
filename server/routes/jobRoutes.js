import express from 'express';
import { body } from 'express-validator';
import protect from '../middleware/protect.js';

import {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getStats
} from '../controllers/jobController.js';

const router = express.Router();

// Validation rules
const jobValidation = [
  body('company').notEmpty().withMessage('Company is required'),
  body('position').notEmpty().withMessage('Position is required'),
  body('status')
    .optional()
    .isIn(['applied', 'interview', 'offer', 'rejected', 'withdrawn']),
  body('jobType')
    .optional()
    .isIn(['full-time', 'part-time', 'contract', 'internship', 'remote']),
  body('contactEmail')
    .optional()
    .isEmail()
    .withMessage('Valid email required')
];

// Protected routes
router.route('/')
  .get(protect, getJobs)
  .post(protect, jobValidation, createJob);

router.route('/stats/overview')
  .get(protect, getStats);

router.route('/:id')
  .get(protect, getJob)
  .put(protect, jobValidation, updateJob)
  .delete(protect, deleteJob);

export default router;