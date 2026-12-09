import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import AuthorGuidelinesSection from './components/AuthorGuidelinesSection';
import BookSlotsModal from './components/BookSlotsModal';
import BooksCatalogSection from './components/BooksCatalogSection';
import ChapterUploadModal from './components/ChapterUploadModal';
import DemoAdminModal from './components/DemoAdminModal';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import PosterLightboxModal from './components/PosterLightboxModal';
import { INITIAL_BOOKS, INITIAL_SUBMISSIONS } from './data/booksData';

export default function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedBookForSlots, setSelectedBookForSlots] = useState(null);
  const [uploadModalConfig, setUploadModalConfig] = useState({
    isOpen: false,
    bookId: null,
    slotNumber: null,
  });
  const [isPosterOpen, setIsPosterOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const pendingCount = submissions.filter(
    (item) => item.status === 'Pending Review'
  ).length;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (isPosterOpen) setIsPosterOpen(false);
      else if (uploadModalConfig.isOpen)
        setUploadModalConfig({ isOpen: false, bookId: null, slotNumber: null });
      else if (selectedBookForSlots) setSelectedBookForSlots(null);
      else if (isAdminOpen) setIsAdminOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isPosterOpen,
    uploadModalConfig.isOpen,
    selectedBookForSlots,
    isAdminOpen,
  ]);

  const handleOpenUpload = (bookId = null, slotNumber = null) => {
    setSelectedBookForSlots(null);
    setUploadModalConfig({
      isOpen: true,
      bookId,
      slotNumber,
    });
  };

  const handleSubmitChapter = (formPayload) => {
    const nextNumber = 104 + submissions.length - INITIAL_SUBMISSIONS.length;
    const newSubmission = {
      id: `RNP-2026-${nextNumber}`,
      ...formPayload,
      submittedAt: 'Just now',
      status: 'Pending Review',
    };

    setSubmissions((prev) => [newSubmission, ...prev]);
    return newSubmission;
  };

  const handleApproveSubmission = (submissionId) => {
    const target = submissions.find((s) => s.id === submissionId);
    if (!target) return;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId ? { ...s, status: 'Approved' } : s
      )
    );

    setBooks((prevBooks) =>
      prevBooks.map((book) => {
        if (book.id !== target.bookId) return book;
        return {
          ...book,
          slots: book.slots.map((slot) => {
            if (slot.slotNumber !== target.slotNumber) return slot;
            return {
              ...slot,
              status: 'Booked',
              authorName: target.authorName,
              designation: 'Approved Contributor',
              institution: target.designationCollege,
              chapterTitle: target.chapterTitle,
            };
          }),
        };
      })
    );
  };

  const handleRejectSubmission = (submissionId) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId ? { ...s, status: 'Rejected' } : s
      )
    );
  };

  const activeBookForSlots = selectedBookForSlots
    ? books.find((b) => b.id === selectedBookForSlots.id) || selectedBookForSlots
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Navbar
        pendingCount={pendingCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenUpload={() => handleOpenUpload()}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main>
        <HeroSection
          totalBooks={books.length}
          onOpenUpload={() => handleOpenUpload()}
          onOpenPoster={() => setIsPosterOpen(true)}
        />

        <BooksCatalogSection
          books={books}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onViewSlots={(book) => setSelectedBookForSlots(book)}
          onUploadForBook={(bookId) => handleOpenUpload(bookId)}
        />

        <AuthorGuidelinesSection onOpenUpload={() => handleOpenUpload()} />

        <AboutSection />
      </main>

      <Footer
        onOpenUpload={() => handleOpenUpload()}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Modals */}
      <BookSlotsModal
        book={activeBookForSlots}
        onClose={() => setSelectedBookForSlots(null)}
        onClaimSlot={(bookId, slotNumber) =>
          handleOpenUpload(bookId, slotNumber)
        }
        onUploadChapter={(bookId) => handleOpenUpload(bookId)}
      />

      {uploadModalConfig.isOpen && (
        <ChapterUploadModal
          key={`${uploadModalConfig.bookId || 'default'}-${uploadModalConfig.slotNumber || 'auto'}`}
          books={books}
          initialBookId={uploadModalConfig.bookId}
          initialSlotNumber={uploadModalConfig.slotNumber}
          onClose={() =>
            setUploadModalConfig({
              isOpen: false,
              bookId: null,
              slotNumber: null,
            })
          }
          onSubmitChapter={handleSubmitChapter}
          onOpenAdminPreview={() => setIsAdminOpen(true)}
        />
      )}

      <DemoAdminModal
        isOpen={isAdminOpen}
        submissions={submissions}
        onClose={() => setIsAdminOpen(false)}
        onApprove={handleApproveSubmission}
        onReject={handleRejectSubmission}
      />

      <PosterLightboxModal
        isOpen={isPosterOpen}
        onClose={() => setIsPosterOpen(false)}
        onOpenUpload={() => handleOpenUpload()}
      />
    </div>
  );
}
