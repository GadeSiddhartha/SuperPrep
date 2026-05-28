const { getModel } = require('../config/gemini');

const generateInterviewQuestions = async (skills, level = 'beginner') => {
  try {
    const model = getModel();
    const skillsText = skills.slice(0, 8).join(', ');

    const prompt = `You are an expert technical interviewer. Generate 10 interview questions based on the following skills extracted from a developer's resume.

Skills: ${skillsText}
Experience Level: ${level}

Return ONLY a valid JSON array with this exact format (no markdown, no backticks):
[
  {
    "question": "Question text here",
    "answer": "Detailed answer here",
    "technology": "relevant_tech_slug",
    "level": "${level}",
    "category": "category name"
  }
]

Make questions specific to their skill set. Include practical, scenario-based questions. Cover concepts from beginner to their level. Be thorough in answers (2-4 paragraphs each).`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();

    // Clean and parse JSON
    const cleanedText = responseText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const questions = JSON.parse(cleanedText);
    return Array.isArray(questions) ? questions.slice(0, 10) : [];
  } catch (err) {
    console.error('Gemini generation error:', err.message);
    return generateFallbackQuestions(skills, level);
  }
};

const generateTechExplanation = async (concept, technology) => {
  try {
    const model = getModel();
    const prompt = `Explain "${concept}" in the context of ${technology} for a developer interview. 
    Provide:
    1. Clear definition
    2. Why it matters
    3. Code example (if applicable)
    4. Common interview follow-up questions
    
    Be concise but comprehensive. Format in markdown.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.error('Gemini explanation error:', err.message);
    throw new Error('AI explanation temporarily unavailable.');
  }
};

const generateMockInterviewFeedback = async (question, userAnswer) => {
  try {
    const model = getModel();
    const prompt = `You are conducting a technical interview. Evaluate this answer:

Question: "${question}"
Candidate's Answer: "${userAnswer}"

Provide feedback in this JSON format (no backticks):
{
  "score": 7,
  "feedback": "Overall assessment",
  "strengths": ["point 1", "point 2"],
  "improvements": ["improvement 1", "improvement 2"],
  "idealAnswer": "Brief ideal answer",
  "followUpQuestion": "A follow-up question to ask"
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim().replace(/```json\n?/g, '').replace(/```\n?/g, '');
    return JSON.parse(text);
  } catch (err) {
    console.error('Gemini feedback error:', err.message);
    return {
      score: 5,
      feedback: 'Unable to generate AI feedback at this time.',
      strengths: [],
      improvements: ['Practice more on this topic'],
      idealAnswer: '',
      followUpQuestion: null,
    };
  }
};

// Fallback questions when AI is unavailable
const generateFallbackQuestions = (skills, level) => {
  const fallbacks = skills.slice(0, 5).map((skill, i) => ({
    question: `Explain the core concepts of ${skill} and how you have used it in your projects.`,
    answer: `${skill} is a technology you listed in your resume. Discuss your experience with it, key concepts, best practices, and specific projects where you've applied it.`,
    technology: skill.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    level,
    category: 'experience',
  }));
  return fallbacks;
};

module.exports = { generateInterviewQuestions, generateTechExplanation, generateMockInterviewFeedback };
