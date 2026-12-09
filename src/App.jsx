import { useEffect, useState } from 'react';
import BookSlotsModal from './components/BookSlotsModal';
import ChapterUploadModal from './components/ChapterUploadModal';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PosterLightboxModal from './components/PosterLightboxModal';
import { INITIAL_BOOKS, INITIAL_SUBMISSIONS } from './data/booksData';
import AboutPage from './pages/AboutPage';
import GuidelinesPage from './pages/GuidelinesPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import OwnerLoginPage from './pages/OwnerLoginPage';
import VolumesPage from './pages/VolumesPage';
import WriterLoginPage from './pages/WriterLoginPage';
import WriterTrackingPage from './pages/WriterTrackingPage';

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
  '#/login': 'login',
  '#/writer-login': 'writer-login',
  '#/owner-login': 'owner-login',
  '#/tracking': 'tracking',
  '#/owner': 'owner',
};

const PAGE_TO_HASH = {
  home: '#/',
  volumes: '#/volumes',
  guidelines: '#/guidelines',
  about: '#/about',
  login: '#/login',
  'writer-login': '#/writer-login',
  'owner-login': '#/owner-login',
  tracking: '#/tracking',
  owner: '#/owner',
};

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  return HASH_TO_PAGE[window.location.hash] || 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [loginRole, setLoginRole] = useState('writer');
  const [currentUser, setCurrentUser] = useState(null);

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

  const handleOpenLogin = (role = 'writer') => {
    setLoginRole(role);
    handleNavigate(role === 'owner' ? 'owner-login' : 'writer-login');
  };

  const handleLoginSuccess = (account) => {
    setCurrentUser(account);
    if (account.role === 'owner') {
      handleNavigate('owner');
    } else {
      handleNavigate('tracking');
    }
  };

  const handleLogout = () => {
    const prevRole = currentUser?.role;
    setCurrentUser(null);
    if (activePage === 'owner') {
      handleNavigate('owner-login');
    } else if (activePage === 'tracking') {
      handleNavigate('writer-login');
    } else if (prevRole === 'owner') {
      handleNavigate('home');
    }
  };

  const pendingCount = submissions.filter(
    (item) => item.status === 'Pending Review'
  ).length;

  const readyToPayCount = submissions.filter(
    (item) =>
      (item.submittedBy === currentUser?.id || item.submittedBy === 'user1') &&
      item.status === 'Approved' &&
      !item.isPaid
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
      submittedBy: currentUser?.role === 'writer' ? currentUser.id : 'user1',
      ...formPayload,
      submittedAt: 'Just now',
      status: 'Pending Review',
      isPaid: false,
      paymentTxnId: null,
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

  const handleCompletePayment = (submissionId, txnId) => {
    setSubmissions((previous) =>
      previous.map((submission) =>
        submission.id === submissionId
          ? { ...submission, isPaid: true, paymentTxnId: txnId }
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
        currentUser={currentUser}
        onNavigate={handleNavigate}
        onOpenLogin={handleOpenLogin}
        onLogout={handleLogout}
        pendingCount={pendingCount}
        readyToPayCount={readyToPayCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenUpload={() => handleOpenUpload()}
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

        {activePage === 'writer-login' && (
          <WriterLoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'owner-login' && (
          <OwnerLoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'login' && (
          <LoginPage
            key={loginRole}
            initialRole={loginRole}
            onLoginSuccess={handleLoginSuccess}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'tracking' && (
          <WriterTrackingPage
            currentUser={currentUser}
            submissions={submissions}
            onNavigate={handleNavigate}
            onOpenLogin={handleOpenLogin}
            onLogout={handleLogout}
            onOpenUpload={handleOpenUpload}
            onCompletePayment={handleCompletePayment}
          />
        )}

        {activePage === 'owner' && (
          <OwnerDashboardPage
            currentUser={currentUser}
            submissions={submissions}
            onNavigate={handleNavigate}
            onOpenLogin={handleOpenLogin}
            onLogout={handleLogout}
            onApprove={handleApproveSubmission}
            onReject={handleRejectSubmission}
            onCompletePayment={handleCompletePayment}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenUpload={() => handleOpenUpload()}
        onOpenWriterPortal={() =>
          currentUser?.role === 'writer'
            ? handleNavigate('tracking')
            : handleOpenLogin('writer')
        }
        onOpenOwnerPortal={() =>
          currentUser?.role === 'owner'
            ? handleNavigate('owner')
            : handleOpenLogin('owner')
        }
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
          currentUser={currentUser}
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
          onOpenTracking={() => {
            setSelectedBookForSlots(null);
            if (currentUser?.role === 'writer') {
              handleNavigate('tracking');
            } else {
              handleOpenLogin('writer');
            }
          }}
          onOpenAdminPreview={() => {
            setSelectedBookForSlots(null);
            if (currentUser?.role === 'owner') {
              handleNavigate('owner');
            } else {
              handleOpenLogin('owner');
            }
          }}
        />
      )}

      <PosterLightboxModal
        isOpen={isPosterOpen}
        onClose={() => setIsPosterOpen(false)}
        onOpenUpload={() => handleOpenUpload()}
      />
    </div>
  );
}
