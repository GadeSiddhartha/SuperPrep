const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI = null;
let model = null;

const initGemini = () => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  GEMINI_API_KEY not set. AI features will be limited.');
    return;
  }
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  console.log('✅ Gemini AI initialized');
};

const getModel = () => {
  if (!model) throw new Error('Gemini AI not initialized. Check GEMINI_API_KEY.');
  return model;
};

module.exports = { initGemini, getModel };
