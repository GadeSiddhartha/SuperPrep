import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import { interview, progress } from '../services/api';
import LevelBadge from '../components/common/LevelBadge';
import { LEVELS } from '../constants';
import ReactMarkdown from 'react-markdown';
import {
  Brain, Bookmark, CheckCircle2, ChevronDown, ChevronUp,
  Trash2, ArrowRight, MessageSquare, Send, X, Loader2, Star
} from 'lucide-react';
import toast from 'react-hot-toast';

const FeedbackModal = ({ question, onClose }) => {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!answer.trim()) { toast.error('Please write your answer first'); return; }
    setLoading(true);
    try {
      const { data } = await interview.getFeedback(question, answer);
      setFeedback(data.data);
    } catch {
      toast.error('AI feedback unavailable. Check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="p-6 border-b border-dark-600 flex items-start justify-between">
          <div>
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <Brain size={18} className="text-brand-400" /> Mock Interview
            </h3>
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">{question}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white ml-4 flex-shrink-0">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {!feedback ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Your Answer</label>
                <textarea
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  placeholder="Type your answer here as if you're in a real interview..."
                  className="input resize-none h-36"
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary flex items-center gap-2"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {loading ? 'Getting AI Feedback...' : 'Submit for AI Review'}
              </button>
            </>
          ) : (
            <div className="space-y-4">
              {/* Score */}
              <div className="flex items-center gap-3 p-4 bg-dark-700 rounded-xl">
                <div className="text-3xl font-display font-bold text-brand-400">{feedback.score}<span className="text-gray-500 text-lg">/10</span></div>
                <div>
                  <div className="flex gap-0.5">
                    {Array(10).fill(0).map((_, i) => (
                      <div key={i} className={`h-2 w-5 rounded-full ${i < feedback.score ? 'bg-brand-500' : 'bg-dark-500'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{feedback.feedback}</p>
                </div>
              </div>

              {feedback.strengths?.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-emerald-400 mb-2 flex items-center gap-1.5">
                    <CheckCircle2 size={14} /> Strengths
                  </h4>
                  <ul className="space-y-1">
                    {feedback.strengths.map((s, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-emerald-400 mt-0.5">✓</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {feedback.improvements?.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-amber-400 mb-2">💡 Improvements</h4>
                  <ul className="space-y-1">
                    {feedback.improvements.map((s, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-amber-400 mt-0.5">→</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {feedback.idealAnswer && (
                <div>
                  <h4 className="text-sm font-semibold text-brand-400 mb-2">⭐ Ideal Answer</h4>
                  <p className="text-sm text-gray-300 bg-dark-700 p-3 rounded-xl">{feedback.idealAnswer}</p>
                </div>
              )}

              {feedback.followUpQuestion && (
                <div className="border border-brand-500/30 bg-brand-500/5 rounded-xl p-4">
                  <p className="text-xs text-brand-400 font-semibold mb-1">Follow-up Question:</p>
                  <p className="text-sm text-gray-300">{feedback.followUpQuestion}</p>
                </div>
              )}

              <button onClick={() => { setFeedback(null); setAnswer(''); }} className="btn-secondary w-full text-sm">
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InterviewPrep = () => {
  const queryClient = useQueryClient();
  const [expandedId, setExpandedId] = useState(null);
  const [mockQuestion, setMockQuestion] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTech, setSelectedTech] = useState('all');

  const { data: savedQs = [], isLoading } = useQuery({
    queryKey: ['saved-questions'],
    queryFn: () => interview.getSaved({ limit: 100 }).then(r => r.data.data),
  });

  const markAnswered = useMutation({
    mutationFn: (id) => interview.markAnswered(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['saved-questions']);
      toast.success('Marked as answered! 🎉');
    },
  });

  // Sort questions by technology_slug so they are grouped together
  const sortedQs = [...savedQs].sort((a, b) => {
    const techA = a.technology_slug || '';
    const techB = b.technology_slug || '';
    return techA.localeCompare(techB);
  });

  const uniqueTechs = savedQs.length > 0
    ? ['all', ...Array.from(new Set(savedQs.map(q => q.technology_slug).filter(Boolean)))]
    : [];

  const filtered = sortedQs.filter(q => {
    // 1. Status Filter
    let matchesStatus = true;
    if (activeFilter === 'all') matchesStatus = true;
    else if (activeFilter === 'pending') matchesStatus = !q.is_answered;
    else if (activeFilter === 'answered') matchesStatus = q.is_answered;
    else matchesStatus = q.source === activeFilter;

    // 2. Technology Filter
    let matchesTech = true;
    if (selectedTech !== 'all') {
      matchesTech = q.technology_slug === selectedTech;
    }

    return matchesStatus && matchesTech;
  });

  const formatTechName = (slug) => {
    if (!slug) return '';
    if (slug === 'all') return 'All Technologies';
    if (slug === 'dsa') return 'DSA';
    if (slug === 'nodejs') return 'Node.js';
    if (slug === 'react') return 'React.js';
    if (slug === 'nextjs') return 'Next.js';
    if (slug === 'mysql') return 'MySQL';
    if (slug === 'mongodb') return 'MongoDB';
    if (slug === 'postgresql') return 'PostgreSQL';
    if (slug === 'express') return 'Express.js';
    if (slug === 'graphql') return 'GraphQL';
    if (slug === 'vue') return 'Vue.js';
    if (slug === 'css') return 'CSS';
    if (slug === 'aws') return 'AWS';
    return slug.charAt(0).toUpperCase() + slug.slice(1);
  };

  const stats = {
    total: savedQs.length,
    answered: savedQs.filter(q => q.is_answered).length,
    pending: savedQs.filter(q => !q.is_answered).length,
    aiGenerated: savedQs.filter(q => q.source === 'resume').length,
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-white">Interview Prep</h1>
            <p className="text-gray-400 mt-1">Your saved questions and AI-generated interview practice</p>
          </div>
          <Link to="/technologies" className="btn-primary flex items-center gap-2 text-sm">
            Browse Questions <ArrowRight size={14} />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Saved', value: stats.total, icon: Bookmark, color: 'brand' },
            { label: 'Answered', value: stats.answered, icon: CheckCircle2, color: 'emerald' },
            { label: 'Pending', value: stats.pending, icon: Brain, color: 'amber' },
            { label: 'AI Generated', value: stats.aiGenerated, icon: Star, color: 'violet' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card p-4">
              <Icon size={16} className={`text-${color}-400 mb-2`} />
              <p className="text-xl font-display font-bold text-white">{value}</p>
              <p className="text-xs text-gray-400">{label}</p>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        {stats.total > 0 && (
          <div className="card p-4">
            <div className="flex justify-between text-xs text-gray-400 mb-2">
              <span>Overall Progress</span>
              <span>{stats.answered}/{stats.total} answered</span>
            </div>
            <div className="w-full bg-dark-600 rounded-full h-2.5">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2.5 rounded-full transition-all duration-700"
                style={{ width: `${stats.total ? (stats.answered / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'pending', label: 'Pending' },
            { value: 'answered', label: 'Answered' },
            { value: 'resume', label: 'AI Generated' },
            { value: 'platform', label: 'Platform' },
          ].map(f => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeFilter === f.value
                  ? 'bg-brand-600 text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-500'
              }`}
            >
              {f.label}
              {f.value === 'all' && ` (${stats.total})`}
              {f.value === 'pending' && ` (${stats.pending})`}
              {f.value === 'answered' && ` (${stats.answered})`}
            </button>
          ))}
        </div>

        {/* Technology Filter Chips */}
        {uniqueTechs.length > 1 && (
          <div className="flex flex-wrap gap-2 pb-2">
            {uniqueTechs.map(tech => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  selectedTech === tech
                    ? 'bg-brand-500/20 text-brand-300 border-brand-500/50'
                    : 'bg-dark-700 text-gray-400 border-dark-600 hover:border-dark-500 hover:text-gray-200'
                }`}
              >
                {formatTechName(tech)}
              </button>
            ))}
          </div>
        )}

        {/* Questions List */}
        {isLoading ? (
          <div className="space-y-3">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="card p-5 animate-pulse h-20" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 card">
            <Brain size={40} className="text-gray-600 mx-auto mb-4" />
            <h3 className="font-display text-lg text-white mb-2">
              {savedQs.length === 0 ? 'No saved questions yet' : 'No questions match this filter'}
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              {savedQs.length === 0
                ? 'Browse technologies and save questions to practice here'
                : 'Try a different filter'}
            </p>
            {savedQs.length === 0 && (
              <Link to="/technologies" className="btn-primary">Browse Technologies</Link>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(q => {
              const questionText = q.custom_question || q.original_question || q.question;
              const answerText = q.custom_answer || q.original_answer || q.answer;

              return (
                <div
                  key={q.id}
                  className={`card border transition-all duration-200 ${
                    q.is_answered
                      ? 'border-emerald-500/20 bg-emerald-500/5'
                      : expandedId === q.id
                        ? 'border-brand-500/50'
                        : 'border-dark-600 hover:border-dark-500'
                  }`}
                >
                  <div
                    className="flex items-start gap-4 p-5 cursor-pointer"
                    onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {q.is_answered
                        ? <CheckCircle2 size={18} className="text-emerald-400" />
                        : <div className="w-4.5 h-4.5 rounded-full border-2 border-gray-600" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-200 font-medium text-sm leading-relaxed">{questionText}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {q.technology_slug && (
                          <span className="badge bg-dark-600 text-gray-400 border border-dark-500 capitalize">
                            {formatTechName(q.technology_slug)}
                          </span>
                        )}
                        {q.level && <LevelBadge level={q.level} showIcon={false} />}
                        {q.source === 'resume' && (
                          <span className="badge bg-violet-500/20 text-violet-400 border border-violet-500/30">
                            ✨ AI Generated
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={e => { e.stopPropagation(); setMockQuestion(questionText); }}
                        className="p-1.5 rounded-lg text-gray-500 hover:text-brand-400 hover:bg-brand-500/10 transition-colors"
                        title="Mock Interview"
                      >
                        <MessageSquare size={15} />
                      </button>
                      {!q.is_answered && (
                        <button
                          onClick={e => { e.stopPropagation(); markAnswered.mutate(q.id); }}
                          className="p-1.5 rounded-lg text-gray-500 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                          title="Mark as answered"
                        >
                          <CheckCircle2 size={15} />
                        </button>
                      )}
                      {expandedId === q.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                    </div>
                  </div>

                  {expandedId === q.id && answerText && (
                    <div className="px-5 pb-5 border-t border-dark-600">
                      <div className="mt-4 prose-dark">
                        <ReactMarkdown>{answerText}</ReactMarkdown>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {mockQuestion && (
        <FeedbackModal question={mockQuestion} onClose={() => setMockQuestion(null)} />
      )}
    </AppLayout>
  );
};

export default InterviewPrep;
