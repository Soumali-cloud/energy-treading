import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Mail, Lock, User, Zap } from 'lucide-react';

const AuthPage = ({ isLogin = true }) => {
  const [formData, setFormData] = React.useState({
    username: '',
    email: '',
    password: '',
    systemType: 'solar',
    systemCapacity: 5,
  });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let result;
      if (isLogin) {
        result = await login(formData.email, formData.password);
      } else {
        result = await register(
          formData.username,
          formData.email,
          formData.password,
          formData.systemType,
          parseFloat(formData.systemCapacity)
        );
      }

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-darker to-dark flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2 flex items-center justify-center gap-2">
            <Zap size={32} />
            GridChain
          </h1>
          <p className="text-text-secondary">Decentralized Energy Trading Platform</p>
        </div>

        {/* Card */}
        <div className="glass p-8 rounded-lg border border-primary/20">
          <h2 className="text-2xl font-bold mb-6">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            {!isLogin && (
              <div>
                <label className="block text-sm text-text-secondary mb-2">Username</label>
                <div className="flex items-center gap-2 px-4 py-3 bg-dark border border-primary/20 rounded-lg focus-within:border-primary transition">
                  <User size={18} className="text-text-secondary" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Your username"
                    required={!isLogin}
                    className="flex-1 bg-transparent outline-none text-white"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm text-text-secondary mb-2">Email</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-dark border border-primary/20 rounded-lg focus-within:border-primary transition">
                <Mail size={18} className="text-text-secondary" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-transparent outline-none text-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-text-secondary mb-2">Password</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-dark border border-primary/20 rounded-lg focus-within:border-primary transition">
                <Lock size={18} className="text-text-secondary" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="flex-1 bg-transparent outline-none text-white"
                />
              </div>
            </div>

            {/* System Type (Register only) */}
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-text-secondary mb-2">System Type</label>
                  <select
                    name="systemType"
                    value={formData.systemType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-dark border border-primary/20 rounded-lg text-white focus:outline-none focus:border-primary"
                  >
                    <option value="solar">Solar</option>
                    <option value="wind">Wind</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-text-secondary mb-2">Capacity (kW)</label>
                  <input
                    type="number"
                    name="systemCapacity"
                    value={formData.systemCapacity}
                    onChange={handleChange}
                    min="1"
                    max="100"
                    className="w-full px-4 py-2 bg-dark border border-primary/20 rounded-lg text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition font-medium disabled:opacity-50"
            >
              {loading ? 'Loading...' : isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center text-text-secondary text-sm">
            {isLogin ? (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="text-primary hover:text-accent transition font-medium"
                >
                  Register
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-primary hover:text-accent transition font-medium"
                >
                  Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
