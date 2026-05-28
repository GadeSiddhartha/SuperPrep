const { pool } = require('../config/db');
const { extractTextFromFile } = require('../services/resumeService');
const { generateInterviewQuestions } = require('../services/geminiService');

const uploadAndAnalyze = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a PDF or DOCX file.' });
    }

    // Extract text from file
    const { text, skills } = await extractTextFromFile(req.file);

    if (!skills.length) {
      return res.status(400).json({
        success: false,
        message: 'Could not extract skills from your resume. Please ensure it lists your technical skills clearly.',
      });
    }

    // Save extracted skills to DB
    await pool.execute('DELETE FROM user_skills WHERE user_id = ? AND source = "resume"', [req.user.id]);
    for (const skill of skills) {
      await pool.execute(
        'INSERT INTO user_skills (user_id, skill, source) VALUES (?, ?, "resume") ON DUPLICATE KEY UPDATE source = "resume"',
        [req.user.id, skill]
      );
    }

    // Generate AI questions based on extracted skills
    let aiQuestions = [];
    let aiError = null;
    try {
      aiQuestions = await generateInterviewQuestions(skills, req.user.experience_level || 'beginner');

      // Save AI-generated questions
      for (const q of aiQuestions) {
        await pool.execute(
          `INSERT INTO saved_questions (user_id, custom_question, custom_answer, technology_slug, level, source)
           VALUES (?, ?, ?, ?, ?, 'resume')`,
          [req.user.id, q.question, q.answer || null, q.technology || skills[0].toLowerCase(), q.level || req.user.experience_level || 'beginner']
        );
      }
    } catch (aiErr) {
      console.error('AI generation failed:', aiErr.message);
      aiError = 'Failed to generate AI questions. Please check the Gemini API key configuration.';
    }

    res.json({
      success: true,
      message: aiError 
        ? `Resume analyzed! Found ${skills.length} skills, but AI generation failed.`
        : `Resume analyzed! Found ${skills.length} skills and generated ${aiQuestions.length} personalized questions.`,
      data: {
        skills,
        questionsGenerated: aiQuestions.length,
        questions: aiQuestions,
        aiError
      },
    });
  } catch (err) {
    next(err);
  }
};

const getAnalysis = async (req, res, next) => {
  try {
    const [skills] = await pool.execute(
      'SELECT * FROM user_skills WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    const [questions] = await pool.execute(
      `SELECT * FROM saved_questions 
       WHERE user_id = ? AND source = 'resume'
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json({ success: true, data: { skills, questions } });
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadAndAnalyze, getAnalysis };
