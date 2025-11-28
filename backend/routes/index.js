import express from 'express';
import { healthCheck, getApiInfo } from '../controllers/healthController.js';

const router = express.Router();

// Health check route
router.get('/health', healthCheck);

// API info route
router.get('/', getApiInfo);

export default router;
