import { X, Copy, Check, Share2, Globe, Lock } from 'lucide-react';
import { useState } from 'react';

export default function ShareModal({ isOpen, onClose, isShared, shareToken, onToggle, loading }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = shareToken ? `${window.location.origin}/share/${shareToken}` : null;

  const copyLink = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md animate-scale-in overflow-hidden border border-slate-100">
        {/* Top bar */}
        <div className="h-1" style={{ background: 'linear-gradient(90deg,#0369a1,#0891b2,#0d9488)' }} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
                style={{ background: 'linear-gradient(135deg,#0369a1,#0891b2)' }}>
                <Share2 size={16} className="text-white" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-800 text-base">Share Itinerary</h2>
                <p className="text-slate-400 text-[11px]">Control who can view this plan</p>
              </div>
            </div>
            <button onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
              <X size={18} />
            </button>
          </div>

          {/* Status card */}
          <div className={`flex items-center gap-3 p-4 rounded-2xl mb-5 border transition-all ${
            isShared ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              isShared ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-500'
            }`}>
              {isShared ? <Globe size={18} /> : <Lock size={18} />}
            </div>
            <div>
              <p className={`font-extrabold text-sm ${isShared ? 'text-emerald-800' : 'text-slate-700'}`}>
                {isShared ? 'Publicly shared' : 'Private'}
              </p>
              <p className={`text-xs mt-0.5 ${isShared ? 'text-emerald-600' : 'text-slate-400'}`}>
                {isShared ? 'Anyone with the link can view this itinerary' : 'Only you can see this itinerary'}
              </p>
            </div>
          </div>

          {/* Link section */}
          {isShared && shareUrl && (
            <div className="mb-5">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Share link</p>
              <div className="flex gap-2">
                <input readOnly value={shareUrl}
                  className="input text-xs py-2.5 bg-slate-50 text-slate-600 font-mono flex-1 min-w-0" />
                <button onClick={copyLink}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-sm flex-shrink-0 transition-all ${
                    copied
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'text-white shadow-md hover:shadow-lg'
                  }`}
                  style={!copied ? { background: 'linear-gradient(135deg,#0369a1,#0891b2)' } : {}}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          )}

          {/* Toggle button */}
          <button onClick={onToggle} disabled={loading}
            className={`w-full py-3 rounded-2xl font-extrabold text-sm transition-all disabled:opacity-50 ${
              isShared
                ? 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-100'
                : 'text-white shadow-md hover:shadow-lg'
            }`}
            style={!isShared ? { background: 'linear-gradient(135deg,#0369a1,#0891b2)' } : {}}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Updating…
              </span>
            ) : isShared ? 'Disable Sharing' : 'Enable Sharing & Get Link'}
          </button>
        </div>
      </div>
    </div>
  );
}
