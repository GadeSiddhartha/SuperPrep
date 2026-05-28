import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../layouts/AppLayout';
import { technologies, interview } from '../../services/api';
import LevelBadge from '../../components/common/LevelBadge';
import { LEVELS, RESOURCE_TYPES } from '../../constants';
import {
  BookOpen, Code2, Map, ExternalLink, ChevronDown, ChevronUp,
  Bookmark, BookmarkCheck, ArrowLeft, Clock, Layers
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import ReactMarkdown from 'react-markdown';

const TABS = ['Questions', 'Resources', 'Roadmap'];

const TechnologyDetail = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('Questions');
  const [selectedLevel, setSelectedLevel] = useState('fresher');
  const [expandedId, setExpandedId] = useState(null);
  const [savedIds, setSavedIds] = useState(new Set());
  const [page, setPage] = useState(1);

  const { data: tech, isLoading: techLoading } = useQuery({
    queryKey: ['technology', slug],
    queryFn: () => technologies.getOne(slug).then(r => r.data.data),
  });

  const { data: questionsData, isLoading: questionsLoading } = useQuery({
    queryKey: ['questions', slug, selectedLevel, page],
    queryFn: () => interview.getByTechLevel(slug, selectedLevel, { page, limit: 10 }).then(r => r.data),
    enabled: activeTab === 'Questions',
  });

  const handleSave = async (question) => {
    if (!isAuthenticated) { toast.error('Please login to save questions'); return; }
    try {
      await interview.save({
        questionId: question.id,
        technologySlug: slug,
        level: question.level,
        source: 'platform',
      });
      setSavedIds(prev => new Set([...prev, question.id]));
      toast.success('Question saved!');
    } catch {
      toast.error('Failed to save question');
    }
  };

  if (techLoading) {
    return (
      <AppLayout>
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-dark-700 rounded-2xl" />
          <div className="h-64 bg-dark-700 rounded-2xl" />
        </div>
      </AppLayout>
    );
  }

  if (!tech) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-5xl mb-4">😕</p>
          <h2 className="font-display text-xl text-white">Technology not found</h2>
          <Link to="/technologies" className="btn-primary mt-4 inline-flex">← Back</Link>
        </div>
      </AppLayout>
    );
  }

  const questionCounts = tech.questionCounts || {};
  const questions = questionsData?.data || [];
  const pagination = questionsData?.pagination;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Back */}
        <Link to="/technologies" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
          <ArrowLeft size={16} /> All Technologies
        </Link>

        {/* Hero Card */}
        <div className="card p-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{ background: `radial-gradient(circle at 20% 50%, ${tech.color}, transparent 60%)` }}
          />
          <div className="relative flex items-start gap-5">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
              style={{ backgroundColor: `${tech.color}20` }}
            >
              {tech.icon}
            </div>
            <div className="flex-1">
              <h1 className="font-display text-2xl font-bold text-white">{tech.name}</h1>
              <p className="text-gray-400 mt-1">{tech.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {LEVELS.map(lvl => (
                  <span key={lvl.value} className="text-xs text-gray-400 bg-dark-700 px-2.5 py-1 rounded-lg border border-dark-500">
                    {lvl.icon} {lvl.label}: <span className="text-white font-medium">{questionCounts[lvl.value] || 0}Q</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-dark-800 p-1 rounded-xl border border-dark-600 w-fit">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab === 'Questions' && <BookOpen size={14} className="inline mr-1.5" />}
              {tab === 'Resources' && <ExternalLink size={14} className="inline mr-1.5" />}
              {tab === 'Roadmap' && <Map size={14} className="inline mr-1.5" />}
              {tab}
            </button>
          ))}
        </div>

        {/* Questions Tab */}
        {activeTab === 'Questions' && (
          <div className="space-y-4">
            {/* Level Selector */}
            <div className="flex flex-wrap gap-2">
              {LEVELS.map(lvl => (
                <button
                  key={lvl.value}
                  onClick={() => { setSelectedLevel(lvl.value); setPage(1); setExpandedId(null); }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                    selectedLevel === lvl.value
                      ? 'bg-brand-600/30 text-brand-300 border border-brand-500/50'
                      : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-500'
                  }`}
                >
                  {lvl.icon} {lvl.label}
                  <span className="ml-1 opacity-60">{questionCounts[lvl.value] || 0}</span>
                </button>
              ))}
            </div>

            {questionsLoading ? (
              <div className="space-y-3">
                {Array(5).fill(0).map((_, i) => (
                  <div key={i} className="card p-5 animate-pulse h-20" />
                ))}
              </div>
            ) : questions.length === 0 ? (
              <div className="text-center py-16 card">
                <Code2 size={32} className="text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">No questions yet for this level.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {questions.map((q, i) => (
                  <div key={q.id} className={`card border transition-all duration-200 ${expandedId === q.id ? 'border-brand-500/50' : 'border-dark-600 hover:border-dark-500'}`}>
                    <button
                      className="w-full flex items-center gap-4 p-5 text-left"
                      onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                    >
                      <span className="text-sm font-mono text-gray-500 w-6 flex-shrink-0">
                        {String((page - 1) * 10 + i + 1).padStart(2, '0')}
                      </span>
                      <p className="flex-1 text-gray-200 font-medium text-sm leading-relaxed">{q.question}</p>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {q.category && (
                          <span className="hidden sm:inline badge bg-dark-600 text-gray-400 border border-dark-500 text-xs">
                            {q.category}
                          </span>
                        )}
                        <button
                          onClick={e => { e.stopPropagation(); handleSave(q); }}
                          className={`p-1.5 rounded-lg transition-colors ${
                            savedIds.has(q.id)
                              ? 'text-brand-400 bg-brand-500/20'
                              : 'text-gray-500 hover:text-brand-400 hover:bg-brand-500/10'
                          }`}
                        >
                          {savedIds.has(q.id) ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                        </button>
                        {expandedId === q.id
                          ? <ChevronUp size={18} className="text-gray-400" />
                          : <ChevronDown size={18} className="text-gray-400" />}
                      </div>
                    </button>

                    {expandedId === q.id && q.answer && (
                      <div className="px-5 pb-5 border-t border-dark-600">
                        <div className="mt-4 prose-dark">
                          <ReactMarkdown>{q.answer}</ReactMarkdown>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Pagination */}
                {pagination && pagination.pages > 1 && (
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-400 px-4">
                      {page} / {pagination.pages}
                    </span>
                    <button
                      onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                      disabled={page === pagination.pages}
                      className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === 'Resources' && (
          <div className="grid sm:grid-cols-2 gap-4">
            {tech.resources?.length === 0 ? (
              <div className="col-span-2 text-center py-16 card">
                <p className="text-gray-400">No resources yet. Check back soon!</p>
              </div>
            ) : (
              tech.resources?.map(resource => {
                const typeInfo = RESOURCE_TYPES.find(t => t.value === resource.type) || RESOURCE_TYPES[0];
                return (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-hover p-5 group flex gap-4"
                  >
                    <div className="text-2xl flex-shrink-0">{typeInfo.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-white text-sm group-hover:text-brand-400 transition-colors">{resource.title}</h3>
                        <ExternalLink size={14} className="text-gray-500 flex-shrink-0 mt-0.5" />
                      </div>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2">{resource.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="badge bg-dark-600 text-gray-400 border border-dark-500 capitalize">{resource.type}</span>
                        {resource.is_free && (
                          <span className="badge bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Free</span>
                        )}
                      </div>
                    </div>
                  </a>
                );
              })
            )}
          </div>
        )}

        {/* Roadmap Tab */}
        {activeTab === 'Roadmap' && (
          <div className="space-y-4">
            {tech.roadmaps?.length === 0 ? (
              <div className="text-center py-16 card">
                <p className="text-gray-400">Roadmap coming soon!</p>
              </div>
            ) : (
              tech.roadmaps?.map(roadmap => {
                let steps = [];
                try {
                  steps = typeof roadmap.steps === 'string' ? JSON.parse(roadmap.steps) : (roadmap.steps || []);
                } catch (e) {
                  console.error('Failed to parse roadmap steps:', e);
                }
                return (
                  <div key={roadmap.id} className="card p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="font-display font-semibold text-white text-lg">{roadmap.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">{roadmap.description}</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400 text-sm flex-shrink-0 ml-4">
                        <Clock size={14} /> ~{roadmap.estimated_weeks} weeks
                      </div>
                    </div>
                    <div className="space-y-4">
                      {steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-brand-600/30 border-2 border-brand-500/50 flex items-center justify-center text-brand-400 font-bold text-sm flex-shrink-0">
                              {step.step}
                            </div>
                            {idx < steps.length - 1 && (
                              <div className="w-0.5 h-full bg-dark-500 mt-2 min-h-[24px]" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <h4 className="font-semibold text-white mb-2">{step.title}</h4>
                            <div className="flex flex-wrap gap-2">
                              {step.topics?.map(topic => (
                                <span key={topic} className="badge bg-dark-700 text-gray-300 border border-dark-500">
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default TechnologyDetail;
