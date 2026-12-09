import BooksCatalogSection from '../components/BooksCatalogSection';
import ClosingSection from '../components/ClosingSection';
import HeroSection from '../components/HeroSection';
import VisionMissionSection from '../components/VisionMissionSection';
import './HomePage.css';

export default function HomePage({
  books,
  openSlots,
  onNavigate,
  onViewSlots,
  onOpenUpload,
  onOpenPoster,
}) {
  return (
    <div className="rn-home-page">
      <HeroSection
        books={books}
        onNavigateVolumes={() => onNavigate('volumes')}
        onOpenUpload={() => onOpenUpload()}
        onOpenPoster={onOpenPoster}
      />

      <VisionMissionSection onNavigateAbout={() => onNavigate('about')} />

      <BooksCatalogSection
        books={books}
        previewLimit={4}
        onViewSlots={onViewSlots}
        onUploadForBook={(bookId) => onOpenUpload(bookId)}
        onViewAllVolumes={() => onNavigate('volumes')}
        onNavigateGuidelines={() => onNavigate('guidelines')}
      />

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
