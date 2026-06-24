import { Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, Share2, Trash2, ChevronRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const GRADIENTS = [
  ['from-sky-400 to-blue-600',     '#0369a1'],
  ['from-violet-400 to-purple-600','#7c3aed'],
  ['from-orange-400 to-red-500',   '#ea580c'],
  ['from-teal-400 to-emerald-500', '#0d9488'],
  ['from-pink-400 to-rose-500',    '#e11d48'],
  ['from-indigo-400 to-blue-500',  '#4338ca'],
];

export default function ItineraryCard({ itinerary, onDelete, onToggleShare }) {
  const { _id, title, itinerary: plan, isShared, createdAt, extractedData } = itinerary;
  const [gradClass, gradColor] = GRADIENTS[(_id.charCodeAt(0) + _id.charCodeAt(1)) % GRADIENTS.length];
  const destination = plan?.destination || extractedData?.destinations?.[0] || 'Trip';
  const totalDays = plan?.totalDays || plan?.days?.length || '—';

  const formattedDate = (() => {
    try { return format(parseISO(createdAt), 'MMM d, yyyy'); }
    catch { return '—'; }
  })();

  const previewDays = plan?.days?.slice(0, 2) || [];

  return (
    <div className="group bg-white rounded-3xl border border-slate-100 overflow-hidden
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col animate-fade-in"
      style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>

      {/* Header gradient */}
      <div className={`bg-gradient-to-br ${gradClass} p-5 relative overflow-hidden`}>
        {/* Subtle radial overlay */}
        <div className="absolute inset-0 opacity-20"
          style={{ background: 'radial-gradient(circle at 80% 20%,white,transparent 60%)' }} />

        <div className="relative z-10 flex items-start justify-between">
          <div className="flex-1 min-w-0 pr-3">
            <div className="flex items-center gap-1.5 text-white/80 text-xs font-semibold mb-1.5">
              <MapPin size={11} />
              <span className="truncate">{destination}</span>
            </div>
            <h3 className="text-white font-extrabold text-lg leading-tight line-clamp-2">{title}</h3>
          </div>
          <div className="bg-white/20 rounded-2xl px-3 py-2 text-center flex-shrink-0">
            <p className="text-white font-black text-xl leading-none">{totalDays}</p>
            <p className="text-white/80 text-[10px] font-semibold mt-0.5">
              {totalDays === 1 ? 'day' : 'days'}
            </p>
          </div>
        </div>

        {isShared && (
          <div className="absolute top-4 right-4 bg-emerald-400/90 text-white text-[10px] font-bold
                          px-2 py-0.5 rounded-full flex items-center gap-1">
            <Share2 size={9} /> Shared
          </div>
        )}
      </div>

      {/* Day preview */}
      {previewDays.length > 0 ? (
        <div className="divide-y divide-slate-50">
          {previewDays.map(d => (
            <div key={d.dayNumber} className="flex items-center gap-3 px-4 py-2.5">
              <div className="w-5 h-5 rounded-md flex items-center justify-center text-white
                              text-[10px] font-extrabold flex-shrink-0" style={{ background: gradColor }}>
                {d.dayNumber}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-700 text-xs font-semibold truncate">{d.title}</p>
                {d.theme && <p className="text-slate-400 text-[10px] truncate">{d.theme}</p>}
              </div>
            </div>
          ))}
        </div>
      ) : plan?.overview ? (
        <div className="px-4 py-3">
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{plan.overview}</p>
        </div>
      ) : null}

      {/* Footer */}
      <div className="mt-auto px-4 py-3 border-t border-slate-100 flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-slate-400 text-[11px] flex-1 min-w-0">
          <Calendar size={11} />
          <span className="truncate">{formattedDate}</span>
        </div>

        {/* Action strip */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => onToggleShare(_id)}
            title={isShared ? 'Stop sharing' : 'Share'}
            className={`p-2 rounded-xl border transition-all ${
              isShared
                ? 'bg-emerald-50 border-emerald-100 text-emerald-500 hover:bg-emerald-100'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            }`}>
            <Share2 size={13} />
          </button>
          <button
            onClick={() => onDelete(_id)}
            title="Delete"
            className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-400
                       hover:bg-red-50 hover:border-red-100 hover:text-red-500 transition-all">
            <Trash2 size={13} />
          </button>
          <Link to={`/itinerary/${_id}`}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-white
                       transition-all active:scale-95 shadow-sm"
            style={{ background: gradColor }}>
            View <ChevronRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
