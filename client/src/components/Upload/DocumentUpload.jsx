import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Image, X, AlertCircle, CheckCircle } from 'lucide-react';

const MAX_FILES = 5;
const MAX_SIZE_MB = 10;

const FilePreview = ({ file, onRemove }) => {
  const isImage = file.type.startsWith('image/');
  const sizeMB = (file.size / (1024 * 1024)).toFixed(2);

  return (
    <div className="group flex items-center gap-3 p-3.5 bg-white rounded-2xl border border-slate-100
                    hover:border-sky-100 hover:shadow-sm transition-all animate-scale-in">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        isImage ? 'bg-sky-50 border border-sky-100' : 'bg-red-50 border border-red-100'
      }`}>
        {isImage
          ? <Image size={18} className="text-sky-500" />
          : <FileText size={18} className="text-red-500" />
        }
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-700 truncate">{file.name}</p>
        <p className="text-xs text-slate-400 mt-0.5">
          {isImage ? 'Image' : 'PDF'} · {sizeMB} MB
        </p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <CheckCircle size={14} className="text-emerald-400" />
        <button
          onClick={() => onRemove(file)}
          className="p-1.5 rounded-lg text-slate-300 hover:text-red-400 hover:bg-red-50
                     transition-all opacity-0 group-hover:opacity-100"
          type="button"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default function DocumentUpload({ files, onChange }) {
  const [error, setError] = useState('');

  const onDrop = useCallback((accepted, rejected) => {
    setError('');
    if (rejected.length > 0) {
      const reasons = rejected[0].errors.map(e => e.message).join(', ');
      setError(reasons);
      return;
    }
    const combined = [...files, ...accepted];
    if (combined.length > MAX_FILES) {
      setError(`Maximum ${MAX_FILES} files allowed`);
      return;
    }
    onChange(combined);
  }, [files, onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    maxSize: MAX_SIZE_MB * 1024 * 1024,
    maxFiles: MAX_FILES,
  });

  const removeFile = (fileToRemove) => {
    onChange(files.filter(f => f !== fileToRemove));
    setError('');
  };

  return (
    <div className="space-y-4">
      <div {...getRootProps()}
        className={`relative rounded-3xl border-2 border-dashed p-10 text-center cursor-pointer
                    transition-all duration-200 overflow-hidden ${
          isDragActive
            ? 'border-sky-400 bg-sky-50/70'
            : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50/50'
        }`}>
        <input {...getInputProps()} />

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle,#0369a1 1px,transparent 1px)', backgroundSize: '20px 20px' }} />

        <div className="relative flex flex-col items-center gap-4">
          <div className={`w-18 h-18 rounded-3xl flex items-center justify-center transition-all duration-200 ${
            isDragActive
              ? 'bg-sky-100 border-2 border-sky-200 scale-110'
              : 'bg-slate-100 border-2 border-slate-200'
          }`} style={{ width: 72, height: 72 }}>
            <Upload size={30} className={isDragActive ? 'text-sky-500' : 'text-slate-400'} />
          </div>

          <div>
            <p className="font-extrabold text-slate-700 text-base">
              {isDragActive ? 'Drop your documents here' : 'Drag & drop travel documents'}
            </p>
            <p className="text-sm text-slate-400 mt-1">
              or{' '}
              <span className="text-sky-600 font-bold hover:text-sky-700 transition-colors">
                browse files
              </span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {[
              { fmt: 'PDF', color: 'bg-red-50 text-red-500 border-red-100' },
              { fmt: 'JPEG', color: 'bg-sky-50 text-sky-500 border-sky-100' },
              { fmt: 'PNG', color: 'bg-emerald-50 text-emerald-500 border-emerald-100' },
              { fmt: 'WebP', color: 'bg-violet-50 text-violet-500 border-violet-100' },
            ].map(({ fmt, color }) => (
              <span key={fmt} className={`badge border text-[11px] font-bold ${color}`}>{fmt}</span>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            Up to {MAX_FILES} files · Max {MAX_SIZE_MB} MB each
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2.5 p-4 bg-red-50 border border-red-100 rounded-2xl text-sm text-red-600">
          <AlertCircle size={16} className="flex-shrink-0" />
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-700">
              {files.length} file{files.length > 1 ? 's' : ''} ready
            </p>
            <button
              type="button"
              onClick={() => { onChange([]); setError(''); }}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors font-medium">
              Clear all
            </button>
          </div>
          {files.map((file, idx) => (
            <FilePreview key={`${file.name}-${idx}`} file={file} onRemove={removeFile} />
          ))}
        </div>
      )}
    </div>
  );
}
