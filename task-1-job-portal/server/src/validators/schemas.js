const { z } = require('zod');
const { JOB_TYPES } = require('../models/Job');

const registerSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name cannot exceed 80 characters'),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address'),
  password: z
    .string({ required_error: 'Password is required' })
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password cannot exceed 100 characters'),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address'),
  password: z
    .string({ required_error: 'Password is required' })
    .min(1, 'Password is required'),
});

const createJobSchema = z.object({
  title: z
    .string({ required_error: 'Job title is required' })
    .trim()
    .min(2, 'Title must be at least 2 characters')
    .max(120, 'Title cannot exceed 120 characters'),
  company: z
    .string({ required_error: 'Company name is required' })
    .trim()
    .min(2, 'Company must be at least 2 characters')
    .max(100, 'Company cannot exceed 100 characters'),
  location: z
    .string({ required_error: 'Location is required' })
    .trim()
    .min(2, 'Location must be at least 2 characters')
    .max(100, 'Location cannot exceed 100 characters'),
  type: z.enum(JOB_TYPES, {
    errorMap: () => ({
      message: 'Type must be full-time, part-time, remote, or internship',
    }),
  }),
  salary: z
    .string()
    .trim()
    .max(80, 'Salary cannot exceed 80 characters')
    .optional()
    .default('Competitive'),
  description: z
    .string({ required_error: 'Description is required' })
    .trim()
    .min(20, 'Description must be at least 20 characters')
    .max(5000, 'Description cannot exceed 5000 characters'),
  requirements: z
    .array(z.string().trim().min(1))
    .optional()
    .default([]),
});

const applyJobSchema = z.object({
  coverNote: z
    .string()
    .trim()
    .max(500, 'Cover note cannot exceed 500 characters')
    .optional()
    .default(''),
});

module.exports = {
  registerSchema,
  loginSchema,
  createJobSchema,
  applyJobSchema,
};
