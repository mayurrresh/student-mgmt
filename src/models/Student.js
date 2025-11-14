import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Define the Student Schema
const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a student name'],
    trim: true,
    maxlength: [60, 'Name cannot be more than 60 characters'],
    minlength: [2, 'Name must be at least 2 characters'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email address'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // ✅ simple and reliable email regex
      'Please provide a valid email address'
    ],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false, // 👈 hides password by default in queries
  },
  age: {
    type: Number,
    required: [true, 'Please provide student age'],
    min: [5, 'Age must be at least 5 years'],
    max: [100, 'Age cannot be more than 100 years'],
  },
  course: {
    type: String,
    required: [true, 'Please provide a course name'],
    trim: true,
    maxlength: [100, 'Course name cannot be more than 100 characters'],
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
  role: {
    type: String,
    default: 'student',
  }
}, {
  timestamps: true, // Adds createdAt and updatedAt fields automatically
});

// ✅ Hash password automatically before saving (optional safety)
StudentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Create indexes for better query performance
StudentSchema.index({ createdAt: -1 });

// Export the model
export default mongoose.models.Student || mongoose.model('Student', StudentSchema);
