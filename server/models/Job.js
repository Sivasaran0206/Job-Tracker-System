import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    // 👇 Link job to logged-in user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [100, 'Company name cannot exceed 100 characters']
    },

    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
      maxlength: [100, 'Position cannot exceed 100 characters']
    },

    status: {
      type: String,
      enum: {
        values: ['applied', 'interview', 'offer', 'rejected', 'withdrawn'],
        message: 'Status must be applied, interview, offer, rejected, or withdrawn'
      },
      default: 'applied'
    },

    location: {
      type: String,
      trim: true,
      maxlength: [100, 'Location cannot exceed 100 characters']
    },

    salary: {
      type: String,
      trim: true
    },

    jobType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship', 'remote'],
      default: 'full-time'
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters']
    },

    url: {
      type: String,
      trim: true,
      match: [
        /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
        'Please enter a valid URL'
      ]
    },

    contactEmail: {
      type: String,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email'
      ]
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Search index
jobSchema.index({ company: 'text', position: 'text', notes: 'text' });

// Filter index
jobSchema.index({ status: 1, company: 1 });

// 👇 Optional but useful index for user jobs
jobSchema.index({ user: 1 });

const Job = mongoose.model('Job', jobSchema);

export default Job;