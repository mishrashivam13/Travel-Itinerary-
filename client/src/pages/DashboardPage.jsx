import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Sparkles, Inbox, Plane, Map, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ItineraryCard from '../components/Itinerary/ItineraryCard';
import ShareModal from '../components/Share/ShareModal';

export default function DashboardPage() {
  const { user } = useAuth();
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [shareModal, setShareModal] = useState({
    open: false, itineraryId: null, isShared: false, shareToken: null, loading: false,
  });

  const fetchItineraries = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/itineraries?page=${page}&limit=9`);
      setItineraries(data.itineraries);
      setPagination(data.pagination);
    } catch { toast.error('Failed to load itineraries'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchItineraries(); }, [fetchItineraries]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this itinerary? This cannot be undone.')) return;
    try {
      await api.delete(`/itineraries/${id}`);
      toast.success('Itinerary deleted');
      setItineraries(prev => prev.filter(i => i._id !== id));
      setPagination(prev => ({ ...prev, total: prev.total - 1 }));
    } catch { toast.error('Failed to delete'); }
  };

  const handleShareToggle = (id) => {
    const it = itineraries.find(i => i._id === id);
    if (it) setShareModal({ open: true, itineraryId: id, isShared: it.isShared, shareToken: it.shareToken, loading: false });
  };

  const toggleShare = async () => {
    setShareModal(s => ({ ...s, loading: true }));
    try {
      const { data } = await api.post(`/itineraries/${shareModal.itineraryId}/share`);
      setShareModal(s => ({ ...s, isShared: data.isShared, shareToken: data.shareToken, loading: false }));
      setItineraries(prev =>
        prev.map(i => i._id === shareModal.itineraryId ? { ...i, ...data } : i)
      );
      toast.success(data.isShared ? 'Sharing enabled!' : 'Sharing disabled');
    } catch {
      toast.error('Failed to update sharing');
      setShareModal(s => ({ ...s, loading: false }));
    }
  };

  /* Stats */
  const sharedCount = itineraries.filter(i => i.isShared).length;
  const totalDays   = itineraries.reduce((sum, i) => sum + (i.itinerary?.totalDays || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Photo header ── */}
      <div className="relative overflow-hidden" style={{ minHeight: 200 }}>
        <img
          src="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1920&q=80"
          alt="Travel dashboard"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg,rgba(2,32,58,0.88) 0%,rgba(3,105,161,0.72) 60%,rgba(0,60,100,0.60) 100%)',
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-12"
          style={{ background: 'linear-gradient(to top,#f8fafc,transparent)' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Plane size={13} style={{ color: 'rgba(255,255,255,0.7)', transform: 'rotate(-45deg)' }} />
                <span className="text-sky-200 text-xs font-semibold">My Dashboard</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white drop-shadow-sm">
                Welcome back, {user?.name.split(' ')[0]} ✈
              </h1>
              <p className="text-sky-100 mt-1 text-sm">
                {pagination.total > 0
                  ? `${pagination.total} itiner${pagination.total === 1 ? 'y' : 'aries'} generated`
                  : 'No itineraries yet — create your first!'}
              </p>
            </div>
            <Link to="/upload"
              className="inline-flex items-center gap-2 bg-white text-sky-700 font-extrabold
                         px-5 py-3 rounded-2xl shadow-lg hover:bg-sky-50 hover:shadow-xl
                         transition-all self-start sm:self-auto flex-shrink-0">
              <Plus size={16} /> New Itinerary
            </Link>
          </div>

          {/* Quick stats */}
          {itineraries.length > 0 && (
            <div className="flex gap-4 mt-6 flex-wrap">
              {[
                { icon: Map,   label: `${pagination.total} Trips`,           },
                { icon: Clock, label: `${totalDays} Days Planned`,           },
                { icon: Plane, label: `${sharedCount} Shared`,               },
              ].map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.label}
                    className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30
                               rounded-xl px-3.5 py-2 text-white text-sm font-semibold">
                    <Icon size={14} className="text-sky-100" />
                    {s.label}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden"
                style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
                <div className="h-32 shimmer" />
                <div className="p-4 space-y-3">
                  <div className="h-4 shimmer rounded-lg w-3/4" />
                  <div className="h-3 shimmer rounded-lg w-1/2" />
                  <div className="h-3 shimmer rounded-lg w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : itineraries.length === 0 ? (
          <div className="text-center py-28">
            <div className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center
                            border-2 border-dashed border-sky-200 bg-sky-50">
              <Inbox size={36} className="text-sky-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-700 mb-2">No itineraries yet</h3>
            <p className="text-slate-400 mb-8 max-w-sm mx-auto leading-relaxed">
              Upload your travel documents and let AI build your perfect trip plan in seconds.
            </p>
            <Link to="/upload"
              className="btn-glow inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-extrabold
                         text-white text-base"
              style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)' }}>
              <Sparkles size={18} /> Generate My First Itinerary
            </Link>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {itineraries.map(item => (
                <ItineraryCard key={item._id} itinerary={item}
                  onDelete={handleDelete} onToggleShare={handleShareToggle} />
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {[...Array(pagination.pages)].map((_, i) => (
                  <button key={i} onClick={() => fetchItineraries(i + 1)}
                    className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                      pagination.page === i + 1
                        ? 'text-white shadow-md'
                        : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                    style={pagination.page === i + 1
                      ? { background: 'linear-gradient(135deg,#0369a1,#0891b2)' } : {}}>
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <ShareModal
        isOpen={shareModal.open}
        onClose={() => setShareModal(s => ({ ...s, open: false }))}
        isShared={shareModal.isShared}
        shareToken={shareModal.shareToken}
        onToggle={toggleShare}
        loading={shareModal.loading}
      />
    </div>
  );
}
