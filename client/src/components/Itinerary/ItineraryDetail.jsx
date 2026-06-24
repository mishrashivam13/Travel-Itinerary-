import {
  Plane, Hotel, MapPin, Clock, Utensils, Camera,
  Star, Package, ChevronDown, ChevronUp, Lightbulb, CheckSquare,
} from 'lucide-react';
import { useState } from 'react';

const TYPE_CONFIG = {
  transport:  { icon: Plane,    bg: 'bg-blue-50',    border: 'border-blue-100',   text: 'text-blue-600',    dot: 'bg-blue-400'    },
  hotel:      { icon: Hotel,    bg: 'bg-purple-50',  border: 'border-purple-100', text: 'text-purple-600',  dot: 'bg-purple-400'  },
  activity:   { icon: Star,     bg: 'bg-amber-50',   border: 'border-amber-100',  text: 'text-amber-600',   dot: 'bg-amber-400'   },
  meal:       { icon: Utensils, bg: 'bg-emerald-50', border: 'border-emerald-100',text: 'text-emerald-600', dot: 'bg-emerald-400' },
  sightseeing:{ icon: Camera,   bg: 'bg-pink-50',    border: 'border-pink-100',   text: 'text-pink-600',    dot: 'bg-pink-400'    },
  other:      { icon: MapPin,   bg: 'bg-slate-50',   border: 'border-slate-200',  text: 'text-slate-500',   dot: 'bg-slate-300'   },
};

