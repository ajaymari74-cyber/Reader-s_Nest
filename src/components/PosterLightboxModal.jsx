import { Download, Upload, X } from 'lucide-react';

export default function PosterLightboxModal({
  isOpen,
  onClose,
  onOpenUpload,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5 text-white">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
              Call for Book Chapters
            </span>
            <h3 className="font-serif text-base font-bold sm:text-lg">
              Readers Nest Publication — Official Brochure
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close poster lightbox"
            className="rounded-lg bg-white/10 p-2 text-slate-300 hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto bg-slate-950 p-4 text-center">
          <img
            src="/Sample_adverteshmentBanner.jpeg"
            alt="Readers Nest Publication Full Call for Book Chapters Poster"
            className="mx-auto max-h-[72vh] w-auto rounded-lg border border-slate-700 shadow-xl"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900 px-5 py-3.5">
          <a
            href="/Sample_adverteshmentBanner.jpeg"
            download="Readers_Nest_Call_For_Chapters.jpeg"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
          >
            <Download className="h-4 w-4 text-amber-400" />
            Download Brochure
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenUpload();
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
          >
            <Upload className="h-4 w-4" />
            Submit Chapter Now
          </button>
        </div>
      </div>
    </div>
  );
}
