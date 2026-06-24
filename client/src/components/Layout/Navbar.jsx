import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Plane, LogOut, LayoutDashboard, Plus, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLanding = location.pathname === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };

  const isActive = path => location.pathname === path;
  const floating = isLanding && !scrolled;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      floating
        ? 'bg-transparent border-b border-transparent'
        : 'bg-white/92 backdrop-blur-lg border-b border-slate-100 shadow-sm'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md
                            group-hover:shadow-lg group-hover:scale-105 transition-all duration-200"
              style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
              <Plane size={14} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
            </div>
            <span className={`font-extrabold text-[17px] tracking-tight transition-colors ${
              floating ? 'text-slate-800' : 'text-slate-800'
            }`}>TripAI</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1.5">
            {user ? (
              <>
                <Link to="/dashboard"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive('/dashboard')
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                  }`}>
                  <LayoutDashboard size={14} /> Dashboard
                </Link>

                <Link to="/upload"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold
                             text-white shadow-md hover:shadow-lg transition-all active:scale-95 ml-1"
                  style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)' }}>
                  <Plus size={14} /> New Itinerary
                </Link>

                <div className="w-px h-5 bg-slate-200 mx-2" />

                {/* Avatar */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white
                                  text-xs font-extrabold shadow-md flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-600 hidden lg:block">
                    {user.name.split(' ')[0]}
                  </span>
                </div>

                <button onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                             text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all ml-1">
                  <LogOut size={14} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600
                             hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all">
                  Sign in
                </Link>
                <Link to="/register"
                  className="px-5 py-2 rounded-xl text-sm font-bold text-white shadow-md
                             hover:shadow-lg transition-all active:scale-95 ml-1"
                  style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)' }}>
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 px-4 py-3 space-y-1 shadow-lg">
          {user ? (
            <>
              <div className="flex items-center gap-3 px-3 py-3 mb-1">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{user.name}</p>
                  <p className="text-slate-400 text-xs">{user.email}</p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-2" />
              <Link to="/dashboard"
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
                <LayoutDashboard size={16} className="text-slate-400" /> Dashboard
              </Link>
              <Link to="/upload"
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-sky-700 hover:bg-sky-50">
                <Plus size={16} /> New Itinerary
              </Link>
              <button onClick={handleLogout}
                className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login"
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
                Sign in
              </Link>
              <Link to="/register"
                className="block px-3 py-2.5 rounded-xl text-sm font-bold text-sky-700 hover:bg-sky-50">
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
