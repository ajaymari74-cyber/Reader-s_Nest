import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileText,
  FileUp,
  IndianRupee,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { EDITORIAL_ROLES } from '../data/booksData';
import Modal from './ui/Modal';
import './ChapterUploadModal.css';

export default function ChapterUploadModal({
  books,
  currentUser,
  initialBookId,
  initialSlotNumber,
  onClose,
  onSubmitChapter,
  onOpenTracking,
  onOpenAdminPreview,
}) {
  const defaultBookId = initialBookId || books[0]?.id || '';
  const defaultBook = books.find((book) => book.id === defaultBookId);
  const defaultOpenSlot = defaultBook?.slots.find(
    (slot) => slot.status === 'Available'
  );

  const [bookId, setBookId] = useState(defaultBookId);
  const [slotNumber, setSlotNumber] = useState(
    initialSlotNumber || (defaultOpenSlot ? defaultOpenSlot.slotNumber : '')
  );
  const [chapterTitle, setChapterTitle] = useState('');
  const [authorName, setAuthorName] = useState(
    currentUser?.role === 'writer' ? currentUser.defaultAuthorName || '' : ''
  );
  const [designationCollege, setDesignationCollege] = useState(
    currentUser?.role === 'writer' ? currentUser.defaultCollege || '' : ''
  );
  const [email, setEmail] = useState(
    currentUser?.role === 'writer' ? currentUser.defaultEmail || '' : ''
  );
  const [whatsapp, setWhatsapp] = useState('');
  const [editorialRole, setEditorialRole] = useState(EDITORIAL_ROLES[0]);
  const [hasCoAuthor, setHasCoAuthor] = useState(false);
  const [coAuthorName, setCoAuthorName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const fileInputRef = useRef(null);

  const selectedBook = books.find((book) => book.id === bookId) || books[0];
  const availableSlots =
    selectedBook?.slots.filter((slot) => slot.status === 'Available') || [];
  const totalFee = hasCoAuthor ? 2000 : 1000;

  const handleBookChange = (newBookId) => {
    setBookId(newBookId);
    const nextBook = books.find((book) => book.id === newBookId);
    const firstOpen = nextBook?.slots.find((slot) => slot.status === 'Available');
    setSlotNumber(firstOpen ? firstOpen.slotNumber : '');
  };

  const handleFilePick = (file) => {
    if (!file) return;
    const sizeKb = Math.max(120, Math.round(file.size / 1024));
    const formattedSize =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    setSelectedFile({
      name: file.name,
      size: formattedSize,
    });
  };

  const handleFillSample = () => {
    setChapterTitle(
      'AI-Enabled Pedagogy and Adaptive Assessment in Higher Education'
    );
    setAuthorName('Dr. P. Deepika');
    setDesignationCollege(
      'Assistant Professor, PSG College of Arts & Science, Coimbatore'
    );
    setEmail('deepika.research@psgcas.ac.in');
    setWhatsapp('+91 98940 55210');
    setSelectedFile({
      name: 'AI_Adaptive_Assessment_Manuscript.docx',
      size: '1.6 MB',
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const chosenSlot = slotNumber
      ? Number(slotNumber)
      : availableSlots[0]?.slotNumber || 1;

    const created = onSubmitChapter({
      bookId: selectedBook.id,
      bookTitle: selectedBook.title,
      slotNumber: chosenSlot,
      chapterTitle: chapterTitle.trim(),
      authorName: authorName.trim(),
      designationCollege: designationCollege.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      editorialRole,
      hasCoAuthor,
      coAuthorName: hasCoAuthor ? coAuthorName.trim() : '',
      feeAmount: totalFee,
      fileName: selectedFile?.name || 'Submitted_Chapter_Manuscript.docx',
      fileSize: selectedFile?.size || '1.4 MB',
    });

    setReceipt(created);
  };

  const displaySlot = slotNumber
    ? `Slot ${String(slotNumber).padStart(2, '0')}`
    : 'Waitlist';

  return (
    <Modal
      open
      onClose={onClose}
      labelledBy="chapter-upload-title"
      panelClassName="max-w-5xl"
    >
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-ink-950 px-5 py-4 text-white sm:px-8">
        <div className="min-w-0">
          <span className="text-[9px] font-bold tracking-[0.16em] text-brass-300 uppercase">
            <span className="hidden sm:inline">Readers Nest </span>Editorial desk
          </span>
          <h2
            id="chapter-upload-title"
            className="mt-1 font-serif text-lg leading-tight font-semibold text-paper sm:text-[22px]"
          >
            {receipt
              ? 'Submission confirmation'
              : 'Submit your book chapter'}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!receipt && (
            <button
              type="button"
              onClick={handleFillSample}
              className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[10px] font-semibold text-sand-200 transition-colors hover:bg-white/[0.12] sm:px-3"
              title="Fill the form with sample data"
            >
              <span className="hidden sm:inline">Sample entry</span>
              <span className="sm:hidden">Demo</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close submission form"
            className="btn-icon-dark"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {receipt ? (
        <div className="custom-scrollbar flex-1 overflow-y-auto bg-canvas">
          <div className="p-5 sm:p-8">
            <div
              role="status"
              aria-live="polite"
              className="rounded-[24px] border border-moss-200 bg-moss-50 p-5 sm:p-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-moss-700 text-white">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="inline-block rounded-full border border-moss-200 bg-paper px-3 py-1 font-mono text-[10px] font-bold text-moss-700">
                    Reference ID · {receipt.id}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-ink-950 sm:text-[28px]">
                    Manuscript received.
                  </h3>
                  <p className="mt-2 max-w-xl text-[13px] leading-6 text-ink-600">
                    Your chapter has been sent to the{' '}
                    <strong className="font-semibold text-ink-900">
                      Website Owner
                    </strong>{' '}
                    for approval. Once approved, the{' '}
                    <strong className="font-semibold text-ink-900">
                      ₹{receipt.feeAmount.toLocaleString('en-IN')}
                    </strong>{' '}
                    payment page will unlock inside your Writer Tracking
                    section.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-12">
              <div className="rounded-2xl border border-sand-200 bg-paper p-5 lg:col-span-7">
                <h4 className="text-[9.5px] font-bold tracking-[0.16em] text-brass-700 uppercase">
                  Submission summary
                </h4>
                <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                      Edited volume
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-semibold text-ink-950">
                      {receipt.bookTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                      Assigned slot
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-semibold text-ink-950">
                      Slot {String(receipt.slotNumber).padStart(2, '0')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                      Chapter fee
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-bold text-brass-700">
                      ₹{receipt.feeAmount.toLocaleString('en-IN')}{' '}
                      <span className="font-medium text-ink-500">
                        ({receipt.hasCoAuthor ? 'author + co-author' : 'single author'})
                      </span>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                      Chapter title
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-5 font-semibold break-words text-ink-950">
                      {receipt.chapterTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                      Primary author
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-medium text-ink-900">
                      {receipt.authorName}
                    </dd>
                  </div>
                  {receipt.hasCoAuthor && (
                    <div>
                      <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                        Co-author
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-medium text-ink-900">
                        {receipt.coAuthorName || 'Included'}
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-[9.5px] font-semibold tracking-[0.08em] text-ink-500 uppercase">
                      Manuscript file
                    </dt>
                    <dd className="mt-0.5 inline-flex max-w-full items-center gap-1.5 text-[12px] font-medium break-all text-ink-800">
                      <FileText
                        className="h-3.5 w-3.5 shrink-0 text-brass-700"
                        aria-hidden="true"
                      />
                      {receipt.fileName} ({receipt.fileSize})
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-sand-200 bg-canvas p-5 lg:col-span-5">
                <h4 className="text-[9.5px] font-bold tracking-[0.16em] text-brass-700 uppercase">
                  What happens next
                </h4>
                <ol className="mt-4 space-y-4">
                  {[
                    {
                      number: '01',
                      title: 'Editorial review',
                      text: 'The board screens your chapter for scope and originality — typically within 48 hours.',
                    },
                    {
                      number: '02',
                      title: 'Payment link',
                      text: 'If accepted, a secure Razorpay link for the chapter contribution is sent to your email.',
                    },
                    {
                      number: '03',
                      title: 'Publication',
                      text: 'Your chapter is ISBN-registered and published with a certificate of publication.',
                    },
                  ].map((step) => (
                    <li key={step.number} className="flex gap-3">
                      <span className="font-mono text-[9.5px] font-bold text-brass-600">
                        {step.number}
                      </span>
                      <span>
                        <span className="block text-[12px] font-semibold text-ink-900">
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-[10.5px] leading-5 text-ink-500">
                          {step.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-sand-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary w-full sm:w-auto"
              >
                Back to volumes
              </button>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTracking();
                  }}
                  className="btn btn-accent w-full sm:w-auto"
                >
                  Track Chapter Status
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdminPreview();
                  }}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  <ShieldCheck className="h-4 w-4 text-brass-300" aria-hidden="true" />
                  Owner Approval Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="custom-scrollbar flex-1 overflow-y-auto bg-canvas">
            <div className="p-5 sm:p-8">
              <div className="grid gap-7 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <section className="rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[9.5px] font-bold text-brass-600">
                        01
                      </span>
                      <h3 className="text-[9.5px] font-bold tracking-[0.16em] text-ink-500 uppercase">
                        Volume &amp; chapter slot
                      </h3>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-5">
                      <div className="sm:col-span-3">
                        <label htmlFor="upload-book" className="field-label">
                          Edited volume *
                        </label>
                        <select
                          id="upload-book"
                          required
                          value={bookId}
                          onChange={(event) => handleBookChange(event.target.value)}
                          className="field"
                        >
                          {books.map((book) => (
                            <option key={book.id} value={book.id}>
                              {book.volumeCode} — {book.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="upload-slot" className="field-label">
                          Chapter slot *
                        </label>
                        <select
                          id="upload-slot"
                          value={slotNumber}
                          onChange={(event) => setSlotNumber(event.target.value)}
                          className="field"
                        >
                          {availableSlots.length > 0 ? (
                            availableSlots.map((slot) => (
                              <option key={slot.slotNumber} value={slot.slotNumber}>
                                Slot {String(slot.slotNumber).padStart(2, '0')} —
                                open
                              </option>
                            ))
                          ) : (
                            <option value="">Waitlist</option>
                          )}
                        </select>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[9.5px] font-bold text-brass-600">
                        02
                      </span>
                      <h3 className="text-[9.5px] font-bold tracking-[0.16em] text-ink-500 uppercase">
                        Your manuscript
                      </h3>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="upload-title" className="field-label">
                        Chapter title *
                      </label>
                      <input
                        id="upload-title"
                        type="text"
                        required
                        data-autofocus
                        value={chapterTitle}
                        onChange={(event) => setChapterTitle(event.target.value)}
                        placeholder="Enter the full title of your research chapter"
                        className="field"
                      />
                    </div>

                    <div className="mt-4">
                      <span className="field-label">Manuscript file</span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".doc,.docx,.pdf"
                        className="sr-only"
                        onChange={(event) => {
                          if (event.target.files?.[0]) {
                            handleFilePick(event.target.files[0]);
                          }
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(event) => {
                          event.preventDefault();
                          setDragActive(true);
                        }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={(event) => {
                          event.preventDefault();
                          setDragActive(false);
                          if (event.dataTransfer.files?.[0]) {
                            handleFilePick(event.dataTransfer.files[0]);
                          }
                        }}
                        aria-label={
                          selectedFile
                            ? `Replace manuscript file. Currently attached: ${selectedFile.name}`
                            : 'Choose or drop your manuscript file'
                        }
                        className={`flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                          dragActive
                            ? 'border-brass-500 bg-brass-50'
                            : 'border-sand-300 bg-canvas hover:border-brass-400 hover:bg-brass-50/40'
                        }`}
                      >
                        {selectedFile ? (
                          <span className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moss-100 text-moss-700">
                              <FileText className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 text-left">
                              <span className="block max-w-[260px] truncate text-[12.5px] font-semibold text-ink-950">
                                {selectedFile.name}
                              </span>
                              <span className="mt-0.5 block text-[10.5px] text-moss-700">
                                Attached · {selectedFile.size} · click to replace
                              </span>
                            </span>
                          </span>
                        ) : (
                          <>
                            <FileUp
                              className="h-7 w-7 text-brass-600"
                              aria-hidden="true"
                            />
                            <span className="mt-2 text-[12.5px] font-semibold text-ink-800">
                              Drop manuscript here or{' '}
                              <span className="text-brass-700 underline">
                                choose a file
                              </span>
                            </span>
                            <span className="mt-0.5 text-[10.5px] text-ink-500">
                              DOC, DOCX or PDF · 3,000–4,000 words
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[9.5px] font-bold text-brass-600">
                        03
                      </span>
                      <h3 className="text-[9.5px] font-bold tracking-[0.16em] text-ink-500 uppercase">
                        Author details
                      </h3>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="upload-author" className="field-label">
                          Primary author *
                        </label>
                        <input
                          id="upload-author"
                          type="text"
                          required
                          value={authorName}
                          onChange={(event) => setAuthorName(event.target.value)}
                          placeholder="Dr. / Prof. / Ms. Full name"
                          className="field"
                        />
                      </div>

                      <div>
                        <label htmlFor="upload-designation" className="field-label">
                          Designation &amp; college *
                        </label>
                        <input
                          id="upload-designation"
                          type="text"
                          required
                          value={designationCollege}
                          onChange={(event) =>
                            setDesignationCollege(event.target.value)
                          }
                          placeholder="Assistant Professor, Loyola College"
                          className="field"
                        />
                      </div>

                      <div>
                        <label htmlFor="upload-email" className="field-label">
                          Email address *
                        </label>
                        <input
                          id="upload-email"
                          type="email"
                          required
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="author@college.edu.in"
                          className="field"
                        />
                      </div>

                      <div>
                        <label htmlFor="upload-whatsapp" className="field-label">
                          WhatsApp number *
                        </label>
                        <input
                          id="upload-whatsapp"
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(event) => setWhatsapp(event.target.value)}
                          placeholder="+91 98765 43210"
                          className="field"
                        />
                      </div>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[9.5px] font-bold text-brass-600">
                        04
                      </span>
                      <h3 className="text-[9.5px] font-bold tracking-[0.16em] text-ink-500 uppercase">
                        Publication details
                      </h3>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="upload-role" className="field-label">
                        Submission role / editorial interest
                      </label>
                      <select
                        id="upload-role"
                        value={editorialRole}
                        onChange={(event) => setEditorialRole(event.target.value)}
                        className="field"
                      >
                        {EDITORIAL_ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-4 rounded-xl border border-sand-200 bg-canvas p-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sand-200 bg-paper text-brass-700">
                            <UserPlus className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <span className="block text-[12.5px] font-semibold text-ink-950">
                              Include a co-author?
                            </span>
                            <span className="mt-0.5 block text-[10.5px] text-ink-500">
                              ₹1,000 per chapter + ₹1,000 for co-author
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={hasCoAuthor}
                          aria-label="Include a co-author"
                          onClick={() => setHasCoAuthor((previous) => !previous)}
                          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                            hasCoAuthor ? 'bg-brass-600' : 'bg-sand-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                              hasCoAuthor ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>

                      {hasCoAuthor && (
                        <div className="mt-3">
                          <label htmlFor="upload-coauthor" className="field-label">
                            Co-author name &amp; college *
                          </label>
                          <input
                            id="upload-coauthor"
                            type="text"
                            required={hasCoAuthor}
                            value={coAuthorName}
                            onChange={(event) => setCoAuthorName(event.target.value)}
                            placeholder="e.g., Dr. K. Rajesh, Bharathiar University"
                            className="field"
                          />
                        </div>
                      )}

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-brass-200 bg-brass-50 px-3.5 py-2.5">
                        <span className="text-[10.5px] font-medium text-ink-600">
                          {hasCoAuthor
                            ? 'Fee: ₹1,000 chapter + ₹1,000 co-author'
                            : 'Fee: ₹1,000 single author'}
                        </span>
                        <span
                          key={totalFee}
                          className="inline-flex items-center gap-0.5 text-[18px] font-bold text-ink-950"
                        >
                          <IndianRupee
                            className="h-3.5 w-3.5 text-brass-700"
                            aria-hidden="true"
                          />
                          {totalFee.toLocaleString('en-IN')}
                          <span className="ml-1 text-[9.5px] font-normal text-ink-500">
                            on approval
                          </span>
                        </span>
                      </div>
                    </div>
                  </section>
                </div>

                <aside className="lg:col-span-5">
                  <div className="rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5 lg:sticky lg:top-0">
                    <h3 className="text-[9.5px] font-bold tracking-[0.16em] text-brass-700 uppercase">
                      Your submission
                    </h3>

                    {selectedBook && (
                      <div className="mt-3 flex items-start gap-3 border-t border-sand-200 pt-4">
                        <img
                          src={selectedBook.cover}
                          alt={`${selectedBook.title} cover`}
                          width="640"
                          height="853"
                          className="h-[96px] w-[72px] shrink-0 rounded-r-sm rounded-l-xs object-cover shadow-card"
                        />
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] font-semibold tracking-[0.08em] text-brass-700 uppercase">
                            {selectedBook.volumeCode}
                          </span>
                          <p className="mt-1 line-clamp-3 font-serif text-[13.5px] leading-[1.35] font-semibold text-ink-950">
                            {selectedBook.title}
                          </p>
                          <p className="mt-1 truncate text-[10px] text-ink-500">
                            Edited by {selectedBook.editor}
                          </p>
                        </div>
                      </div>
                    )}

                    <dl className="mt-4 space-y-2 border-t border-sand-200 pt-4 text-[11px]">
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-ink-500">Chapter slot</dt>
                        <dd className="text-right font-semibold text-ink-900">
                          {displaySlot}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-ink-500">Submission deadline</dt>
                        <dd className="text-right font-medium text-ink-800">
                          {selectedBook?.submissionDeadline}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-ink-500">Citation style</dt>
                        <dd className="max-w-[170px] text-right font-medium text-ink-800">
                          {selectedBook?.citationStyle}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-ink-500">Co-author</dt>
                        <dd className="text-right font-medium text-ink-800">
                          {hasCoAuthor ? 'Included' : 'Optional'}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 rounded-xl border border-brass-200 bg-brass-50 p-3.5">
                      <div className="flex items-end justify-between gap-2">
                        <span className="text-[9.5px] font-bold tracking-[0.12em] text-brass-700 uppercase">
                          Estimated fee
                        </span>
                        <span className="font-serif text-2xl leading-none font-semibold text-ink-950">
                          ₹{totalFee.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[10px] leading-4 text-ink-500">
                        Payable only after editorial acceptance. No payment is
                        collected at submission.
                      </p>
                    </div>

                    <div className="mt-4 border-t border-sand-200 pt-4">
                      <h4 className="text-[9.5px] font-bold tracking-[0.12em] text-ink-500 uppercase">
                        What happens next
                      </h4>
                      <ol className="mt-2.5 space-y-2.5">
                        {[
                          'Editorial screening — typically 48 hours',
                          'Payment link sent after acceptance',
                          'ISBN registration & author certificate',
                        ].map((item, index) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[10.5px] leading-5 text-ink-600"
                          >
                            <span className="font-mono text-[9px] font-bold text-brass-600">
                              0{index + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-moss-200 bg-moss-50 p-3">
                      <ShieldCheck
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-moss-700"
                        aria-hidden="true"
                      />
                      <p className="text-[9.5px] leading-4 text-moss-700">
                        Your details are used only for editorial correspondence
                        and publication records.
                      </p>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 border-t border-sand-200 bg-paper px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
            <p className="inline-flex items-center gap-1.5 text-[10px] text-ink-500">
              <Clock3 className="h-3.5 w-3.5 text-brass-600" aria-hidden="true" />
              No payment is collected at submission.
            </p>
            <div className="grid grid-cols-[auto_1fr] gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary px-4"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-accent px-4"
              >
                Submit for review
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}
