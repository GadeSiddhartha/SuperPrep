// routes/progress.js
const router = require('express').Router();
const { authenticate } = require('../middleware/auth');
const { saveProgress, getLatestProgress, getUserStats } = require('../controllers/progressController');

router.post('/save', authenticate, saveProgress);
router.get('/latest', authenticate, getLatestProgress);
router.get('/stats', authenticate, getUserStats);

module.exports = router;