/* ── Activity row ── */
const ActivityItem = ({ activity, isLast }) => {
  const cfg = TYPE_CONFIG[activity.type] || TYPE_CONFIG.other;
  const Icon = cfg.icon;

  return (
    <div className="flex gap-4 group">
      {/* Timeline col */}
      <div className="flex flex-col items-center flex-shrink-0 w-9">
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0
                         ${cfg.bg} ${cfg.border} ${cfg.text} group-hover:scale-110 transition-transform`}>
          <Icon size={15} />
        </div>
        {!isLast && <div className={`w-0.5 flex-1 mt-2 mb-1 rounded-full ${cfg.dot} opacity-20`} />}
      </div>

      {/* Content */}
      <div className={`flex-1 ${isLast ? 'pb-0' : 'pb-6'}`}>
        <div className="flex items-start gap-2 flex-wrap">
          <div className="flex-1 min-w-0">
            {activity.time && (
              <p className={`text-[11px] font-bold mb-0.5 flex items-center gap-1 ${cfg.text}`}>
                <Clock size={9} />
                {activity.time}
                {activity.duration && <span className="text-slate-300 font-normal">· {activity.duration}</span>}
              </p>
            )}
            <h4 className="font-bold text-slate-800 text-sm leading-tight">{activity.title}</h4>
          </div>
          <span className={`badge border ${cfg.bg} ${cfg.border} ${cfg.text} capitalize flex-shrink-0 text-[10px]`}>
            {activity.type}
          </span>
        </div>

        {activity.description && (
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{activity.description}</p>
        )}
        {activity.location && (
          <p className={`text-xs mt-1.5 flex items-center gap-1 ${cfg.text} opacity-75`}>
            <MapPin size={9} />
            {activity.location}
          </p>
        )}
        {activity.tips && (
          <div className={`mt-2.5 p-3 rounded-xl border ${cfg.bg} ${cfg.border}`}>
            <p className="text-xs text-slate-600">
              <span className={`font-bold ${cfg.text}`}>Tip: </span>
              {activity.tips}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ── Day card ── */
const DAY_COLORS = [
  { bar: '#0369a1', light: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-600'   },
  { bar: '#7c3aed', light: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-600' },
  { bar: '#0891b2', light: 'bg-sky-50',    text: 'text-sky-700',    badge: 'bg-sky-600'    },
  { bar: '#0d9488', light: 'bg-teal-50',   text: 'text-teal-700',   badge: 'bg-teal-600'   },
  { bar: '#ea580c', light: 'bg-orange-50', text: 'text-orange-700', badge: 'bg-orange-600' },
  { bar: '#e11d48', light: 'bg-rose-50',   text: 'text-rose-700',   badge: 'bg-rose-600'   },
  { bar: '#16a34a', light: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-600'  },
];

const DayCard = ({ day }) => {
  const [expanded, setExpanded] = useState(true);
  const color = DAY_COLORS[(day.dayNumber - 1) % DAY_COLORS.length];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden mb-4 shadow-sm
                    hover:shadow-md transition-shadow">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left"
      >
        {/* Colored top bar */}
        <div className="h-1 w-full" style={{ background: color.bar }} />
        <div className={`flex items-center justify-between gap-3 p-4 ${expanded ? '' : 'hover:bg-slate-50'} transition-colors`}>
          <div className="flex items-center gap-3.5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white
                             font-black text-sm flex-shrink-0 shadow-sm ${color.badge}`}>
              {day.dayNumber}
            </div>
            <div>
              <p className={`text-[11px] font-bold uppercase tracking-wide ${color.text}`}>
                {day.date ? `Day ${day.dayNumber} · ${day.date}` : `Day ${day.dayNumber}`}
              </p>
              <h3 className="font-extrabold text-slate-800 text-sm leading-tight">{day.title}</h3>
              {day.theme && (
                <p className={`text-xs mt-0.5 ${color.text} opacity-80`}>{day.theme}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {day.activities?.length > 0 && (
              <span className="text-[11px] font-semibold text-slate-400">
                {day.activities.length} {day.activities.length === 1 ? 'activity' : 'activities'}
              </span>
            )}
            <div className="text-slate-300">
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </div>
        </div>
      </button>

      {expanded && day.activities?.length > 0 && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100">
          {day.activities.map((activity, idx) => (
            <ActivityItem
              key={idx}
              activity={activity}
              isLast={idx === day.activities.length - 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════════ */
export default function ItineraryDetail({ itinerary }) {
  const { itinerary: plan, extractedData } = itinerary;

  if (!plan) {
    return (
      <div className="text-center py-20 text-slate-400">
        <MapPin size={32} className="mx-auto mb-3 opacity-30" />
        <p className="font-medium">Itinerary data not available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">

      {/* Overview banner */}
      {plan.overview && (
        <div className="rounded-2xl overflow-hidden shadow-sm border border-sky-100">
          <div className="h-1.5" style={{ background: 'linear-gradient(90deg,#0369a1,#0891b2,#0d9488)' }} />
          <div className="p-5 bg-gradient-to-br from-sky-50 to-teal-50">
            <p className="text-slate-700 leading-relaxed text-sm">{plan.overview}</p>
            <div className="flex flex-wrap gap-3 mt-4">
              {plan.destination && (
                <span className="inline-flex items-center gap-1.5 bg-white/80 border border-sky-100
                                 rounded-full px-3.5 py-1.5 text-xs font-bold text-sky-700 shadow-sm">
                  <MapPin size={11} /> {plan.destination}
                </span>
              )}
              {plan.totalDays && (
                <span className="inline-flex items-center gap-1.5 bg-white/80 border border-sky-100
                                 rounded-full px-3.5 py-1.5 text-xs font-bold text-sky-700 shadow-sm">
                  <Clock size={11} /> {plan.totalDays} {plan.totalDays === 1 ? 'day' : 'days'}
                </span>
              )}
              {plan.days?.reduce((n, d) => n + (d.activities?.length || 0), 0) > 0 && (
                <span className="inline-flex items-center gap-1.5 bg-white/80 border border-sky-100
                                 rounded-full px-3.5 py-1.5 text-xs font-bold text-sky-700 shadow-sm">
                  <Star size={11} />
                  {plan.days.reduce((n, d) => n + (d.activities?.length || 0), 0)} activities
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Flights */}
      {extractedData?.flights?.length > 0 && (
        <div className="card">
          <h3 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2 text-sm">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100">
              <Plane size={14} className="text-blue-500" />
            </div>
            Flights
          </h3>
          <div className="space-y-3">
            {extractedData.flights.map((flight, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-center min-w-[56px]">
                  <p className="font-black text-slate-800 text-lg leading-none">{flight.from}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{flight.departureTime || '—'}</p>
                </div>
                <div className="flex-1 flex items-center gap-2">
                  <div className="h-px flex-1 bg-slate-200" />
                  <div className="flex flex-col items-center gap-0.5">
                    <Plane size={14} className="text-blue-400 rotate-90 sm:rotate-0" style={{ transform: 'rotate(-45deg)' }} />
                    {flight.airline && <p className="text-[10px] text-slate-400 font-medium">{flight.airline}</p>}
                    {flight.flightNumber && <p className="text-[10px] text-blue-500 font-bold">{flight.flightNumber}</p>}
                  </div>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                <div className="text-center min-w-[56px]">
                  <p className="font-black text-slate-800 text-lg leading-none">{flight.to}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{flight.arrivalTime || '—'}</p>
                </div>
                {(flight.departureDate || flight.bookingRef) && (
                  <div className="text-right text-xs text-slate-400 hidden sm:block">
                    {flight.departureDate && <p className="font-medium">{flight.departureDate}</p>}
                    {flight.bookingRef && <p className="text-[10px] font-mono mt-0.5">{flight.bookingRef}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hotels */}
      {extractedData?.hotels?.length > 0 && (
        <div className="card">
          <h3 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2 text-sm">
            <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center border border-purple-100">
              <Hotel size={14} className="text-purple-500" />
            </div>
            Accommodations
          </h3>
          <div className="space-y-3">
            {extractedData.hotels.map((hotel, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="font-bold text-slate-800">{hotel.name}</p>
                {hotel.address && <p className="text-xs text-slate-500 mt-0.5">{hotel.address}</p>}
                <div className="flex flex-wrap gap-3 mt-2.5">
                  {hotel.checkIn && (
                    <span className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg px-2.5 py-1">
                      Check-in <strong>{hotel.checkIn}</strong>
                    </span>
                  )}
                  {hotel.checkOut && (
                    <span className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg px-2.5 py-1">
                      Check-out <strong>{hotel.checkOut}</strong>
                    </span>
                  )}
                  {hotel.roomType && (
                    <span className="text-xs text-purple-600 bg-purple-50 border border-purple-100 rounded-lg px-2.5 py-1">
                      {hotel.roomType}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day-by-day */}
      {plan.days?.length > 0 && (
        <div>
          <h3 className="font-extrabold text-slate-800 mb-4 text-base flex items-center gap-2">
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg,#0369a1,#0d9488)' }} />
            Day-by-Day Itinerary
          </h3>
          {plan.days.map(day => <DayCard key={day.dayNumber} day={day} />)}
        </div>
      )}

      {/* Tips & Packing */}
      <div className="grid md:grid-cols-2 gap-4">
        {plan.generalTips?.length > 0 && (
          <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5">
            <h3 className="font-extrabold text-amber-800 mb-4 flex items-center gap-2 text-sm">
              <Lightbulb size={16} className="text-amber-500" />
              Travel Tips
            </h3>
            <ul className="space-y-3">
              {plan.generalTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-amber-800">
                  <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-700 flex items-center
                                   justify-center text-[10px] font-extrabold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {plan.packingList?.length > 0 && (
          <div className="bg-teal-50 rounded-2xl border border-teal-100 p-5">
            <h3 className="font-extrabold text-teal-800 mb-4 flex items-center gap-2 text-sm">
              <Package size={16} className="text-teal-500" />
              Packing List
            </h3>
            <ul className="space-y-2">
              {plan.packingList.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-teal-700">
                  <CheckSquare size={14} className="text-teal-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
