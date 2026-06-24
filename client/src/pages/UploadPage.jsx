import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Info, Plane, CheckCircle, FileText, Image, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import DocumentUpload from '../components/Upload/DocumentUpload';

const STEPS = [
  { label: 'Uploading documents…',             icon: '📤' },
  { label: 'Extracting travel information…',   icon: '🔍' },
  { label: 'Identifying flights & hotels…',    icon: '✈️'  },
  { label: 'Generating day-by-day itinerary…', icon: '🗺️'  },
  { label: 'Adding local tips & activities…',  icon: '✨' },
];

const TIPS = [
  { icon: FileText, text: 'Upload complete booking confirmations for best results', color: 'text-sky-500' },
  { icon: Image,    text: 'Clear photos of tickets work — no scan needed',          color: 'text-violet-500' },
  { icon: Plane,    text: 'Multiple documents for one trip? Upload them all at once', color: 'text-emerald-500' },
];

export default function UploadPage() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) { toast.error('Please upload at least one travel document'); return; }
    setLoading(true);
    setStepIndex(0);

    const interval = setInterval(() => {
      setStepIndex(prev => Math.min(prev + 1, STEPS.length - 1));
    }, 5500);

    try {
      const formData = new FormData();
      files.forEach(f => formData.append('documents', f));
      const { data } = await api.post('/itineraries/generate', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Itinerary generated!');
      navigate(`/itinerary/${data.itinerary._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Generation failed. Please try again.');
      setLoading(false);
    } finally {
      clearInterval(interval);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="relative overflow-hidden" style={{
        background: 'linear-gradient(180deg,#0369a1 0%,#0ea5e9 32%,#38bdf8 64%,#bae6fd 88%,#f0f9ff 100%)',
        minHeight: 168,
      }}>
        <div className="sun-anim absolute" style={{
          top: 20, right: '9%', width: 48, height: 48, borderRadius: '50%',
          background: 'radial-gradient(circle,#fef9c3 0%,#fef08a 50%,rgba(254,240,138,0) 100%)',
        }} />
        <div className="cloud-2 absolute pointer-events-none" style={{ top: '10%', opacity: 0.75 }}>
          <div className="cloud-shape" style={{ width: 210, height: 63 }} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-10"
          style={{ background: 'linear-gradient(to top,#f8fafc,transparent)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-10">
          <div className="flex items-center gap-2 mb-2">
            <Plane size={13} style={{ color: 'rgba(255,255,255,0.75)', transform: 'rotate(-45deg)' }} />
            <span className="text-sky-100 text-xs font-semibold">AI Itinerary Generator</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white drop-shadow-sm">
            Generate New Itinerary
          </h1>
          <p className="text-sky-100 mt-1.5 text-sm">Upload your travel documents and get a full day-by-day plan instantly.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">

        {/* Processing overlay */}
        {loading && (
          <div className="rounded-3xl overflow-hidden shadow-2xl mb-6 animate-scale-in">
            <div className="relative text-center py-12 px-8 overflow-hidden"
              style={{ background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0891b2)' }}>
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(circle,white 1px,transparent 1px)', backgroundSize: '20px 20px' }} />

              <div className="relative">
                <div className="relative mx-auto mb-5" style={{ width: 80, height: 80 }}>
                  <div className="w-full h-full rounded-full border-4 border-white/20 border-t-white/80 animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center text-2xl">
                    {STEPS[stepIndex].icon}
                  </div>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-1">{STEPS[stepIndex].label}</h3>
                <p className="text-sky-200 text-sm mb-8">Usually takes 15–30 seconds</p>

                {/* Progress dots */}
                <div className="flex justify-center gap-2">
                  {STEPS.map((_, i) => (
                    <div key={i} className="h-1.5 rounded-full transition-all duration-500"
                      style={{
                        width: i <= stepIndex ? 28 : 8,
                        background: i <= stepIndex ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)',
                      }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white divide-y divide-slate-100">
              {STEPS.map((step, i) => (
                <div key={i} className="flex items-center gap-3.5 px-6 py-3.5">
                  <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                    {i < stepIndex
                      ? <CheckCircle size={18} className="text-emerald-500" />
                      : i === stepIndex
                        ? <div className="w-4 h-4 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
                        : <div className="w-4 h-4 rounded-full border-2 border-slate-200" />
                    }
                  </div>
                  <span className="text-sm">
                    <span className="mr-2">{step.icon}</span>
                    <span className={i <= stepIndex ? 'text-slate-800 font-semibold' : 'text-slate-400'}>
                      {step.label}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && (
          <div className="grid md:grid-cols-5 gap-5">

            {/* Upload form */}
            <div className="md:col-span-3 space-y-4">
              <div className="card">
                <h2 className="font-extrabold text-slate-800 text-lg mb-1">Your Travel Documents</h2>
                <p className="text-sm text-slate-400 mb-5 leading-relaxed">
                  Flight tickets, hotel bookings, rail passes, or any booking confirmations.
                </p>
                <DocumentUpload files={files} onChange={setFiles} />
              </div>

              <button type="button" onClick={handleSubmit} disabled={files.length === 0}
                className="btn-glow w-full py-4 rounded-2xl font-extrabold text-white text-base
                           flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed
                           disabled:shadow-none disabled:transform-none"
                style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)' }}>
                <Sparkles size={20} />
                Generate AI Itinerary
                {files.length > 0 && <ArrowRight size={18} className="ml-1" />}
              </button>
            </div>

            {/* Tips sidebar */}
            <div className="md:col-span-2 space-y-4">
              <div className="card bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
                <div className="flex items-center gap-2 mb-4">
                  <Info size={15} className="text-amber-500 flex-shrink-0" />
                  <h3 className="font-bold text-amber-800 text-sm">Best Results</h3>
                </div>
                <ul className="space-y-4">
                  {TIPS.map(({ icon: Icon, text, color }, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white border border-amber-100 flex items-center
                                      justify-center flex-shrink-0 shadow-sm">
                        <Icon size={14} className={color} />
                      </div>
                      <p className="text-xs text-amber-700 leading-relaxed pt-1">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card border-sky-100 bg-sky-50/50">
                <p className="text-xs font-bold text-sky-700 uppercase tracking-wide mb-3">What happens next</p>
                <ol className="space-y-3">
                  {['AI reads your documents','Extracts flights, hotels & dates','Builds a day-by-day plan','You get a shareable link'].map((s, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs text-sky-700">
                      <span className="w-5 h-5 rounded-full bg-sky-200 text-sky-700 text-[10px] font-extrabold
                                       flex items-center justify-center flex-shrink-0">{i+1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
