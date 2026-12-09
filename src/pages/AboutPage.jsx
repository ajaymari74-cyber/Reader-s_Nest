import { ChevronRight } from 'lucide-react';
import AboutSection from '../components/AboutSection';
import ClosingSection from '../components/ClosingSection';
import './AboutPage.css';

export default function AboutPage({
  books,
  openSlots,
  onNavigate,
  onOpenUpload,
  onOpenPoster,
}) {
  return (
    <div className="rn-about-page">
      <div className="page-header-banner">
        <div className="shell">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12px] font-medium text-sand-300"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-sand-400" aria-hidden="true" />
            <span className="text-brass-300">About &amp; Editorial Desk</span>
          </nav>

          <div className="mt-4 max-w-2xl">
            <h1 className="display-lg text-white">
              About Readers Nest Publication
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-sand-200">
              Our publishing philosophy, vision, mission, and direct contact
              channels for faculty, research scholars, and academic institutions.
            </p>
          </div>
        </div>
      </div>

      <AboutSection volumeCount={books.length} openSlots={openSlots} />

      <ClosingSection
        onOpenUpload={() => onOpenUpload()}
        onOpenPoster={onOpenPoster}
        onNavigateVolumes={() => onNavigate('volumes')}
        volumeCount={books.length}
        slotCount={openSlots}
      />
    </div>
  );
}
