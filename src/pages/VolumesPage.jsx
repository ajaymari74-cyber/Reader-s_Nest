import { BookOpen, ChevronRight, Layers } from 'lucide-react';
import BooksCatalogSection from '../components/BooksCatalogSection';
import './VolumesPage.css';

export default function VolumesPage({
  books,
  openSlots,
  searchQuery,
  onSearchChange,
  onNavigate,
  onViewSlots,
  onOpenUpload,
}) {
  return (
    <div className="rn-volumes-page">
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
            <span className="text-brass-300">Open Volumes</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="display-lg text-white">
                Call for Book Chapters — 2026–27 Catalog
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-sand-200">
                Explore all {books.length} upcoming ISBN-registered edited
                volumes across Humanities, Science, Technology, and Management.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <span className="rn-volumes-banner-meta">
                <BookOpen className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
                {books.length} Edited Volumes
              </span>
              <span className="rn-volumes-banner-meta">
                <Layers className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                {openSlots} Slots Open
              </span>
            </div>
          </div>
        </div>
      </div>

      <BooksCatalogSection
        books={books}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onViewSlots={onViewSlots}
        onUploadForBook={(bookId) => onOpenUpload(bookId)}
        onNavigateGuidelines={() => onNavigate('guidelines')}
      />
    </div>
  );
}
