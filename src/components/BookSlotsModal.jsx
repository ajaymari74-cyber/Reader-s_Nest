import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Layers,
  PlusCircle,
  User,
  X,
} from 'lucide-react';

export default function BookSlotsModal({
  book,
  onClose,
  onClaimSlot,
  onUploadChapter,
}) {
  if (!book) return null;

  const filledCount = book.slots.filter((s) => s.status === 'Booked').length;
  const availableCount = book.slots.length - filledCount;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0F172A] px-5 py-4 text-white sm:px-6 sm:py-5">
          <div className="flex items-center gap-4">
            <img
              src={book.cover}
              alt={book.title}
              className="hidden h-20 w-15 rounded-md border border-white/20 object-cover shadow-md sm:block"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-slate-950 uppercase">
                  {book.volumeCode}
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                  {book.category}
                </span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  {book.isbnStatus}
                </span>
              </div>
              <h3 className="mt-1.5 font-serif text-lg font-bold text-white sm:text-2xl">
                {book.title}
              </h3>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Editor: <strong className="text-white">{book.editor}</strong> •{' '}
                {book.editorAffiliation}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg bg-white/10 p-2 text-slate-300 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="custom-scrollbar flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h4 className="flex items-center gap-2 font-serif text-base font-bold text-slate-900 sm:text-lg">
                <BookOpen className="h-4 w-4 text-amber-600" />
                Volume Scope &amp; Details
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {book.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-medium text-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
                  <FileText className="h-3.5 w-3.5 text-amber-600" />
                  Style: {book.citationStyle}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-amber-600" />
                  Deadline: {book.submissionDeadline}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800">
                  <Layers className="h-3.5 w-3.5 text-emerald-600" />
                  {filledCount} Filled • {availableCount} Available
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-5">
              <h4 className="text-xs font-bold tracking-wider text-amber-700 uppercase">
                Suggested Sub-Themes
              </h4>
              <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {book.subThemes.map((theme) => (
                  <li
                    key={theme}
                    className="flex items-start gap-2 text-xs font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 12 Chapter Slots */}
          <div className="mt-6 border-t border-slate-200 pt-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h4 className="font-serif text-lg font-bold text-slate-900">
                  Author Chapter Slots (Slot 01 – Slot 12)
                </h4>
                <p className="text-xs text-slate-500">
                  Select any open slot below to upload your manuscript. Fee:
                  ₹1,000 per chapter (payable after approval).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onUploadChapter(book.id)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-amber-700"
              >
                Submit Chapter to This Volume
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {book.slots.map((slot) => {
                const slotLabel = `Slot ${String(slot.slotNumber).padStart(2, '0')}`;
                const isBooked = slot.status === 'Booked';

                if (isBooked) {
                  return (
                    <div
                      key={slot.slotNumber}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                            {slotLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded bg-slate-200/80 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                            Booked / Approved
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-snug font-semibold text-slate-900">
                          “{slot.chapterTitle}”
                        </p>
                      </div>

                      <div className="mt-3 border-t border-slate-200/70 pt-2.5 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                          <User className="h-3.5 w-3.5 text-amber-600" />
                          <span>{slot.authorName}</span>
                        </div>
                        <p className="mt-0.5 truncate pl-5 text-[11px] text-slate-500">
                          {slot.designation}, {slot.institution}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={slot.slotNumber}
                    type="button"
                    onClick={() => onClaimSlot(book.id, slot.slotNumber)}
                    className="group flex flex-col justify-between rounded-xl border border-dashed border-amber-400 bg-amber-50/40 p-4 text-left transition-all hover:border-amber-600 hover:bg-amber-50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold tracking-wider text-amber-900 uppercase">
                          {slotLabel}
                        </span>
                        <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                          Available
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-semibold text-slate-900">
                        Available — Click to Claim &amp; Upload
                      </p>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                      <PlusCircle className="h-4 w-4" />
                      <span>Claim {slotLabel}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
