import {
  CheckCircle2,
  FileText,
  FileUp,
  IndianRupee,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { EDITORIAL_ROLES } from '../data/booksData';

export default function ChapterUploadModal({
  books,
  initialBookId,
  initialSlotNumber,
  onClose,
  onSubmitChapter,
  onOpenAdminPreview,
}) {
  const defaultBookId = initialBookId || books[0]?.id || '';
  const defaultBook = books.find((b) => b.id === defaultBookId);
  const defaultOpenSlot = defaultBook?.slots.find(
    (s) => s.status === 'Available'
  );

  const [bookId, setBookId] = useState(defaultBookId);
  const [slotNumber, setSlotNumber] = useState(
    initialSlotNumber || (defaultOpenSlot ? defaultOpenSlot.slotNumber : '')
  );
  const [chapterTitle, setChapterTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [designationCollege, setDesignationCollege] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [editorialRole, setEditorialRole] = useState(EDITORIAL_ROLES[0]);
  const [hasCoAuthor, setHasCoAuthor] = useState(false);
  const [coAuthorName, setCoAuthorName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const selectedBook = books.find((b) => b.id === bookId) || books[0];
  const availableSlots =
    selectedBook?.slots.filter((s) => s.status === 'Available') || [];
  const totalFee = hasCoAuthor ? 2000 : 1000;

  const handleBookChange = (newBookId) => {
    setBookId(newBookId);
    const nextBook = books.find((b) => b.id === newBookId);
    const firstOpen = nextBook?.slots.find((s) => s.status === 'Available');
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

  const handleSubmit = (e) => {
    e.preventDefault();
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[93vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#0F172A] px-5 py-4 text-white sm:px-6">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
              Readers Nest Editorial Desk
            </span>
            <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
              {receipt
                ? 'Submission Confirmation Receipt'
                : 'Submit Book Chapter Manuscript'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {!receipt && (
              <button
                type="button"
                onClick={handleFillSample}
                className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/20"
              >
                Sample Entry
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close upload modal"
              className="rounded-lg bg-white/10 p-2 text-slate-300 transition-colors hover:bg-white/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto p-5 sm:p-6">
          {receipt ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <span className="mt-3 inline-block rounded bg-emerald-100 px-3 py-1 font-mono text-xs font-bold text-emerald-900">
                  Reference ID: {receipt.id}
                </span>
                <h4 className="mt-2 font-serif text-2xl font-bold text-slate-900">
                  Manuscript Received
                </h4>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-700">
                  Your chapter has been sent to the Editorial Board for review.
                  Once approved, you will receive the{' '}
                  <strong className="text-slate-900">
                    ₹{receipt.feeAmount.toLocaleString('en-IN')}
                  </strong>{' '}
                  payment link.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm sm:p-5">
                <h5 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Submission Summary
                </h5>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Edited Volume</dt>
                    <dd className="font-semibold text-slate-900">
                      {receipt.bookTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Assigned Slot</dt>
                    <dd className="font-semibold text-slate-900">
                      Slot {String(receipt.slotNumber).padStart(2, '0')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Chapter Title</dt>
                    <dd className="font-semibold text-slate-900">
                      {receipt.chapterTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Primary Author</dt>
                    <dd className="font-semibold text-slate-900">
                      {receipt.authorName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Manuscript File</dt>
                    <dd className="font-medium text-slate-800">
                      {receipt.fileName} ({receipt.fileSize})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      Payable After Approval
                    </dt>
                    <dd className="font-bold text-amber-700">
                      ₹{receipt.feeAmount.toLocaleString('en-IN')} (
                      {receipt.hasCoAuthor ? 'Author + Co-Author' : 'Single Author'}
                      )
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Back to Books
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdminPreview();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  Review in Editorial Portal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Book & Slot Selection */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Select Edited Book Volume *
                  </label>
                  <select
                    required
                    value={bookId}
                    onChange={(e) => handleBookChange(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-slate-900 focus:outline-none"
                  >
                    {books.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.volumeCode} — {b.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Chapter Slot *
                  </label>
                  <select
                    value={slotNumber}
                    onChange={(e) => setSlotNumber(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-slate-900 focus:outline-none"
                  >
                    {availableSlots.length > 0 ? (
                      availableSlots.map((s) => (
                        <option key={s.slotNumber} value={s.slotNumber}>
                          Slot {String(s.slotNumber).padStart(2, '0')} (Open)
                        </option>
                      ))
                    ) : (
                      <option value="">Waitlist</option>
                    )}
                  </select>
                </div>
              </div>

              {/* Chapter Title */}
              <div>
                <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                  Chapter Title *
                </label>
                <input
                  type="text"
                  required
                  value={chapterTitle}
                  onChange={(e) => setChapterTitle(e.target.value)}
                  placeholder="Enter full title of your research chapter"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none"
                />
              </div>

              {/* Author Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Primary Author Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Dr. / Prof. / Ms. Full Name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Designation &amp; College Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={designationCollege}
                    onChange={(e) => setDesignationCollege(e.target.value)}
                    placeholder="Assistant Professor, Loyola College"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="author@college.edu.in"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              {/* Editorial Role Interest */}
              <div>
                <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                  Submission Role / Editorial Interest
                </label>
                <select
                  value={editorialRole}
                  onChange={(e) => setEditorialRole(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-slate-900 focus:outline-none"
                >
                  {EDITORIAL_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              {/* Co-Author Toggle & Live Fee Calculation */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-amber-600">
                      <UserPlus className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-slate-900">
                        Include Co-Author?
                      </span>
                      <span className="block text-xs text-slate-600">
                        ₹1,000 per chapter + ₹1,000 for Co-Author
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={hasCoAuthor}
                    onClick={() => setHasCoAuthor((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      hasCoAuthor ? 'bg-amber-600' : 'bg-slate-300'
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
                    <label className="block text-xs font-semibold text-slate-700">
                      Co-Author Name &amp; College *
                    </label>
                    <input
                      type="text"
                      required={hasCoAuthor}
                      value={coAuthorName}
                      onChange={(e) => setCoAuthorName(e.target.value)}
                      placeholder="e.g., Dr. K. Rajesh, Bharathiar University"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                    />
                  </div>
                )}

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-white px-3.5 py-2.5">
                  <span className="text-xs font-medium text-slate-600">
                    {hasCoAuthor
                      ? 'Fee Breakdown: ₹1,000 (Chapter) + ₹1,000 (Co-Author)'
                      : 'Fee Breakdown: ₹1,000 (Single Author)'}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-lg font-bold text-slate-900">
                    <IndianRupee className="h-4 w-4 text-amber-600" />
                    {totalFee.toLocaleString('en-IN')}
                    <span className="ml-1 text-[11px] font-normal text-slate-500">
                      on approval
                    </span>
                  </span>
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
                  Manuscript File (.doc, .docx, .pdf)
                </label>
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    if (e.dataTransfer.files?.[0]) {
                      handleFilePick(e.dataTransfer.files[0]);
                    }
                  }}
                  className={`mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                    dragActive
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-slate-300 bg-slate-50 hover:border-amber-500 hover:bg-amber-50/30'
                  }`}
                >
                  <input
                    type="file"
                    accept=".doc,.docx,.pdf"
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFilePick(e.target.files[0]);
                      }
                    }}
                  />
                  {selectedFile ? (
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-slate-900">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-emerald-700">
                          Attached • {selectedFile.size}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <FileUp className="h-7 w-7 text-amber-600" />
                      <p className="mt-2 text-sm font-semibold text-slate-800">
                        Drop manuscript here or{' '}
                        <span className="text-amber-700 underline">
                          choose file
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        DOC, DOCX, or PDF • 3,000–4,000 words
                      </p>
                    </>
                  )}
                </label>
              </div>

              <div className="flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-amber-600 px-6 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-amber-700"
                >
                  Submit Chapter for Review
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
