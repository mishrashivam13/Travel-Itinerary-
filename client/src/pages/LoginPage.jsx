import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Plane, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const BG = 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1920&q=85';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">

      {/* ── Left panel — photo ── */}
      <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 overflow-hidden">
        <img src={BG} alt="Scenic aerial travel view"
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg,rgba(2,28,52,0.85) 0%,rgba(3,80,130,0.70) 60%,rgba(0,40,80,0.60) 100%)',
        }} />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
            <Plane size={17} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">TripAI</span>
        </div>

        {/* Headline */}
        <div className="relative z-10">
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-3">AI Travel Planning</p>
          <h2 className="text-4xl font-black text-white leading-tight mb-4"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
            Turn your bookings<br />into the perfect trip.
          </h2>
          <p className="text-white/70 text-base leading-relaxed max-w-sm">
            Upload your documents — flight tickets, hotel confirmations, rail passes — and get a
            beautiful day-by-day itinerary in seconds.
          </p>

          {/* Social proof */}
          <div className="flex items-center gap-3 mt-8">
            <div className="flex -space-x-2">
              {['#0891b2','#7c3aed','#0d9488','#ea580c'].map((c,i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: c }}>
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <p className="text-white/70 text-sm">
              <span className="text-white font-bold">500+</span> itineraries generated
            </p>
          </div>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-slate-50">
        <div className="w-full max-w-sm animate-slide-up">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md"
              style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
              <Plane size={14} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
            </div>
            <span className="font-extrabold text-slate-800 text-lg">TripAI</span>
          </div>

          <h1 className="text-2xl font-black text-slate-800 mb-1">Welcome back</h1>
          <p className="text-slate-500 text-sm mb-8">Sign in to continue your adventures</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com" required className="input pl-10" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPw ? 'text' : 'password'} value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••" required className="input pl-10 pr-11" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-extrabold text-white text-sm
                         flex items-center justify-center gap-2 mt-2 disabled:opacity-60
                         transition-all active:scale-95"
              style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)',
                       boxShadow: loading ? 'none' : '0 8px 28px rgba(3,105,161,0.45)' }}>
              {loading
                ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Signing in…</>
                : <>Sign In <ArrowRight size={15} /></>}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
            <div className="relative flex justify-center">
              <span className="bg-slate-50 px-3 text-xs text-slate-400 font-medium">New to TripAI?</span>
            </div>
          </div>

          <Link to="/register"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm
                       border-2 border-slate-200 text-slate-700 hover:bg-white hover:border-sky-200
                       hover:text-sky-700 transition-all">
            <Sparkles size={14} className="text-sky-400" />
            Create a free account
          </Link>
        </div>
      </div>
    </div>
  );
}
