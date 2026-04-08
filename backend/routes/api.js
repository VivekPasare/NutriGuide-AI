const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const profileController = require('../controllers/profileController');
const historyController = require('../controllers/historyController');
const goalsController = require('../controllers/goalsController');

// Simple middleware to simulate protected routes
const authMiddleware = (req, res, next) => {
    if (!req.headers['user-id']) {
        return res.status(401).json({ error: "Missing Authentication Token. Please login." });
    }
    next();
};

// AI Routes
router.post('/analyze-food', authMiddleware, aiController.analyzeFood);
router.post('/recommend-meal', authMiddleware, aiController.generateMealRecommendation);

// Profile
router.get('/profile', authMiddleware, profileController.getProfile);
router.post('/profile', authMiddleware, profileController.saveProfile);

// History
router.get('/history', authMiddleware, historyController.getHistory);
router.post('/log-progress', authMiddleware, historyController.logProgress);

// Targets / Goals
router.get('/goals', authMiddleware, goalsController.getGoals);
router.post('/goals', authMiddleware, goalsController.addGoal);

module.exports = router;
