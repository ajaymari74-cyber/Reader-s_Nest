import { Download, Upload, X } from 'lucide-react';
import Modal from './ui/Modal';
import './PosterLightboxModal.css';

export default function PosterLightboxModal({ isOpen, onClose, onOpenUpload }) {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      labelledBy="poster-title"
      panelClassName="max-w-3xl"
    >
      <header className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-ink-950 px-5 py-4 text-white sm:px-7">
        <div className="min-w-0">
          <span className="text-[9px] font-bold tracking-[0.16em] text-brass-300 uppercase">
            Call for book chapters
          </span>
          <h2
            id="poster-title"
            className="mt-1 font-serif text-lg leading-tight font-semibold text-paper sm:text-xl"
          >
            Official 2026–27 brochure
          </h2>
          <p className="mt-0.5 text-[10.5px] text-sand-400">
            Readers Nest Publication · Independent academic press
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close brochure"
          className="btn-icon-dark"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="custom-scrollbar flex-1 overflow-y-auto bg-[#070d1a] p-4 text-center sm:p-6">
        <img
          src="/Sample_adverteshmentBanner.jpeg"
          alt="Readers Nest Publication official call for book chapters brochure with submission guidelines and fee details"
          width="850"
          height="1280"
          className="mx-auto max-h-[66dvh] w-auto rounded-xl border border-white/10 shadow-2xl"
        />
      </div>

      <footer className="flex shrink-0 flex-col gap-2.5 border-t border-white/10 bg-ink-950 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <a
          href="/Sample_adverteshmentBanner.jpeg"
          download="Readers_Nest_Call_For_Chapters.jpeg"
          className="btn btn-outline-light h-10 w-full text-[12px] sm:w-auto"
        >
          <Download className="h-4 w-4 text-brass-300" aria-hidden="true" />
          Download brochure
        </a>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenUpload();
          }}
          className="btn btn-accent h-10 w-full text-[12px] sm:w-auto"
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          Submit chapter now
        </button>
      </footer>
    </Modal>
  );
}
