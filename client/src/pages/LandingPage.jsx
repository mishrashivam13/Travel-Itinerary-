import { Link } from 'react-router-dom';
import {
  Plane, Train, ArrowRight, Sparkles, Share2,
  Upload, FileText, Zap, Globe, MapPin, Clock, Star,
  CheckCircle, ChevronRight,
} from 'lucide-react';

/* ─── Image URLs ─────────────────────────────────────────────────────── */
const IMG = {
  hero:  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2070&q=85',
  train: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2070&q=85',
  cta:   'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2070&q=85',
};

/* ── Floating mockup card ── */
const HeroMockup = () => (
  <div className="animate-float w-full max-w-sm mx-auto">
    <div className="rounded-3xl overflow-hidden shadow-2xl"
      style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(16px)' }}>
      <div style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)', padding: '20px 20px 16px' }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
            <Plane size={13} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
          </div>
          <span className="text-sky-100 text-xs font-bold uppercase tracking-wider">AI Generated</span>
        </div>
        <h4 className="text-white text-lg font-extrabold leading-tight">Goa Beach Getaway</h4>
        <p className="text-sky-200 text-xs mt-1">Jaipur → Goa · 3 Days · IndiGo 6E 5217</p>
        <div className="flex gap-3 mt-3">
          {[{l:'3',s:'Days'},{l:'12',s:'Activities'},{l:'4',s:'Restaurants'}].map(b => (
            <div key={b.s} className="bg-white/15 rounded-xl px-3 py-1.5 text-center">
              <p className="text-white font-extrabold text-sm">{b.l}</p>
              <p className="text-sky-200 text-[10px]">{b.s}</p>
            </div>
          ))}
        </div>
      </div>
      {[
        { day:1, title:'Arrival & Baga Beach',   theme:'Flight · Check-in · Sunset', c:'#0369a1' },
        { day:2, title:'Old Goa & Spice Farm',   theme:'Heritage · Lunch · Markets', c:'#0891b2' },
        { day:3, title:'Anjuna & Departure',     theme:'Beach · Shopping · Flight',  c:'#0d9488' },
      ].map(d => (
        <div key={d.day} className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-extrabold flex-shrink-0"
            style={{ background: d.c }}>
            {d.day}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-slate-800 text-sm font-semibold truncate">{d.title}</p>
            <p className="text-slate-400 text-xs mt-0.5 truncate">{d.theme}</p>
          </div>
          <ChevronRight size={14} className="text-slate-300 flex-shrink-0" />
        </div>
      ))}
      <div className="px-4 py-3 bg-amber-50 flex items-center gap-2">
        <Sparkles size={12} className="text-amber-500" />
        <span className="text-amber-700 text-xs font-medium">Powered by Groq AI · llama-3.3-70b</span>
      </div>
    </div>
  </div>
);

/* ── Steps ── */
const STEPS = [
  {
    icon: Upload, step: '01', color: 'from-sky-400 to-blue-600',
    title: 'Upload Your Documents',
    desc: 'Drop your flight tickets, hotel confirmations, or rail passes — PDF or photo, any format.',
  },
  {
    icon: Sparkles, step: '02', color: 'from-violet-400 to-purple-600',
    title: 'AI Reads Everything',
    desc: 'Groq AI (LLaMA 70B) extracts every booking detail and builds a realistic day-by-day schedule.',
  },
  {
    icon: Share2, step: '03', color: 'from-emerald-400 to-teal-500',
    title: 'Share Instantly',
    desc: 'One public link — your travel group sees the full plan with zero account required.',
  },
];

