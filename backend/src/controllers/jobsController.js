const { pool } = require('../config/db');

// Curated mock trending jobs - replace with real Jobs API (Adzuna, JSearch, etc.)
const TRENDING_JOBS = [
  { id: 1, title: 'Senior React Developer', company: 'TechCorp India', location: 'Bangalore, India', type: 'Full-time', salary: '₹18-28 LPA', skills: ['React', 'TypeScript', 'Node.js'], logo: '⚛️', postedDays: 1, remote: true },
  { id: 2, title: 'Full Stack Engineer', company: 'Startopia', location: 'Hyderabad, India', type: 'Full-time', salary: '₹12-20 LPA', skills: ['React', 'Node.js', 'MySQL'], logo: '🚀', postedDays: 2, remote: false },
  { id: 3, title: 'Backend Developer (Node.js)', company: 'FinEdge', location: 'Mumbai, India', type: 'Full-time', salary: '₹14-22 LPA', skills: ['Node.js', 'PostgreSQL', 'Redis'], logo: '💼', postedDays: 1, remote: true },
  { id: 4, title: 'Frontend Developer', company: 'DesignWave', location: 'Pune, India', type: 'Full-time', salary: '₹10-16 LPA', skills: ['React', 'CSS', 'JavaScript'], logo: '🎨', postedDays: 3, remote: false },
  { id: 5, title: 'Python Developer', company: 'DataMinds', location: 'Chennai, India', type: 'Full-time', salary: '₹12-18 LPA', skills: ['Python', 'Django', 'PostgreSQL'], logo: '🐍', postedDays: 2, remote: true },
  { id: 6, title: 'DevOps Engineer', company: 'CloudNest', location: 'Bangalore, India', type: 'Full-time', salary: '₹16-26 LPA', skills: ['Docker', 'Kubernetes', 'AWS'], logo: '⎈', postedDays: 1, remote: true },
  { id: 7, title: 'Software Engineer - Fresher', company: 'Wipro', location: 'Multiple Locations', type: 'Full-time', salary: '₹3.5-5 LPA', skills: ['Java', 'Python', 'DSA'], logo: '🏢', postedDays: 5, remote: false },
  { id: 8, title: 'React Native Developer', company: 'MobileFirst', location: 'Remote', type: 'Full-time', salary: '₹10-18 LPA', skills: ['React Native', 'TypeScript', 'REST API'], logo: '📱', postedDays: 2, remote: true },
  { id: 9, title: 'System Design Engineer', company: 'ScaleUp', location: 'Bangalore, India', type: 'Full-time', salary: '₹25-40 LPA', skills: ['System Design', 'Java', 'Distributed Systems'], logo: '🏗️', postedDays: 1, remote: false },
  { id: 10, title: 'AI/ML Engineer', company: 'NeuralTech', location: 'Hyderabad, India', type: 'Full-time', salary: '₹20-35 LPA', skills: ['Python', 'TensorFlow', 'LLMs'], logo: '🤖', postedDays: 3, remote: true },
];

const getTrendingJobs = async (req, res, next) => {
  try {
    const { skills, location, limit = 10 } = req.query;
    let jobs = [...TRENDING_JOBS];

    if (skills) {
      const skillList = skills.split(',').map(s => s.trim().toLowerCase());
      jobs = jobs.filter(job =>
        job.skills.some(s => skillList.some(skill => s.toLowerCase().includes(skill)))
      );
    }

    if (location) {
      jobs = jobs.filter(job =>
        job.location.toLowerCase().includes(location.toLowerCase()) || job.remote
      );
    }

    res.json({
      success: true,
      data: jobs.slice(0, parseInt(limit)),
      total: jobs.length,
      source: 'curated',
    });
  } catch (err) {
    next(err);
  }
};

const getJobsByTechnology = async (req, res, next) => {
  try {
    const { technology } = req.params;
    const jobs = TRENDING_JOBS.filter(job =>
      job.skills.some(s => s.toLowerCase().includes(technology.toLowerCase()))
    );
    res.json({ success: true, data: jobs });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTrendingJobs, getJobsByTechnology };
