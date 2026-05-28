import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../layouts/AppLayout';
import { jobs } from '../services/api';
import { Briefcase, MapPin, Clock, TrendingUp, Search, Wifi, ExternalLink, Filter } from 'lucide-react';

const JobCard = ({ job }) => (
  <div className="card-hover p-5 flex gap-4">
    <div className="w-12 h-12 rounded-xl bg-dark-600 border border-dark-500 flex items-center justify-center text-2xl flex-shrink-0">
      {job.logo}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-semibold text-white">{job.title}</h3>
          <p className="text-sm text-gray-400 mt-0.5">{job.company}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          {job.remote && (
            <span className="badge bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center gap-1">
              <Wifi size={10} /> Remote
            </span>
          )}
          <span className="text-xs text-gray-500">{job.postedDays}d ago</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-400">
        <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
        <span className="flex items-center gap-1"><Clock size={11} /> {job.type}</span>
        <span className="font-semibold text-brand-400">{job.salary}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {job.skills.map(skill => (
          <span key={skill} className="badge bg-dark-600 text-gray-300 border border-dark-500">{skill}</span>
        ))}
      </div>
    </div>
  </div>
);

const Jobs = () => {
  const [search, setSearch] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);

  const { data: allJobs = [], isLoading } = useQuery({
    queryKey: ['trending-jobs'],
    queryFn: () => jobs.getTrending({ limit: 20 }).then(r => r.data.data),
  });

  const filtered = allJobs.filter(job => {
    const matchSearch = search === '' ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchRemote = !remoteOnly || job.remote;
    return matchSearch && matchRemote;
  });

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={20} className="text-accent-teal" />
            <h1 className="font-display text-3xl font-bold text-white">Trending Jobs</h1>
          </div>
          <p className="text-gray-400">Latest developer opportunities curated for your preparation journey.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Active Listings', value: allJobs.length, color: 'brand' },
            { label: 'Remote Roles', value: allJobs.filter(j => j.remote).length, color: 'teal' },
            { label: 'Fresher Friendly', value: allJobs.filter(j => j.title.toLowerCase().includes('fresher')).length, color: 'amber' },
          ].map(({ label, value, color }) => (
            <div key={label} className="card p-4 text-center">
              <p className={`text-2xl font-display font-bold text-${color}-400`}>{value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search by role, company, or skill..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>
          <button
            onClick={() => setRemoteOnly(!remoteOnly)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border font-medium text-sm transition-all ${
              remoteOnly
                ? 'bg-teal-500/20 text-teal-400 border-teal-500/50'
                : 'bg-dark-700 text-gray-400 border-dark-500 hover:text-white'
            }`}
          >
            <Wifi size={15} /> Remote Only
          </button>
        </div>

        {/* Jobs List */}
        {isLoading ? (
          <div className="space-y-4">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="card p-5 animate-pulse h-28" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 card">
            <Briefcase size={40} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No jobs found matching your search.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        )}

        {/* Note */}
        <div className="text-center text-xs text-gray-500 pb-4">
          💡 Jobs are curated listings. Connect a jobs API (Adzuna, JSearch) for real-time data.
        </div>
      </div>
    </AppLayout>
  );
};

export default Jobs;
