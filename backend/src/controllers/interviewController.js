const { pool } = require('../config/db');

const getQuestions = async (req, res, next) => {
  try {
    const { technology, level, category } = req.query;
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    if (page < 1) page = 1;
    if (limit < 1 || limit > 100) limit = 10;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM interview_questions WHERE 1=1';
    const params = [];

    if (technology) { query += ' AND technology_slug = ?'; params.push(technology); }
    if (level) { query += ' AND level = ?'; params.push(level); }
    if (category) { query += ' AND category = ?'; params.push(category); }

    const [countResult] = await pool.execute(
      query.replace('SELECT *', 'SELECT COUNT(*) as total'),
      params
    );

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [questions] = await pool.query(query, params);

    res.json({
      success: true,
      data: questions,
      pagination: {
        page,
        limit,
        total: countResult[0].total,
        pages: Math.ceil(countResult[0].total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

const getQuestionByTechAndLevel = async (req, res, next) => {
  try {
    const { technology, level } = req.params;
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    if (page < 1) page = 1;
    if (limit < 1 || limit > 100) limit = 10;
    const offset = (page - 1) * limit;

    const [questions] = await pool.query(
      `SELECT id, question, answer, level, category, tags 
       FROM interview_questions 
       WHERE technology_slug = ? AND level = ?
       ORDER BY id ASC
       LIMIT ? OFFSET ?`,
      [technology, level, limit, offset]
    );

    const [[{ total }]] = await pool.execute(
      'SELECT COUNT(*) as total FROM interview_questions WHERE technology_slug = ? AND level = ?',
      [technology, level]
    );

    res.json({
      success: true,
      technology,
      level,
      data: questions,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

const getQuestionById = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM interview_questions WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Question not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
};

const getSavedQuestions = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    if (page < 1) page = 1;
    if (limit < 1 || limit > 100) limit = 10;
    const offset = (page - 1) * limit;

    const [questions] = await pool.query(
      `SELECT sq.*, iq.question as original_question, iq.answer as original_answer, iq.level, iq.category
       FROM saved_questions sq
       LEFT JOIN interview_questions iq ON sq.question_id = iq.id
       WHERE sq.user_id = ?
       ORDER BY sq.created_at DESC
       LIMIT ? OFFSET ?`,
      [req.user.id, limit, offset]
    );

    const [[{ total }]] = await pool.execute(
      'SELECT COUNT(*) as total FROM saved_questions WHERE user_id = ?',
      [req.user.id]
    );

    res.json({ 
      success: true, 
      data: questions,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    next(err);
  }
};

const saveQuestion = async (req, res, next) => {
  try {
    const { questionId, customQuestion, customAnswer, technologySlug, level, source } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO saved_questions (user_id, question_id, custom_question, custom_answer, technology_slug, level, source)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, questionId || null, customQuestion || null, customAnswer || null, technologySlug, level || null, source || 'platform']
    );

    res.status(201).json({ success: true, message: 'Question saved!', id: result.insertId });
  } catch (err) {
    next(err);
  }
};

const markQuestionAnswered = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.execute(
      'UPDATE saved_questions SET is_answered = TRUE WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    // Update daily goal
    await pool.execute(
      `INSERT INTO daily_goals (user_id, goal_date, questions_completed)
       VALUES (?, CURDATE(), 1)
       ON DUPLICATE KEY UPDATE questions_completed = questions_completed + 1`,
      [req.user.id]
    );

    res.json({ success: true, message: 'Marked as answered!' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getQuestions,
  getQuestionByTechAndLevel,
  getQuestionById,
  getSavedQuestions,
  saveQuestion,
  markQuestionAnswered,
};
