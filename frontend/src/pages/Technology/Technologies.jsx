import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../../layouts/AppLayout';
import { technologies } from '../../services/api';
import { Search, Filter, ArrowRight, TrendingUp } from 'lucide-react';
import { TECH_CATEGORIES } from '../../constants';

const Technologies = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const { data: techs = [], isLoading } = useQuery({
    queryKey: ['technologies'],
    queryFn: () => technologies.getAll().then(r => r.data.data),
  });

  const filtered = techs.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'all' || t.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Technologies</h1>
          <p className="text-gray-400 mt-1">Master the technologies that matter. Interview questions, roadmaps, and resources.</p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search technologies..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-500'
            }`}
          >
            All
          </button>
          {TECH_CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeCategory === cat.value
                  ? 'bg-brand-600 text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-500'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="w-12 h-12 bg-dark-600 rounded-xl mb-3" />
                <div className="h-4 bg-dark-600 rounded mb-2" />
                <div className="h-3 bg-dark-600 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🔍</p>
                <p className="text-gray-400">No technologies found for "{search}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {filtered.map(tech => (
                  <Link
                    key={tech.id}
                    to={`/technologies/${tech.slug}`}
                    className="card-hover p-5 group relative"
                  >
                    {tech.is_trending && (
                      <div className="absolute top-3 right-3">
                        <span className="badge bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          <TrendingUp size={10} /> Hot
                        </span>
                      </div>
                    )}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${tech.color}15` }}
                    >
                      {tech.icon}
                    </div>
                    <h3 className="font-display font-semibold text-white">{tech.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 capitalize">{tech.category?.replace('_', '/')}</p>
                    <p className="text-xs text-gray-400 mt-2 line-clamp-2">{tech.description}</p>
                    <div className="flex items-center gap-1 mt-3 text-brand-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore <ArrowRight size={12} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
};

export default Technologies;
