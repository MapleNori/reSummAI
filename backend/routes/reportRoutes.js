import express from 'express';
import { analyzeReport } from '../controllers/reportController.js';

const router = express.Router();

// @route   POST /api/reports/analyze
// @desc    Analyze medical report
// @access  Public
router.post('/analyze', analyzeReport);

export { router };
