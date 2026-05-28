const { pool } = require('../config/db');

const saveProgress = async (req, res, next) => {
  try {
    const { technologySlug, questionId, actionType, metadata } = req.body;
    const qId = questionId || null;
    const aType = actionType || 'viewed';
    const meta = JSON.stringify(metadata || {});

    let query = 'SELECT id FROM user_progress WHERE user_id = ? AND technology_slug = ?';
    const params = [req.user.id, technologySlug];
    
    if (qId) {
      query += ' AND question_id = ?';
      params.push(qId);
    } else {
      query += ' AND question_id IS NULL';
    }

    const [existing] = await pool.execute(query, params);

    if (existing.length > 0) {
      await pool.execute(
        'UPDATE user_progress SET action_type = ?, metadata = ?, updated_at = NOW() WHERE id = ?',
        [aType, meta, existing[0].id]
      );
    } else {
      await pool.execute(
        `INSERT INTO user_progress (user_id, technology_slug, question_id, action_type, metadata)
         VALUES (?, ?, ?, ?, ?)`,
        [req.user.id, technologySlug, qId, aType, meta]
      );
    }

    res.json({ success: true, message: 'Progress saved.' });
  } catch (err) {
    next(err);
  }
};

const getLatestProgress = async (req, res, next) => {
  try {
    // Get the most recent activity per technology
    const [recentActivities] = await pool.execute(
      `SELECT 
        up.technology_slug,
        t.name as technology_name,
        t.icon,
        t.color,
        MAX(up.updated_at) as last_activity,
        COUNT(*) as questions_viewed,
        up.metadata
       FROM user_progress up
       LEFT JOIN technologies t ON up.technology_slug = t.slug
       WHERE up.user_id = ?
       GROUP BY up.technology_slug, t.name, t.icon, t.color, up.metadata
       ORDER BY last_activity DESC
       LIMIT 5`,
      [req.user.id]
    );

    // Get the very last question viewed
    const [lastQuestion] = await pool.execute(
      `SELECT up.*, iq.question, iq.level, t.name as technology_name, t.icon, t.color, t.slug
       FROM user_progress up
       LEFT JOIN interview_questions iq ON up.question_id = iq.id
       LEFT JOIN technologies t ON up.technology_slug = t.slug
       WHERE up.user_id = ? AND up.question_id IS NOT NULL
       ORDER BY up.updated_at DESC
       LIMIT 1`,
      [req.user.id]
    );

    // Get stats
    const [[stats]] = await pool.execute(
      `SELECT
        COUNT(DISTINCT technology_slug) as technologies_started,
        COUNT(*) as total_questions_viewed,
        COUNT(CASE WHEN action_type = 'completed' THEN 1 END) as completed,
        COUNT(CASE WHEN DATE(updated_at) = CURDATE() THEN 1 END) as today_count
       FROM user_progress WHERE user_id = ?`,
      [req.user.id]
    );

    // Daily goal
    const [[dailyGoal]] = await pool.execute(
      'SELECT * FROM daily_goals WHERE user_id = ? AND goal_date = CURDATE()',
      [req.user.id]
    );

    res.json({
      success: true,
      data: {
        recentActivities,
        lastQuestion: lastQuestion[0] || null,
        stats,
        dailyGoal: dailyGoal || { questions_target: 5, questions_completed: 0, streak_count: 0 },
      },
    });
  } catch (err) {
    next(err);
  }
};

const getUserStats = async (req, res, next) => {
  try {
    const [[stats]] = await pool.execute(
      `SELECT
        COUNT(DISTINCT technology_slug) as technologies_started,
        COUNT(*) as total_viewed,
        COUNT(CASE WHEN action_type = 'completed' THEN 1 END) as completed,
        COUNT(CASE WHEN action_type = 'bookmarked' THEN 1 END) as bookmarked
       FROM user_progress WHERE user_id = ?`,
      [req.user.id]
    );

    const [byTech] = await pool.execute(
      `SELECT technology_slug, COUNT(*) as count, MAX(updated_at) as last_activity
       FROM user_progress WHERE user_id = ?
       GROUP BY technology_slug ORDER BY count DESC`,
      [req.user.id]
    );

    const [streak] = await pool.execute(
      `SELECT streak_count FROM daily_goals WHERE user_id = ? ORDER BY goal_date DESC LIMIT 1`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: { ...stats, byTechnology: byTech, streakCount: streak[0]?.streak_count || 0 },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { saveProgress, getLatestProgress, getUserStats };
