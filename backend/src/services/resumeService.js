const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const TECH_SKILLS = [
  // Languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin',
  // Frontend
  'React', 'React.js', 'Vue', 'Vue.js', 'Angular', 'Next.js', 'Nuxt.js', 'Svelte', 'HTML', 'CSS', 'Tailwind', 'SASS', 'Bootstrap',
  // Backend
  'Node.js', 'Express', 'Express.js', 'Django', 'Flask', 'FastAPI', 'Spring', 'Laravel', 'Rails', 'NestJS', 'GraphQL', 'REST',
  // Databases
  'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'DynamoDB', 'Firebase', 'Supabase', 'Prisma', 'Sequelize',
  // DevOps/Cloud
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Linux', 'Git', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Terraform', 'Nginx',
  // Tools & Others
  'Git', 'GitHub', 'Jira', 'Webpack', 'Vite', 'Babel', 'ESLint', 'Jest', 'Mocha', 'Cypress', 'Selenium',
  // AI/ML
  'TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenAI', 'LangChain', 'Pandas', 'NumPy', 'Machine Learning', 'Deep Learning',
  // Mobile
  'React Native', 'Flutter', 'Ionic', 'Expo',
];

const extractSkillsFromText = (text) => {
  const upperText = text;
  const foundSkills = new Set();

  for (const skill of TECH_SKILLS) {
    // Case-insensitive word boundary match
    const regex = new RegExp(`\\b${skill.replace(/[.+]/g, '\\$&')}\\b`, 'i');
    if (regex.test(upperText)) {
      foundSkills.add(skill);
    }
  }

  return Array.from(foundSkills);
};

const extractTextFromFile = async (file) => {
  let text = '';

  try {
    if (file.mimetype === 'application/pdf') {
      const data = await pdfParse(file.buffer);
      text = data.text;
    } else if (
      file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.mimetype === 'application/msword'
    ) {
      const result = await mammoth.extractRawText({ buffer: file.buffer });
      text = result.value;
    } else {
      throw new Error('Unsupported file format. Please upload PDF or DOCX.');
    }
  } catch (err) {
    if (err.message.includes('Unsupported')) throw err;
    throw new Error(`Failed to parse file: ${err.message}`);
  }

  if (!text.trim()) {
    throw new Error('Could not extract text from file. The file may be scanned or corrupted.');
  }

  const skills = extractSkillsFromText(text);

  return { text: text.substring(0, 5000), skills }; // Limit text size
};

module.exports = { extractTextFromFile, extractSkillsFromText };
