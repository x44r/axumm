import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, User, ArrowRight } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'w-full pl-12 pr-4 py-4 border-2 border-[#E8DDD0] focus:outline-none focus:border-[#D4AF37] transition-all font-medium text-sm text-[#2C1810] placeholder-[#2C1810]/30';

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-4">
      <div className="bg-white border border-[#E8DDD0] p-10 w-full max-w-md shadow-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-[#2C1810] flex items-center justify-center mx-auto mb-4">
            <span className="text-[#D4AF37] font-serif font-bold text-2xl">A</span>
          </div>
          <h1 className="font-serif text-3xl text-[#2C1810] mb-1">Admin Portal</h1>
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#2C1810]/40">Axum Artifact Gallery</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="border border-red-200 bg-red-50 text-red-600 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#2C1810]/50 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={18} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputCls}
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#2C1810]/50 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputCls}
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2C1810] text-[#D4AF37] font-bold py-4 tracking-widest uppercase text-sm hover:bg-[#3D2415] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <><div className="w-4 h-4 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" /> Signing in…</>
            ) : (
              <><span>Sign In</span><ArrowRight size={16} /></>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] px-6 py-3 inline-block">
            <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-1">Default Credentials</p>
            <p className="font-serif text-[#D4AF37] font-semibold">admin / admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
