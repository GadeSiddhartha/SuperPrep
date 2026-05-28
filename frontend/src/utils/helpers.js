export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
};

export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return 'just now';
  const intervals = [
    [Math.floor(seconds / 31536000), 'year'],
    [Math.floor(seconds / 2592000), 'month'],
    [Math.floor(seconds / 86400), 'day'],
    [Math.floor(seconds / 3600), 'hour'],
    [Math.floor(seconds / 60), 'minute'],
  ];
  for (const [value, unit] of intervals) {
    if (value >= 1) return `${value} ${unit}${value > 1 ? 's' : ''} ago`;
  }
  return 'just now';
};

export const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1);

export const truncate = (str, n = 150) =>
  str?.length > n ? str.substring(0, n) + '...' : str;

export const getLevelInfo = (level) => {
  const map = {
    fresher: { label: 'Fresher', icon: '🌱', color: 'emerald' },
    beginner: { label: 'Beginner', icon: '🚀', color: 'sky' },
    professional: { label: 'Professional', icon: '⚡', color: 'violet' },
    senior: { label: 'Senior', icon: '👑', color: 'amber' },
  };
  return map[level] || map.fresher;
};

export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong';

export const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
