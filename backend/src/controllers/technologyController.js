const { pool } = require('../config/db');

const getAllTechnologies = async (req, res, next) => {
  try {
    const { category, trending } = req.query;
    let query = 'SELECT * FROM technologies WHERE 1=1';
    const params = [];

    if (category) { query += ' AND category = ?'; params.push(category); }
    if (trending === 'true') { query += ' AND is_trending = TRUE'; }

    query += ' ORDER BY is_trending DESC, name ASC';
    const [technologies] = await pool.execute(query, params);

    res.json({ success: true, data: technologies });
  } catch (err) {
    next(err);
  }
};

const getTechnologyBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const [rows] = await pool.execute('SELECT * FROM technologies WHERE slug = ?', [slug]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Technology not found.' });

    // Get question counts by level
    const [levelCounts] = await pool.execute(
      'SELECT level, COUNT(*) as count FROM interview_questions WHERE technology_slug = ? GROUP BY level',
      [slug]
    );

    // Get resources
    const [resources] = await pool.execute(
      'SELECT * FROM resources WHERE technology_slug = ? ORDER BY type',
      [slug]
    );

    // Get roadmaps
    const [roadmaps] = await pool.execute(
      'SELECT id, title, description, level, estimated_weeks FROM roadmaps WHERE technology_slug = ?',
      [slug]
    );

    res.json({
      success: true,
      data: {
        ...rows[0],
        questionCounts: levelCounts.reduce((acc, r) => ({ ...acc, [r.level]: r.count }), {}),
        resources,
        roadmaps,
      },
    });
  } catch (err) {
    next(err);
  }
};

const getResources = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { type } = req.query;
    let query = 'SELECT * FROM resources WHERE technology_slug = ?';
    const params = [slug];
    if (type) { query += ' AND type = ?'; params.push(type); }
    query += ' ORDER BY type, title';
    const [resources] = await pool.execute(query, params);
    res.json({ success: true, data: resources });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllTechnologies, getTechnologyBySlug, getResources };
