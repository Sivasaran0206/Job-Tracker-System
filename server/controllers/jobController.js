import { validationResult } from 'express-validator';
import Job from '../models/Job.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Get all jobs (only logged-in user's jobs)
// @route   GET /api/jobs
// @access  Private
export const getJobs = asyncHandler(async (req, res) => {
  const {
    status,
    company,
    search,
    sortBy = 'createdAt',
    order = 'desc',
    page = 1,
    limit = 10
  } = req.query;

  const queryObj = {
    user: req.user._id
  };

  if (status) {
    queryObj.status = status;
  }

  if (company) {
    queryObj.company = { $regex: company, $options: 'i' };
  }

  if (search) {
    queryObj.$or = [
      { company: { $regex: search, $options: 'i' } },
      { position: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const jobs = await Job.find(queryObj)
    .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
    .skip(skip)
    .limit(Number(limit));

  const total = await Job.countDocuments(queryObj);

  res.status(200).json({
    success: true,
    count: jobs.length,
    total,
    pagination: {
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      limit: Number(limit)
    },
    data: jobs
  });
});


// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private
export const getJob = asyncHandler(async (req, res, next) => {

  const job = await Job.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!job) {
    return next(new ApiError(`Job not found`, 404));
  }

  res.status(200).json({
    success: true,
    data: job
  });

});


// @desc    Create new job
// @route   POST /api/jobs
// @access  Private
export const createJob = asyncHandler(async (req, res) => {

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const job = await Job.create({
    ...req.body,
    user: req.user._id
  });

  res.status(201).json({
    success: true,
    data: job
  });

});


// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private
export const updateJob = asyncHandler(async (req, res, next) => {

  let job = await Job.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!job) {
    return next(new ApiError(`Job not found`, 404));
  }

  job = await Job.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    data: job
  });

});


// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private
export const deleteJob = asyncHandler(async (req, res, next) => {

  const job = await Job.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!job) {
    return next(new ApiError(`Job not found`, 404));
  }

  await job.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });

});


// @desc    Get job statistics
// @route   GET /api/jobs/stats/overview
// @access  Private
export const getStats = asyncHandler(async (req, res) => {

  const stats = await Job.aggregate([
    {
      $match: { user: req.user._id }
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);

  const totalApplications = await Job.countDocuments({
    user: req.user._id
  });

  const companyStats = await Job.aggregate([
    {
      $match: { user: req.user._id }
    },
    {
      $group: {
        _id: '$company',
        count: { $sum: 1 }
      }
    },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalApplications,
      statusBreakdown: stats,
      topCompanies: companyStats
    }
  });

});