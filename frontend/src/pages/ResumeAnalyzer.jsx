import { useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../layouts/AppLayout';
import { resume } from '../services/api';
import LevelBadge from '../components/common/LevelBadge';
import { Upload, FileText, Zap, CheckCircle2, ChevronDown, ChevronUp, Loader2, X, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [selectedTech, setSelectedTech] = useState('all');
  const fileRef = useRef();

  const { data: analysis, refetch: refetchAnalysis } = useQuery({
    queryKey: ['resume-analysis'],
    queryFn: () => resume.getAnalysis().then(r => r.data.data),
  });

  const handleFile = (f) => {
    if (!f) return;
    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(f.type)) {
      toast.error('Only PDF and DOCX files are supported');
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      toast.error('File must be under 5MB');
      return;
    }
    setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setResult(null);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      const { data } = await resume.upload(formData);
      setResult(data);
      toast.success(data.message);
      refetchAnalysis();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const existingSkills = analysis?.skills || [];
  const existingQuestions = analysis?.questions || [];

  // Sort questions by technology_slug so they are grouped together
  const sortedQuestions = [...existingQuestions].sort((a, b) => {
    const techA = a.technology_slug || '';
    const techB = b.technology_slug || '';
    return techA.localeCompare(techB);
  });

  const uniqueTechs = existingQuestions.length > 0 
    ? ['all', ...Array.from(new Set(existingQuestions.map(q => q.technology_slug).filter(Boolean)))]
    : [];

  const filteredQuestions = selectedTech === 'all'
    ? sortedQuestions
    : sortedQuestions.filter(q => q.technology_slug === selectedTech);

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

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in max-w-3xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Resume Analyzer</h1>
          <p className="text-gray-400 mt-1">Upload your resume and get AI-personalized interview questions based on your skills.</p>
        </div>

        {/* Upload Zone */}
        <div
          className={`card border-2 border-dashed p-10 text-center transition-all duration-200 cursor-pointer ${
            dragging ? 'border-brand-500 bg-brand-500/5' : 'border-dark-500 hover:border-dark-400'
          }`}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={e => handleFile(e.target.files[0])}
          />

          {file ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-brand-600/20 flex items-center justify-center">
                <FileText size={22} className="text-brand-400" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-white">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} KB</p>
              </div>
              <button
                onClick={e => { e.stopPropagation(); setFile(null); }}
                className="ml-2 text-gray-500 hover:text-red-400 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-dark-700 flex items-center justify-center mx-auto mb-4">
                <Upload size={26} className="text-gray-400" />
              </div>
              <h3 className="font-display font-semibold text-white mb-1">Drop your resume here</h3>
              <p className="text-gray-400 text-sm">PDF or DOCX · Max 5MB</p>
              <p className="text-xs text-gray-500 mt-2">Your file is processed locally and not stored permanently</p>
            </>
          )}
        </div>

        {file && (
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3"
          >
            {uploading ? (
              <><Loader2 size={18} className="animate-spin" /> Analyzing with AI...</>
            ) : (
              <><Zap size={18} /> Analyze & Generate Questions</>
            )}
          </button>
        )}

        {/* Result */}
        {result && (
          <div className="card p-6 border border-brand-500/30 animate-slide-up">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center">
                <Zap size={18} className="text-brand-400" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white">Analysis Complete!</h3>
                <p className="text-sm text-gray-400">{result.message}</p>
              </div>
            </div>

            {/* Skills Found */}
            <div className="mb-5">
              <h4 className="text-sm font-semibold text-gray-300 mb-3">
                Skills Detected ({result.data?.skills?.length || 0})
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.data?.skills?.map(skill => (
                  <span key={skill} className="badge bg-dark-700 text-gray-200 border border-dark-500">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-sm text-gray-400 flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-400" />
              {result.data?.questionsGenerated} personalized questions saved to Interview Prep
            </div>
          </div>
        )}

        {/* Existing Analysis */}
        {(existingSkills.length > 0 || existingQuestions.length > 0) && !result && (
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Star size={16} className="text-amber-400" />
              <h2 className="font-display font-semibold text-white">Previous Analysis</h2>
            </div>

            {existingSkills.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">Your Skills ({existingSkills.length})</h3>
                <div className="flex flex-wrap gap-2">
                  {existingSkills.map(s => (
                    <span key={s.id} className="badge bg-dark-700 text-gray-200 border border-dark-500">
                      {s.skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {existingQuestions.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-1">
                  <h3 className="text-sm font-semibold text-gray-400">
                    AI-Generated Questions ({filteredQuestions.length === existingQuestions.length ? existingQuestions.length : `${filteredQuestions.length}/${existingQuestions.length}`})
                  </h3>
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

                <div className="space-y-3">
                  {filteredQuestions.map(q => (
                    <div key={q.id} className="card border border-dark-600">
                      <button
                        className="w-full flex items-start justify-between gap-4 p-5 text-left"
                        onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                      >
                        <div className="flex-1">
                          <p className="text-gray-200 text-sm font-medium leading-relaxed">
                            {q.custom_question}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            {q.technology_slug && (
                              <span className="badge bg-dark-600 text-gray-400 border border-dark-500 capitalize">
                                {formatTechName(q.technology_slug)}
                              </span>
                            )}
                            {q.level && <LevelBadge level={q.level} showIcon={false} />}
                            <span className="badge bg-violet-500/20 text-violet-400 border border-violet-500/30">
                              ✨ AI
                            </span>
                          </div>
                        </div>
                        {expandedId === q.id
                          ? <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
                          : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
                        }
                      </button>
                      {expandedId === q.id && q.custom_answer && (
                        <div className="px-5 pb-5 border-t border-dark-600">
                          <div className="mt-4 prose-dark">
                            <ReactMarkdown>{q.custom_answer}</ReactMarkdown>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* How It Works */}
        {!result && existingSkills.length === 0 && (
          <div className="card p-6">
            <h3 className="font-display font-semibold text-white mb-5">How It Works</h3>
            <div className="space-y-4">
              {[
                { icon: '📤', title: 'Upload Resume', desc: 'Upload your PDF or DOCX resume. It\'s processed securely.' },
                { icon: '🔍', title: 'Skill Extraction', desc: 'Our parser detects your technical skills and technologies.' },
                { icon: '🤖', title: 'AI Question Generation', desc: 'Gemini AI creates personalized questions based on your skillset.' },
                { icon: '🎯', title: 'Practice & Prepare', desc: 'Use mock interview mode to get AI feedback on your answers.' },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-dark-700 flex items-center justify-center text-xl flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{step.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ResumeAnalyzer;
