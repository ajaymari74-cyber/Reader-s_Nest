import { useEffect, useState } from 'react';
import BookSlotsModal from './components/BookSlotsModal';
import ChapterUploadModal from './components/ChapterUploadModal';
import DemoAdminModal from './components/DemoAdminModal';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PosterLightboxModal from './components/PosterLightboxModal';
import { INITIAL_BOOKS, INITIAL_SUBMISSIONS } from './data/booksData';
import AboutPage from './pages/AboutPage';
import GuidelinesPage from './pages/GuidelinesPage';
import HomePage from './pages/HomePage';
import VolumesPage from './pages/VolumesPage';

const HASH_TO_PAGE = {
  '': 'home',
  '#/': 'home',
  '#home': 'home',
  '#/volumes': 'volumes',
  '#catalog': 'volumes',
  '#/guidelines': 'guidelines',
  '#guidelines': 'guidelines',
  '#/about': 'about',
  '#about': 'about',
};

const PAGE_TO_HASH = {
  home: '#/',
  volumes: '#/volumes',
  guidelines: '#/guidelines',
  about: '#/about',
};

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  return HASH_TO_PAGE[window.location.hash] || 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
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

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = HASH_TO_PAGE[window.location.hash];
      if (nextPage) {
        setActivePage(nextPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page) => {
    const targetHash = PAGE_TO_HASH[page] || '#/';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pendingCount = submissions.filter(
    (item) => item.status === 'Pending Review'
  ).length;

  const openSlots = books.reduce(
    (sum, book) =>
      sum + book.slots.filter((slot) => slot.status === 'Available').length,
    0
  );

  const handleOpenUpload = (bookId = null, slotNumber = null) => {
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

    setSubmissions((previous) => [newSubmission, ...previous]);
    return newSubmission;
  };

  const handleApproveSubmission = (submissionId) => {
    const target = submissions.find((submission) => submission.id === submissionId);
    if (!target) return;

    setSubmissions((previous) =>
      previous.map((submission) =>
        submission.id === submissionId
          ? { ...submission, status: 'Approved' }
          : submission
      )
    );

    setBooks((previousBooks) =>
      previousBooks.map((book) => {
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
    setSubmissions((previous) =>
      previous.map((submission) =>
        submission.id === submissionId
          ? { ...submission, status: 'Rejected' }
          : submission
      )
    );
  };

  const activeBookForSlots = selectedBookForSlots
    ? books.find((book) => book.id === selectedBookForSlots.id) ||
      selectedBookForSlots
    : null;

  return (
    <div className="min-h-screen bg-canvas text-ink-900">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
      >
        Skip to content
      </a>

      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        pendingCount={pendingCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenUpload={() => handleOpenUpload()}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main id="main-content">
        {activePage === 'home' && (
          <HomePage
            books={books}
            openSlots={openSlots}
            onNavigate={handleNavigate}
            onViewSlots={(book) => setSelectedBookForSlots(book)}
            onOpenUpload={handleOpenUpload}
            onOpenPoster={() => setIsPosterOpen(true)}
          />
        )}

        {activePage === 'volumes' && (
          <VolumesPage
            books={books}
            openSlots={openSlots}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onNavigate={handleNavigate}
            onViewSlots={(book) => setSelectedBookForSlots(book)}
            onOpenUpload={handleOpenUpload}
          />
        )}

        {activePage === 'guidelines' && (
          <GuidelinesPage
            onNavigate={handleNavigate}
            onOpenUpload={handleOpenUpload}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            books={books}
            openSlots={openSlots}
            onNavigate={handleNavigate}
            onOpenUpload={handleOpenUpload}
            onOpenPoster={() => setIsPosterOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenUpload={() => handleOpenUpload()}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenPoster={() => setIsPosterOpen(true)}
      />

      <BookSlotsModal
        book={activeBookForSlots}
        onClose={() => setSelectedBookForSlots(null)}
        closeOnEscape={!uploadModalConfig.isOpen}
        onClaimSlot={(bookId, slotNumber) =>
          handleOpenUpload(bookId, slotNumber)
        }
        onUploadChapter={(bookId) => handleOpenUpload(bookId)}
      />

      {uploadModalConfig.isOpen && (
        <ChapterUploadModal
          key={`${uploadModalConfig.bookId || 'default'}-${
            uploadModalConfig.slotNumber || 'auto'
          }`}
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
          onOpenAdminPreview={() => {
            setSelectedBookForSlots(null);
            setIsAdminOpen(true);
          }}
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
