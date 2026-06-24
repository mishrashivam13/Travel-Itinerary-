import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plane, MapPin, Calendar, Lock, ExternalLink, Sparkles } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import api from '../services/api';
import ItineraryDetail from '../components/Itinerary/ItineraryDetail';

export default function SharedItineraryPage() {
  const { token } = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/itineraries/share/${token}`);
        setItinerary(data.itinerary);
      } catch { setNotFound(true); }
      finally { setLoading(false); }
    })();
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{
        background: 'linear-gradient(180deg,#0369a1 0%,#0ea5e9 35%,#38bdf8 65%,#bae6fd 100%)',
      }}>
        <div className="relative w-14 h-14">
          <div className="w-full h-full rounded-full border-4 border-white/40 border-t-white animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Plane size={20} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
          </div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{
        background: 'linear-gradient(180deg,#0369a1 0%,#0ea5e9 35%,#38bdf8 65%,#bae6fd 100%)',
      }}>
        <div className="text-center max-w-md bg-white/85 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center bg-red-50 border border-red-100">
            <Lock size={28} className="text-red-400" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800 mb-3">Link Not Available</h1>
          <p className="text-slate-500 mb-8">
            This itinerary link is invalid or sharing has been disabled by the owner.
          </p>
          <Link to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-white
                       transition-all active:scale-95 shadow-lg"
            style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)' }}>
            <Plane size={16} style={{ transform: 'rotate(-45deg)' }} />
            Create Your Own Itinerary
          </Link>
        </div>
      </div>
    );
  }

  const createdDate = (() => {
    try { return format(parseISO(itinerary.createdAt), 'MMMM d, yyyy'); } catch { return ''; }
  })();

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Sky header */}
      <div className="relative overflow-hidden" style={{
        background: 'linear-gradient(180deg,#0369a1 0%,#0ea5e9 30%,#38bdf8 60%,#bae6fd 85%,#f0f9ff 100%)',
        minHeight: 200,
      }}>
        <div className="sun-anim absolute" style={{
          top: 20, right: '10%',
          width: 44, height: 44, borderRadius: '50%',
          background: 'radial-gradient(circle,#fef9c3 0%,#fef08a 50%,rgba(254,240,138,0) 100%)',
        }} />
        <div className="cloud-1 absolute pointer-events-none" style={{ top: '10%', opacity: 0.8 }}>
          <div className="cloud-shape" style={{ width: 240, height: 72 }} />
        </div>
        <div className="cloud-3 absolute pointer-events-none" style={{ top: '48%', opacity: 0.6 }}>
          <div className="cloud-shape" style={{ width: 160, height: 48 }} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-10"
          style={{ background: 'linear-gradient(to top,#f8fafc,transparent)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-white
                          rounded-full px-4 py-1.5 text-xs text-sky-700 font-semibold mb-5 shadow-sm">
            <Plane size={12} style={{ transform: 'rotate(-45deg)' }} />
            Shared by {itinerary.userId?.name || 'a TripAI user'} · Powered by TripAI
          </div>
          <h1 className="text-3xl font-extrabold text-white leading-tight drop-shadow-sm mb-3">
            {itinerary.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-sky-100">
            {itinerary.itinerary?.destination && (
              <span className="flex items-center gap-1.5"><MapPin size={13} />{itinerary.itinerary.destination}</span>
            )}
            {createdDate && (
              <span className="flex items-center gap-1.5"><Calendar size={13} />{createdDate}</span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <ItineraryDetail itinerary={itinerary} />

        {/* CTA */}
        <div className="mt-10 rounded-3xl overflow-hidden shadow-xl border border-sky-100">
          <div className="relative text-center py-12 px-8" style={{
            background: 'linear-gradient(135deg,#0369a1 0%,#0891b2 100%)',
          }}>
            <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center shadow-xl
                            bg-white/20 border border-white/30 backdrop-blur-sm">
              <Sparkles size={22} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Generate Your Own AI Itinerary</h3>
            <p className="text-sky-100 mb-7 max-w-sm mx-auto leading-relaxed">
              Upload your travel documents and get a personalised, shareable day-by-day plan in seconds.
            </p>
            <Link to="/register"
              className="inline-flex items-center gap-2 bg-white font-bold px-7 py-3.5 rounded-2xl
                         text-sky-700 hover:bg-sky-50 transition-colors shadow-lg">
              <ExternalLink size={16} /> Try TripAI Free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
