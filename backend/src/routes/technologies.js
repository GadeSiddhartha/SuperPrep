const router = require('express').Router();
const { getAllTechnologies, getTechnologyBySlug, getResources } = require('../controllers/technologyController');
const { authenticate } = require('../middleware/auth');
const { generateTechExplanation } = require('../services/geminiService');

router.get('/', getAllTechnologies);
router.get('/:slug', getTechnologyBySlug);
router.get('/:slug/resources', getResources);

// AI explanation for a concept
router.post('/:slug/explain', authenticate, async (req, res, next) => {
  try {
    const { concept } = req.body;
    if (!concept) return res.status(400).json({ success: false, message: 'Concept required.' });
    const explanation = await generateTechExplanation(concept, req.params.slug);
    res.json({ success: true, data: { explanation } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
