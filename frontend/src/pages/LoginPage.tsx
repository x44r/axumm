import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/admin/context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/dashboard');
    } catch {
      setError('Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <p className="font-serif text-3xl text-[#2C1810]">Axum</p>
          <p className="text-[9px] tracking-[0.45em] uppercase text-[#D4AF37] mt-0.5">
            Artifact Gallery
          </p>
        </div>

        <div className="bg-white border border-[#E8DDD0] p-8">
          <h2 className="font-serif text-xl text-[#2C1810] mb-1">Sign In</h2>
          <p className="text-xs text-[#2C1810]/40 tracking-wider mb-6">
            Admin credentials redirect to the dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 block mb-1">
                Username
              </label>
              <input
                required
                className="input-museum"
                placeholder="Enter username"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
              />
            </div>

            <div>
              <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 block mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPass ? 'text' : 'password'}
                  className="input-museum pr-10"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2C1810]/30 hover:text-[#2C1810]/60"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500 tracking-wide">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3 mt-2 disabled:opacity-50"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <button
            onClick={() => navigate('/')}
            className="w-full text-center text-xs text-[#2C1810]/30 hover:text-[#D4AF37] tracking-wider uppercase mt-5 transition-colors"
          >
            ← Back to Gallery
          </button>
        </div>
      </div>
    </div>
  );
}
