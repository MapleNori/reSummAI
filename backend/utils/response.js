/**
 * Success response helper
 * @param {Object} res - Express response object
 * @param {*} data - Data to send in the response
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code (default: 200)
 * @returns {Object} JSON response
 */
export const successResponse = (res, data = null, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Error response helper
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code (default: 500)
 * @param {*} errors - Additional error details
 * @returns {Object} JSON response
 */
export const errorResponse = (res, message = 'An error occurred', statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message,
  };

  if (errors) {
    // If it's a validation error from express-validator
    if (Array.isArray(errors)) {
      response.errors = errors;
    } else if (errors.name === 'ValidationError') {
      // Handle Mongoose validation errors
      response.errors = Object.values(errors.errors).map((err) => ({
        field: err.path,
        message: err.message,
      }));
    } else if (errors.name === 'MongoError' && errors.code === 11000) {
      // Handle duplicate key errors
      const field = Object.keys(errors.keyPattern)[0];
      response.message = `${field} already exists`;
      response.errors = [
        {
          field,
          message: `This ${field} is already in use`,
        },
      ];
    } else {
      response.errors = errors;
    }
  }

  return res.status(statusCode).json(response);
};

/**
 * Not found response helper
 * @param {Object} res - Express response object
 * @param {string} message - Not found message
 * @returns {Object} JSON response with 404 status
 */
export const notFoundResponse = (res, message = 'Resource not found') => {
  return errorResponse(res, message, 404);
};

/**
 * Validation error response helper
 * @param {Object} res - Express response object
 * @param {Array} errors - Array of validation errors
 * @param {string} message - Error message
 * @returns {Object} JSON response with 422 status
 */
export const validationErrorResponse = (
  res,
  errors,
  message = 'Validation failed'
) => {
  return res.status(422).json({
    success: false,
    message,
    errors: Array.isArray(errors) ? errors : [errors],
  });
};

/**
 * Unauthorized response helper
 * @param {Object} res - Express response object
 * @param {string} message - Unauthorized message
 * @returns {Object} JSON response with 401 status
 */
export const unauthorizedResponse = (res, message = 'Unauthorized') => {
  return errorResponse(res, message, 401);
};

/**
 * Forbidden response helper
 * @param {Object} res - Express response object
 * @param {string} message - Forbidden message
 * @returns {Object} JSON response with 403 status
 */
export const forbiddenResponse = (res, message = 'Forbidden') => {
  return errorResponse(res, message, 403);
};
