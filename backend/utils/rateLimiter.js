import rateLimit from 'express-rate-limit';

/**
 * Create a rate limiter middleware
 * @param {Object} options - Rate limiting options
 * @param {number} options.windowMs - Time window in milliseconds (default: 15 minutes)
 * @param {number} options.max - Maximum number of requests within the window (default: 100)
 * @param {string} options.message - Error message when rate limit is exceeded
 * @returns {Function} Express middleware function
 */
export const createRateLimiter = (options = {}) => {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    max = 100, // limit each IP to 100 requests per windowMs
    message = 'Too many requests from this IP, please try again later',
  } = options;

  return rateLimit({
    windowMs,
    max,
    message: { success: false, message },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  });
};

// Default rate limiter (100 requests per 15 minutes)
export const defaultRateLimiter = createRateLimiter();

// Strict rate limiter (10 requests per minute)
export const strictRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: 'Too many requests, please try again in a minute',
});

// API key rate limiter (1000 requests per hour)
export const apiKeyRateLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 1000,
  message: 'Too many requests, please try again later',
});

// Export the rate limiter middleware
export default defaultRateLimiter;
