import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Plane, ArrowRight, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const BG = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=85';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Welcome to TripAI!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const set = field => e => setForm({ ...form, [field]: e.target.value });

  const pwStrength = form.password.length === 0 ? 0
    : form.password.length < 6 ? 1
    : form.password.length < 8 ? 2
    : form.password.length < 12 ? 3 : 4;
  const pwColors = ['bg-slate-200','bg-red-400','bg-amber-400','bg-sky-400','bg-emerald-400'];
  const pwLabels = ['','Weak','Fair','Good','Strong'];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">

      {/* ── Left panel — photo ── */}
      <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 overflow-hidden">
        <img src={BG} alt="Beautiful mountain landscape"
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg,rgba(2,28,52,0.88) 0%,rgba(3,70,110,0.72) 55%,rgba(0,50,80,0.60) 100%)',
        }} />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
            <Plane size={17} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">TripAI</span>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-3">Get started free</p>
          <h2 className="text-4xl font-black text-white leading-tight mb-4"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
            Your next great<br />adventure starts here.
          </h2>
          <p className="text-white/70 text-base leading-relaxed max-w-sm">
            Create a free account, upload your travel bookings, and get a beautifully
            organised itinerary — ready to share in under 30 seconds.
          </p>

          {/* Feature highlights */}
          <div className="mt-8 space-y-3">
            {[
              'AI reads PDFs and photos automatically',
              'Day-by-day plan with restaurants & activities',
              'Share with your group via one link',
            ].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-400/30 border border-emerald-400/50
                                flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <p className="text-white/75 text-sm">{f}</p>
              </div>
            ))}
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

          <h1 className="text-2xl font-black text-slate-800 mb-1">Create your account</h1>
          <p className="text-slate-500 text-sm mb-8">Start generating AI travel itineraries — free</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Full Name</label>
              <div className="relative">
                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={form.name} onChange={set('name')}
                  placeholder="Alex Johnson" required maxLength={50} className="input pl-10" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={form.email} onChange={set('email')}
                  placeholder="you@example.com" required className="input pl-10" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Password</label>
                {form.password.length > 0 && (
                  <span className={`text-[11px] font-bold ${
                    pwStrength <= 1 ? 'text-red-500' : pwStrength === 2 ? 'text-amber-500'
                    : pwStrength === 3 ? 'text-sky-500' : 'text-emerald-500'
                  }`}>{pwLabels[pwStrength]}</span>
                )}
              </div>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')}
                  placeholder="Min. 6 characters" required minLength={6} className="input pl-10 pr-11" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {form.password.length > 0 && (
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      i <= pwStrength ? pwColors[pwStrength] : 'bg-slate-200'
                    }`} />
                  ))}
                </div>
              )}
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-extrabold text-white text-sm
                         flex items-center justify-center gap-2 mt-2 disabled:opacity-60
                         transition-all active:scale-95"
              style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)',
                       boxShadow: loading ? 'none' : '0 8px 28px rgba(3,105,161,0.45)' }}>
              {loading
                ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Creating account…</>
                : <>Create Account <ArrowRight size={15} /></>}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
            <div className="relative flex justify-center">
              <span className="bg-slate-50 px-3 text-xs text-slate-400 font-medium">Already have an account?</span>
            </div>
          </div>

          <Link to="/login"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm
                       border-2 border-slate-200 text-slate-700 hover:bg-white hover:border-sky-200
                       hover:text-sky-700 transition-all">
            Sign in instead →
          </Link>
        </div>
      </div>
    </div>
  );
}
