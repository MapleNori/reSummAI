import { validationResult } from 'express-validator';

/**
 * Middleware to validate request data against validation rules
 * @param {Array} validations - Array of validation rules
 * @returns {Function} Express middleware function
 */
export const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  };
};

/**
 * Custom validation for file uploads
 */
export const validateFile = (fieldName, allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'], maxSize = 10 * 1024 * 1024) => {
  return (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: `No ${fieldName} file uploaded`,
      });
    }

    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: `Invalid file type. Only ${allowedTypes.join(', ')} are allowed`,
      });
    }

    if (req.file.size > maxSize) {
      return res.status(400).json({
        success: false,
        message: `File size exceeds the limit of ${maxSize / (1024 * 1024)}MB`,
      });
    }

    next();
  };
};

/**
 * Middleware to check if required fields are present in the request body
 * @param {Array} requiredFields - Array of required field names
 * @returns {Function} Express middleware function
 */
export const requireFields = (requiredFields) => {
  return (req, res, next) => {
    const missingFields = [];
    const body = req.body || {};

    requiredFields.forEach(field => {
      if (!(field in body)) {
        missingFields.push(field);
      }
    });

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
        missingFields,
      });
    }

    next();
  };
};
