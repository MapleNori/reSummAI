/**
 * @desc    Health check endpoint
 * @route   GET /api/health
 * @access  Public
 */
export const healthCheck = (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    nodeVersion: process.version,
    memoryUsage: process.memoryUsage(),
  });
};

/**
 * @desc    API info endpoint
 * @route   GET /api
 * @access  Public
 */
export const getApiInfo = (req, res) => {
  res.status(200).json({
    name: 'Medical Report AI Analyzer API',
    version: '1.0.0',
    description: 'API for analyzing medical reports using AI',
    endpoints: {
      health: '/api/health',
      analyze: {
        method: 'POST',
        path: '/api/reports/analyze',
        description: 'Analyze a medical report',
        request: {
          type: 'multipart/form-data',
          body: {
            report: 'Medical report file (image or PDF)'
          }
        },
        response: {
          success: 'boolean',
          data: 'Array of analyzed parameters with status and recommendations'
        }
      }
    },
    documentation: 'Add your documentation URL here'
  });
};
