import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, Zap, ArrowRight, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../../utils/helpers';
import { LEVELS } from '../../constants';

const Register = () => {
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    experienceLevel: 'fresher', targetRole: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const data = await register(form);
      toast.success(data.message);
      navigate('/dashboard');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-brand-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-teal flex items-center justify-center shadow-lg shadow-brand-500/30">
              <Zap size={22} className="text-white" />
            </div>
            <span className="font-display font-bold text-3xl text-white">
              Super<span className="gradient-text">Prep</span>
            </span>
          </Link>
          <p className="mt-3 text-gray-400">Join 10,000+ developers leveling up</p>
        </div>

        <div className="card p-8 glow">
          <h2 className="font-display text-2xl font-bold text-white mb-6">Create Account</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input type="text" className="input" placeholder="John Doe"
                value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input type="email" className="input" placeholder="you@example.com"
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} className="input pr-11"
                  placeholder="At least 6 characters"
                  value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Experience Level</label>
              <div className="grid grid-cols-2 gap-2">
                {LEVELS.map(level => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => setForm(p => ({ ...p, experienceLevel: level.value }))}
                    className={`relative flex flex-col items-start p-3 rounded-xl border text-left transition-all
                      ${form.experienceLevel === level.value
                        ? 'border-brand-500 bg-brand-600/20'
                        : 'border-dark-500 bg-dark-700 hover:border-dark-400'
                      }`}
                  >
                    {form.experienceLevel === level.value && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-brand-500 rounded-full flex items-center justify-center">
                        <Check size={10} className="text-white" />
                      </div>
                    )}
                    <span className="text-lg mb-1">{level.icon}</span>
                    <span className="text-sm font-semibold text-white">{level.label}</span>
                    <span className="text-xs text-gray-400">{level.description}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Target Role <span className="text-gray-500">(optional)</span>
              </label>
              <input type="text" className="input" placeholder="e.g. Full Stack Developer, SDE-2"
                value={form.targetRole} onChange={e => setForm(p => ({ ...p, targetRole: e.target.value }))} />
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              {loading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <> Create Account <ArrowRight size={16} /> </>
              }
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