/* ══════════════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">

      {/* ════════════ HERO — PLANE WINDOW ════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* Real photo */}
        <img src={IMG.hero} alt="Aerial view from a plane over clouds"
          className="absolute inset-0 w-full h-full object-cover" />

        {/* Layered overlay: deep blue tint + bottom fade */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg,rgba(2,32,58,0.88) 0%,rgba(3,105,161,0.72) 50%,rgba(0,60,100,0.55) 100%)',
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-48" style={{
          background: 'linear-gradient(to top,rgba(248,250,252,0.98),transparent)',
        }} />

        {/* ── Content ── */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25
                              rounded-full px-4 py-1.5 text-xs text-white font-bold mb-7 shadow-sm animate-fade-in">
                <Sparkles size={11} className="text-amber-400" />
                Powered by Groq AI · LLaMA 3.3 70B
              </div>

              <h1 className="text-5xl sm:text-6xl font-black leading-[1.06] text-white mb-6 animate-slide-up"
                style={{ animationDelay: '0.06s', textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
                Your Bookings.
                <br />
                <span style={{
                  background: 'linear-gradient(90deg,#7dd3fc,#38bdf8,#67e8f9)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  Your Perfect Trip.
                </span>
              </h1>

              <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg animate-slide-up"
                style={{ animationDelay: '0.14s' }}>
                Upload flight tickets, hotel confirmations, or rail passes —
                TripAI reads every document and generates a detailed,
                shareable day-by-day itinerary in seconds.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10 animate-slide-up"
                style={{ animationDelay: '0.22s' }}>
                <Link to="/register"
                  className="inline-flex items-center justify-center gap-2 text-white font-extrabold
                             px-7 py-4 rounded-2xl text-base transition-all active:scale-95"
                  style={{ background: 'linear-gradient(135deg,#0891b2,#0d9488)',
                           boxShadow: '0 8px 32px rgba(8,145,178,0.5)' }}>
                  Start Free — No Card <ArrowRight size={17} />
                </Link>
                <Link to="/login"
                  className="inline-flex items-center justify-center gap-2 font-bold px-7 py-4
                             rounded-2xl text-base bg-white/15 backdrop-blur-md border border-white/30
                             text-white hover:bg-white/25 transition-all">
                  Sign In
                </Link>
              </div>

              <div className="flex flex-wrap gap-5 animate-fade-in" style={{ animationDelay: '0.35s' }}>
                {[
                  { icon: CheckCircle, text: 'PDF & image upload' },
                  { icon: CheckCircle, text: 'Under 30 seconds' },
                  { icon: CheckCircle, text: 'Shareable link' },
                ].map(b => {
                  const Icon = b.icon;
                  return (
                    <span key={b.text} className="flex items-center gap-1.5 text-sm text-white/80">
                      <Icon size={14} className="text-emerald-400" />
                      {b.text}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Right — mockup */}
            <div className="hidden lg:block animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>


      {/* ════════════ HOW IT WORKS ════════════════════════════════════ */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-600 mb-3">How it works</p>
            <h2 className="text-4xl font-black text-slate-800 mb-4">Three steps. One great trip.</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
              From scattered booking emails to a beautiful, shareable travel plan — in under a minute.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.title}
                  className="group relative bg-slate-50 hover:bg-white rounded-3xl p-8 border border-slate-100
                             hover:border-sky-100 hover:shadow-xl transition-all duration-300">
                  {idx < STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-12 -right-3 z-10">
                      <ChevronRight size={20} className="text-slate-300" />
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center
                                    justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <span className="text-5xl font-black text-slate-100 leading-none">{s.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ════════════ SCENIC TRAIN / LANDSCAPE SECTION ═══════════════ */}
      <section className="relative overflow-hidden" style={{ minHeight: 560 }}>

        {/* Real scenic photo */}
        <img src={IMG.train} alt="Scenic train journey through mountains"
          className="absolute inset-0 w-full h-full object-cover" />

        {/* Dark overlay */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg,rgba(1,30,55,0.82) 0%,rgba(3,80,130,0.65) 60%,rgba(0,50,80,0.55) 100%)',
        }} />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25
                          rounded-full px-4 py-1.5 text-xs text-white font-bold mb-6 shadow-sm">
            <Train size={13} className="text-emerald-400" />
            Works with any travel document
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-5 max-w-2xl"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
            Upload Once.
            <br />
            <span style={{
              background: 'linear-gradient(90deg,#7dd3fc,#67e8f9,#a7f3d0)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Explore Everything.
            </span>
          </h2>
          <p className="text-white/75 text-lg max-w-lg leading-relaxed mb-10">
            TripAI fills the gaps between your bookings — curated restaurants, local
            sightseeing, packing tips tailored to every destination.
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl">
            {[
              { icon: Plane,    label: 'Flight e-tickets',    color: 'text-sky-400'     },
              { icon: Globe,    label: 'Hotel bookings',       color: 'text-purple-400'  },
              { icon: Train,    label: 'Rail passes',          color: 'text-emerald-400' },
              { icon: FileText, label: 'Tour confirmations',   color: 'text-amber-400'   },
              { icon: Zap,      label: 'Car hire & transfers', color: 'text-rose-400'    },
            ].map(d => {
              const Icon = d.icon;
              return (
                <div key={d.label}
                  className="flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20
                             rounded-full px-4 py-2 text-sm text-white font-semibold">
                  <Icon size={14} className={d.color} />
                  {d.label}
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ════════════ WHAT YOU GET ══════════════════════════════════ */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* Mock detail */}
            <div className="animate-float order-2 md:order-1">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
                <div style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)', padding: '22px' }}>
                  <p className="text-sky-200 text-[10px] font-bold uppercase tracking-widest mb-1">Day 1 · May 25, 2024</p>
                  <h4 className="text-white text-lg font-bold">Arrival & Baga Beach</h4>
                  <p className="text-sky-100 text-xs mt-0.5 flex items-center gap-1">
                    <MapPin size={10} /> Goa, India · Arrival & Explore
                  </p>
                </div>
                {[
                  { time:'09:40', type:'transport',   title:'IndiGo 6E 5217 — Jaipur → Goa',  tip:'Arrive Terminal 1, Dabolim Airport' },
                  { time:'13:00', type:'hotel',       title:'Check-in · Taj Fort Aguada',      tip:'Ask for a sea-facing room' },
                  { time:'15:30', type:'sightseeing', title:'Baga Beach & Water Sports',       tip:'Pre-book parasailing online' },
                  { time:'19:30', type:'meal',        title:'Dinner at Britto\'s Beachfront',  tip:'Book a table by 7 PM on weekends' },
                ].map((a, i) => {
                  const colors = { transport:'bg-blue-50 text-blue-600', hotel:'bg-purple-50 text-purple-600',
                                   sightseeing:'bg-pink-50 text-pink-600', meal:'bg-emerald-50 text-emerald-600' };
                  return (
                    <div key={i} className="flex items-start gap-3 px-4 py-3.5 border-b border-slate-50 last:border-0 bg-white">
                      <div className="text-right flex-shrink-0 w-10 pt-0.5">
                        <span className="text-[10px] font-bold text-slate-400">{a.time}</span>
                      </div>
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${colors[a.type]}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-current" />
                      </div>
                      <div>
                        <p className="text-slate-800 text-sm font-semibold">{a.title}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{a.tip}</p>
                      </div>
                    </div>
                  );
                })}
                <div className="px-4 py-2.5 bg-slate-50 flex items-center gap-1.5">
                  <Sparkles size={11} className="text-amber-400" />
                  <span className="text-slate-400 text-xs">4 more days in your plan</span>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div className="order-1 md:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-600 mb-3">What you get</p>
              <h2 className="text-4xl font-black text-slate-800 mb-4 leading-tight">
                A complete plan,<br />not just a list
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">
                TripAI adds curated activities, restaurant picks, local tips, and a packing
                list tailored to your exact destinations and travel dates.
              </p>
              <ul className="space-y-3.5 mb-9">
                {[
                  'Day-by-day timeline with exact times',
                  'Flights & hotel check-ins anchored to your bookings',
                  'Activity & restaurant recommendations',
                  'Destination-specific travel tips',
                  'Personalised packing list',
                  'One shareable link for your whole group',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-700 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 border-2 border-emerald-200
                                    flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={12} className="text-emerald-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-extrabold
                           text-white text-base transition-all active:scale-95"
                style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)',
                         boxShadow: '0 8px 28px rgba(3,105,161,0.4)' }}>
                Create My Itinerary <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════ STATS ══════════════════════════════════════════ */}
      <section className="py-20 px-6 border-y border-slate-100 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { v: '< 30s',     l: 'Generation time',  sub: 'From upload to full plan' },
              { v: 'PDF + JPG', l: 'Accepted formats',  sub: 'PNG, WebP also supported' },
              { v: '100% Free', l: 'No subscription',   sub: 'No credit card required'  },
            ].map(s => (
              <div key={s.l}>
                <p className="text-3xl sm:text-4xl font-black gradient-text mb-1">{s.v}</p>
                <p className="font-bold text-slate-800 text-sm">{s.l}</p>
                <p className="text-slate-400 text-xs mt-0.5 hidden sm:block">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════ CTA — BEACH PHOTO ═════════════════════════════ */}
      <section className="relative overflow-hidden py-28 px-6">

        {/* Real beach/destination photo */}
        <img src={IMG.cta} alt="Beautiful beach destination"
          className="absolute inset-0 w-full h-full object-cover" />

        {/* Deep overlay */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg,rgba(2,30,55,0.90) 0%,rgba(3,80,120,0.80) 100%)',
        }} />

        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle,white 1px,transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)' }}>
            <Plane size={28} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
            Ready for your next adventure?
          </h2>
          <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-lg mx-auto">
            Upload your bookings and get a beautiful, shareable itinerary in seconds — completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register"
              className="inline-flex items-center justify-center gap-2 bg-white text-sky-700
                         font-extrabold px-8 py-4 rounded-2xl text-base hover:bg-sky-50 transition-all shadow-xl">
              <Sparkles size={17} className="text-sky-500" />
              Get Started Free
            </Link>
            <Link to="/login"
              className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm
                         border-2 border-white/25 text-white font-extrabold px-8 py-4 rounded-2xl text-base
                         hover:bg-white/25 transition-all">
              Already have an account <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-500 text-xs py-10 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#0369a1,#0d9488)' }}>
            <Plane size={12} style={{ color: 'white', transform: 'rotate(-45deg)' }} />
          </div>
          <span className="font-bold text-white text-sm">TripAI</span>
        </div>
        <p className="text-slate-600">AI-powered travel itinerary generator · Groq LLaMA 3.3 · Built with MERN</p>
        <p className="text-slate-700 text-[10px] mt-1">Photos by Unsplash</p>
      </footer>
    </div>
  );
}
