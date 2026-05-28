const router = require('express').Router();
const { getTrendingJobs, getJobsByTechnology } = require('../controllers/jobsController');

router.get('/trending', getTrendingJobs);
router.get('/tech/:technology', getJobsByTechnology);

module.exports = router;
