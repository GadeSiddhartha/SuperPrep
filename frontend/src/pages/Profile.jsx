import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import AppLayout from '../layouts/AppLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { LEVELS } from '../constants';
import { User, Check, Save, BarChart2, Zap, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import LevelBadge from '../components/common/LevelBadge';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    experienceLevel: user?.experience_level || 'fresher',
    targetRole: user?.target_role || '',
  });
  const [saving, setSaving] = useState(false);

  const { data: statsData } = useQuery({
    queryKey: ['user-stats'],
    queryFn: () => api.get('/progress/stats').then(r => r.data.data),
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/auth/me', form);
      updateUser({ name: form.name, experience_level: form.experienceLevel, target_role: form.targetRole });
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
        <h1 className="font-display text-3xl font-bold text-white">Profile Settings</h1>

        {/* Avatar & Info */}
        <div className="card p-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/40 to-accent-teal/30 flex items-center justify-center text-2xl font-bold text-white border border-brand-500/30">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-white">{user?.name}</h2>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <div className="mt-2">
              <LevelBadge level={user?.experience_level} />
            </div>
          </div>
        </div>

        {/* Stats */}
        {statsData && (
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Questions Viewed', value: statsData.total_viewed || 0, icon: BarChart2, color: 'brand' },
              { label: 'Completed', value: statsData.completed || 0, icon: Check, color: 'emerald' },
              { label: 'Streak', value: `${statsData.streakCount || 0}d`, icon: Zap, color: 'amber' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="card p-4 text-center">
                <Icon size={16} className={`text-${color}-400 mx-auto mb-1`} />
                <p className={`text-xl font-display font-bold text-${color}-400`}>{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Edit Form */}
        <div className="card p-6">
          <h3 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
            <User size={16} /> Edit Profile
          </h3>
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                className="input"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Experience Level</label>
              <div className="grid grid-cols-2 gap-2">
                {LEVELS.map(level => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => setForm(p => ({ ...p, experienceLevel: level.value }))}
                    className={`relative flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                      form.experienceLevel === level.value
                        ? 'border-brand-500 bg-brand-600/20'
                        : 'border-dark-500 bg-dark-700 hover:border-dark-400'
                    }`}
                  >
                    <span className="text-lg">{level.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white">{level.label}</p>
                      <p className="text-xs text-gray-400">{level.description}</p>
                    </div>
                    {form.experienceLevel === level.value && (
                      <Check size={14} className="absolute top-2 right-2 text-brand-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Target Role</label>
              <input
                type="text"
                className="input"
                placeholder="e.g. Full Stack Developer, SDE-2 at FAANG"
                value={form.targetRole}
                onChange={e => setForm(p => ({ ...p, targetRole: e.target.value }))}
              />
            </div>

            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
              {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={15} />}
              Save Changes
            </button>
          </form>
        </div>

        {/* Activity by Tech */}
        {statsData?.byTechnology?.length > 0 && (
          <div className="card p-6">
            <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart2 size={16} /> Activity by Technology
            </h3>
            <div className="space-y-3">
              {statsData.byTechnology.slice(0, 6).map(tech => (
                <div key={tech.technology_slug} className="flex items-center gap-3">
                  <p className="text-sm text-gray-300 capitalize w-28 truncate">{tech.technology_slug}</p>
                  <div className="flex-1 bg-dark-600 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-brand-500 to-accent-teal h-2 rounded-full"
                      style={{ width: `${Math.min(100, (tech.count / (statsData.total_viewed || 1)) * 100 * 3)}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-12 text-right">{tech.count} views</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Profile;
