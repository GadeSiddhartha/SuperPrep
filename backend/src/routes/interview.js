const router = require('express').Router();
const { authenticate } = require('../middleware/auth');
const {
  getQuestions,
  getQuestionByTechAndLevel,
  getQuestionById,
  getSavedQuestions,
  saveQuestion,
  markQuestionAnswered,
} = require('../controllers/interviewController');
const { generateMockInterviewFeedback } = require('../services/geminiService');

router.get('/questions', getQuestions);
router.get('/questions/:technology/:level', getQuestionByTechAndLevel);
router.get('/question/:id', getQuestionById);
router.get('/saved', authenticate, getSavedQuestions);
router.post('/save', authenticate, saveQuestion);
router.patch('/saved/:id/answered', authenticate, markQuestionAnswered);

// AI Mock Interview feedback
router.post('/feedback', authenticate, async (req, res, next) => {
  try {
    const { question, userAnswer } = req.body;
    if (!question || !userAnswer) {
      return res.status(400).json({ success: false, message: 'Question and answer required.' });
    }
    const feedback = await generateMockInterviewFeedback(question, userAnswer);
    res.json({ success: true, data: feedback });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
