import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppLayout from '../layouts/AppLayout';
import { progress, jobs, technologies } from '../services/api';
import {
  Target, BookOpen, Briefcase, TrendingUp, Clock, Flame,
  ArrowRight, Play, CheckCircle2, Zap
} from 'lucide-react';
import LevelBadge from '../components/common/LevelBadge';
import { timeAgo } from '../utils/helpers';

const StatCard = ({ icon: Icon, label, value, color = 'brand' }) => (
  <div className="card-hover p-5">
    <div className={`w-10 h-10 rounded-xl bg-${color}-500/20 flex items-center justify-center mb-3`}>
      <Icon size={18} className={`text-${color}-400`} />
    </div>
    <p className="text-2xl font-display font-bold text-white">{value ?? '—'}</p>
    <p className="text-sm text-gray-400 mt-0.5">{label}</p>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();

  const { data: progressData } = useQuery({
    queryKey: ['progress'],
    queryFn: () => progress.getLatest().then(r => r.data.data),
  });

  const { data: trendingJobs } = useQuery({
    queryKey: ['jobs-trending'],
    queryFn: () => jobs.getTrending({ limit: 4 }).then(r => r.data.data),
  });

  const { data: techs } = useQuery({
    queryKey: ['technologies'],
    queryFn: () => technologies.getAll({ trending: true }).then(r => r.data.data),
  });

  const stats = progressData?.stats;
  const dailyGoal = progressData?.dailyGoal;
  const lastQuestion = progressData?.lastQuestion;
  const recentActivities = progressData?.recentActivities || [];

  const goalProgress = dailyGoal
    ? Math.min(100, Math.round((dailyGoal.questions_completed / dailyGoal.questions_target) * 100))
    : 0;

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">

        {/* Hero greeting */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-white">
              Hey, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-gray-400 mt-1">
              {user?.target_role
                ? `On your way to ${user.target_role}`
                : "Let's ace your next interview"}
            </p>
          </div>
          <LevelBadge level={user?.experience_level} />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={BookOpen} label="Questions Viewed" value={stats?.total_questions_viewed || 0} color="brand" />
          <StatCard icon={CheckCircle2} label="Completed" value={stats?.completed || 0} color="emerald" />
          <StatCard icon={Target} label="Technologies" value={stats?.technologies_started || 0} color="violet" />
          <StatCard icon={Flame} label="Today's Practice" value={stats?.today_count || 0} color="amber" />
        </div>

        {/* Daily Goal */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target size={18} className="text-brand-400" />
              <h2 className="font-display font-semibold text-white">Daily Goal</h2>
            </div>
            <span className="text-sm text-gray-400">
              {dailyGoal?.questions_completed || 0} / {dailyGoal?.questions_target || 5} questions
            </span>
          </div>
          <div className="w-full bg-dark-600 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-brand-500 to-accent-teal h-3 rounded-full transition-all duration-700"
              style={{ width: `${goalProgress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {goalProgress === 100
              ? '🎉 Goal completed! Keep going!'
              : `${dailyGoal?.questions_target - dailyGoal?.questions_completed || 5} more to hit today's goal`}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Continue Learning */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Play size={18} className="text-brand-400" />
                <h2 className="font-display font-semibold text-white">Continue Learning</h2>
              </div>
              <Link to="/interview" className="text-brand-400 hover:text-brand-300 text-sm flex items-center gap-1">
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {lastQuestion ? (
              <div className="bg-dark-700 rounded-xl p-4 mb-4 border border-dark-500">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm text-gray-300 font-medium line-clamp-2">{lastQuestion.question}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-lg">{lastQuestion.icon || '📚'}</span>
                      <span className="text-xs text-gray-400">{lastQuestion.technology_name}</span>
                      <LevelBadge level={lastQuestion.level} showIcon={false} />
                    </div>
                  </div>
                </div>
                <Link
                  to={`/interview/${lastQuestion.slug || lastQuestion.technology_slug}/${lastQuestion.level}`}
                  className="mt-3 w-full btn-primary flex items-center justify-center gap-2 py-2 text-sm"
                >
                  <Play size={14} /> Resume
                </Link>
              </div>
            ) : (
              <div className="text-center py-8">
                <Zap size={32} className="text-brand-400 mx-auto mb-3" />
                <p className="text-gray-400 text-sm mb-4">Start your prep journey</p>
                <Link to="/interview" className="btn-primary text-sm px-6">Begin Interview Prep</Link>
              </div>
            )}

            {recentActivities.length > 0 && (
              <div className="space-y-2 mt-2">
                {recentActivities.slice(0, 3).map((activity, i) => (
                  <Link
                    key={i}
                    to={`/technologies/${activity.technology_slug}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-700 transition-colors"
                  >
                    <span className="text-xl">{activity.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-300 font-medium truncate">{activity.technology_name}</p>
                      <p className="text-xs text-gray-500">{activity.questions_viewed} questions • {timeAgo(activity.last_activity)}</p>
                    </div>
                    <ArrowRight size={14} className="text-gray-500" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Trending Jobs */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-accent-teal" />
                <h2 className="font-display font-semibold text-white">Trending Jobs</h2>
              </div>
              <Link to="/jobs" className="text-accent-teal hover:text-teal-300 text-sm flex items-center gap-1">
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-3">
              {trendingJobs?.slice(0, 4).map(job => (
                <div key={job.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-700 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-dark-600 flex items-center justify-center text-xl flex-shrink-0">
                    {job.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{job.title}</p>
                    <p className="text-xs text-gray-400 truncate">{job.company} • {job.salary}</p>
                  </div>
                  {job.remote && (
                    <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30 text-xs whitespace-nowrap">Remote</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Technologies */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Zap size={18} className="text-accent-amber" />
              <h2 className="font-display font-semibold text-white">Trending Technologies</h2>
            </div>
            <Link to="/technologies" className="text-amber-400 hover:text-amber-300 text-sm flex items-center gap-1">
              Explore all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {techs?.slice(0, 10).map(tech => (
              <Link
                key={tech.id}
                to={`/technologies/${tech.slug}`}
                className="card-hover p-4 text-center group"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{tech.icon}</div>
                <p className="text-sm font-semibold text-white truncate">{tech.name}</p>
                <p className="text-xs text-gray-500 capitalize mt-0.5">{tech.category?.replace('_', '/')}</p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
};

export default Dashboard;
