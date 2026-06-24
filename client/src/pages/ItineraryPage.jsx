import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Trash2, Calendar, MapPin, Plane } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, parseISO } from 'date-fns';
import api from '../services/api';
import ItineraryDetail from '../components/Itinerary/ItineraryDetail';
import ShareModal from '../components/Share/ShareModal';

export default function ItineraryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [shareModal, setShareModal] = useState({ open: false, loading: false });

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/itineraries/${id}`);
        setItinerary(data.itinerary);
      } catch {
        toast.error('Itinerary not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    })();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this itinerary permanently?')) return;
    try {
      await api.delete(`/itineraries/${id}`);
      toast.success('Deleted successfully');
      navigate('/dashboard');
    } catch { toast.error('Failed to delete'); }
  };

  const toggleShare = async () => {
    setShareModal(s => ({ ...s, loading: true }));
    try {
      const { data } = await api.post(`/itineraries/${id}/share`);
      setItinerary(prev => ({ ...prev, isShared: data.isShared, shareToken: data.shareToken }));
      toast.success(data.isShared ? 'Sharing enabled!' : 'Sharing disabled');
    } catch { toast.error('Failed to update sharing'); }
    finally { setShareModal(s => ({ ...s, loading: false })); }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 space-y-4">
        <div className="h-8 bg-slate-200 rounded-lg w-1/3 animate-pulse" />
        <div className="card animate-pulse space-y-3">
          <div className="h-32 bg-slate-200 rounded-xl" />
          <div className="h-4 bg-slate-200 rounded w-2/3" />
          <div className="h-4 bg-slate-100 rounded w-1/2" />
        </div>
      </div>
    );
  }
  if (!itinerary) return null;

  const createdDate = (() => {
    try { return format(parseISO(itinerary.createdAt), 'MMMM d, yyyy'); } catch { return ''; }
  })();

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Sky header */}
      <div className="relative overflow-hidden" style={{
        background: 'linear-gradient(180deg,#0369a1 0%,#0ea5e9 30%,#38bdf8 60%,#bae6fd 85%,#f0f9ff 100%)',
        minHeight: 180,
      }}>
        <div className="sun-anim absolute" style={{
          top: 20, right: '9%',
          width: 44, height: 44, borderRadius: '50%',
          background: 'radial-gradient(circle,#fef9c3 0%,#fef08a 50%,rgba(254,240,138,0) 100%)',
        }} />
        <div className="cloud-1 absolute pointer-events-none" style={{ top: '12%', opacity: 0.75 }}>
          <div className="cloud-shape" style={{ width: 220, height: 66 }} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-10"
          style={{ background: 'linear-gradient(to top,#f8fafc,transparent)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <Link to="/dashboard"
              className="flex items-center gap-1.5 text-sky-100 hover:text-white text-sm font-medium transition-colors">
              <ArrowLeft size={15} /> Dashboard
            </Link>
            <div className="flex items-center gap-2">
              <button onClick={() => setShareModal({ open: true, loading: false })}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold
                            border backdrop-blur-sm transition-colors ${
                  itinerary.isShared
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-700 hover:bg-emerald-100/80'
                    : 'bg-white/70 border-white text-sky-700 hover:bg-white'
                }`}>
                <Share2 size={14} />
                {itinerary.isShared ? 'Shared' : 'Share'}
              </button>
              <button onClick={handleDelete}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold
                           border bg-white/70 border-white text-red-600 hover:bg-white transition-colors">
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>

          <h1 className="text-3xl font-extrabold text-white leading-tight drop-shadow-sm">
            {itinerary.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-sky-100">
            {itinerary.itinerary?.destination && (
              <span className="flex items-center gap-1.5">
                <MapPin size={13} /> {itinerary.itinerary.destination}
              </span>
            )}
            {createdDate && (
              <span className="flex items-center gap-1.5">
                <Calendar size={13} /> Generated {createdDate}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <ItineraryDetail itinerary={itinerary} />
      </div>

      <ShareModal
        isOpen={shareModal.open}
        onClose={() => setShareModal(s => ({ ...s, open: false }))}
        isShared={itinerary.isShared}
        shareToken={itinerary.shareToken}
        onToggle={toggleShare}
        loading={shareModal.loading}
      />
    </div>
  );
}
