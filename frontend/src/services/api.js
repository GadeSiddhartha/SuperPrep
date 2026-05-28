import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token if present
const token = localStorage.getItem('sp_token');
if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';

    if (error.response?.status === 401) {
      localStorage.removeItem('sp_token');
      delete api.defaults.headers.common['Authorization'];
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    if (error.response?.status >= 500) {
      toast.error('Server error. Please try again.');
    }

    return Promise.reject(error);
  }
);

export default api;

// Convenience functions
export const technologies = {
  getAll: (params) => api.get('/technologies', { params }),
  getOne: (slug) => api.get(`/technologies/${slug}`),
  getResources: (slug, params) => api.get(`/technologies/${slug}/resources`, { params }),
  explain: (slug, concept) => api.post(`/technologies/${slug}/explain`, { concept }),
};

export const interview = {
  getQuestions: (params) => api.get('/interview/questions', { params }),
  getByTechLevel: (tech, level, params) => api.get(`/interview/questions/${tech}/${level}`, { params }),
  getById: (id) => api.get(`/interview/question/${id}`),
  getSaved: (params) => api.get('/interview/saved', { params }),
  save: (data) => api.post('/interview/save', data),
  markAnswered: (id) => api.patch(`/interview/saved/${id}/answered`),
  getFeedback: (question, userAnswer) => api.post('/interview/feedback', { question, userAnswer }),
};

export const progress = {
  save: (data) => api.post('/progress/save', data),
  getLatest: () => api.get('/progress/latest'),
  getStats: () => api.get('/progress/stats'),
};

export const resume = {
  upload: (formData) => api.post('/resume/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getAnalysis: () => api.get('/resume/analysis'),
};

export const jobs = {
  getTrending: (params) => api.get('/jobs/trending', { params }),
  getByTech: (tech) => api.get(`/jobs/tech/${tech}`),
};
