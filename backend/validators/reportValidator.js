import { body, param, query } from 'express-validator';

/**
 * Validation rules for report creation
 */
export const createReportValidation = [
  body('patientName')
    .trim()
    .notEmpty()
    .withMessage('Patient name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Patient name must be between 2 and 100 characters'),
    
  body('patientAge')
    .optional({ checkFalsy: true })
    .isInt({ min: 0, max: 120 })
    .withMessage('Age must be between 0 and 120'),
    
  body('patientGender')
    .optional({ checkFalsy: true })
    .isIn(['male', 'female', 'other', 'prefer not to say'])
    .withMessage('Invalid gender value'),
    
  body('testDate')
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage('Invalid date format. Use YYYY-MM-DD'),
    
  body('parameters')
    .isArray({ min: 1 })
    .withMessage('At least one parameter is required'),
    
  body('parameters.*.name')
    .trim()
    .notEmpty()
    .withMessage('Parameter name is required'),
    
  body('parameters.*.value')
    .notEmpty()
    .withMessage('Parameter value is required'),
    
  body('parameters.*.unit')
    .trim()
    .notEmpty()
    .withMessage('Parameter unit is required'),
    
  body('parameters.*.referenceRange')
    .optional({ checkFalsy: true })
    .trim(),
    
  body('notes')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes cannot exceed 1000 characters')
];

/**
 * Validation rules for report update
 */
export const updateReportValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid report ID'),
    
  body('patientName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Patient name must be between 2 and 100 characters'),
    
  body('patientAge')
    .optional()
    .isInt({ min: 0, max: 120 })
    .withMessage('Age must be between 0 and 120'),
    
  body('patientGender')
    .optional()
    .isIn(['male', 'female', 'other', 'prefer not to say'])
    .withMessage('Invalid gender value'),
    
  body('testDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format. Use YYYY-MM-DD'),
    
  body('parameters')
    .optional()
    .isArray({ min: 1 })
    .withMessage('Parameters must be a non-empty array'),
    
  body('parameters.*.name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Parameter name cannot be empty'),
    
  body('parameters.*.value')
    .optional()
    .notEmpty()
    .withMessage('Parameter value cannot be empty'),
    
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes cannot exceed 1000 characters')
];

/**
 * Validation rules for report ID parameter
 */
export const reportIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid report ID')
];

/**
 * Validation rules for report query parameters
 */
export const reportQueryValidation = [
  query('patientName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Patient name must be between 2 and 100 characters'),
    
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid start date format. Use YYYY-MM-DD'),
    
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date format. Use YYYY-MM-DD'),
    
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer')
    .toInt(),
    
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
    .toInt()
];
