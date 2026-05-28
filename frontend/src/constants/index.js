export const LEVELS = [
  { value: 'fresher', label: 'Fresher', description: 'No experience', color: 'emerald', icon: '🌱' },
  { value: 'beginner', label: 'Beginner', description: '0–2 Years', color: 'sky', icon: '🚀' },
  { value: 'professional', label: 'Professional', description: '2–5 Years', color: 'violet', icon: '⚡' },
  { value: 'senior', label: 'Senior Engineer', description: '5+ Years', color: 'amber', icon: '👑' },
];

export const TECH_CATEGORIES = [
  { value: 'frontend', label: 'Frontend', icon: '🎨' },
  { value: 'backend', label: 'Backend', icon: '⚙️' },
  { value: 'database', label: 'Database', icon: '🗄️' },
  { value: 'devops', label: 'DevOps', icon: '🐳' },
  { value: 'mobile', label: 'Mobile', icon: '📱' },
  { value: 'ai_ml', label: 'AI/ML', icon: '🤖' },
  { value: 'other', label: 'Other', icon: '📚' },
];

export const RESOURCE_TYPES = [
  { value: 'documentation', label: 'Documentation', icon: '📖' },
  { value: 'article', label: 'Article', icon: '📝' },
  { value: 'video', label: 'Video', icon: '🎥' },
  { value: 'course', label: 'Course', icon: '🎓' },
  { value: 'book', label: 'Book', icon: '📚' },
  { value: 'tool', label: 'Tool', icon: '🛠️' },
  { value: 'cheatsheet', label: 'Cheatsheet', icon: '📋' },
];

export const LEVEL_COLORS = {
  fresher: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  beginner: { bg: 'bg-sky-500/20', text: 'text-sky-400', border: 'border-sky-500/30' },
  professional: { bg: 'bg-violet-500/20', text: 'text-violet-400', border: 'border-violet-500/30' },
  senior: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
};
