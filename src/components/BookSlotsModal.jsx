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
import Modal from './ui/Modal';
import './BookSlotsModal.css';

export default function BookSlotsModal({
  book,
  onClose,
  closeOnEscape = true,
  onClaimSlot,
  onUploadChapter,
}) {
  if (!book) return null;

  const filledCount = book.slots.filter((slot) => slot.status === 'Booked').length;
  const availableCount = book.slots.length - filledCount;
  const progressPercent = Math.round((filledCount / book.slots.length) * 100);

  return (
    <Modal
      open={Boolean(book)}
      onClose={onClose}
      labelledBy="book-slots-title"
      panelClassName="max-w-5xl"
      closeOnEscape={closeOnEscape}
    >
      <header className="relative shrink-0 bg-ink-950 text-sand-200">
        <div className="flex items-start gap-4 px-5 pt-5 pb-5 sm:gap-5 sm:px-8 sm:pt-6 sm:pb-6">
          <img
            src={book.cover}
            alt={`${book.title} cover`}
            width="640"
            height="853"
            className="hidden h-[126px] w-[94px] shrink-0 rounded-r-md rounded-l-sm border border-white/15 object-cover shadow-book sm:block"
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-brass-400 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.08em] text-ink-950 uppercase">
                {book.volumeCode}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.07] px-2 py-0.5 text-[9.5px] font-semibold text-sand-200">
                {book.category}
              </span>
              <span className="rounded-full border border-moss-600/40 bg-moss-600/10 px-2 py-0.5 text-[9.5px] font-semibold text-moss-200">
                {book.isbnStatus}
              </span>
            </div>

            <h2
              id="book-slots-title"
              className="mt-2.5 max-w-3xl font-serif text-[21px] leading-[1.2] font-semibold text-paper sm:text-[28px]"
            >
              {book.title}
            </h2>
            <p className="mt-1.5 text-[11px] leading-5 text-sand-300 sm:text-[12px]">
              Edited by{' '}
              <strong className="font-semibold text-sand-100">
                {book.editor}
              </strong>{' '}
              <span className="text-sand-400">·</span> {book.editorAffiliation}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close volume details"
            className="btn-icon-dark -mt-1 -mr-1"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-white/10 px-5 py-3 text-[10.5px] font-medium text-sand-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:px-8">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
            {availableCount} of {book.slots.length} slots open
          </span>
          <div className="flex min-w-[140px] flex-1 items-center gap-2.5">
            <div
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-label={`${filledCount} of ${book.slots.length} chapter slots reserved`}
              aria-valuemin={0}
              aria-valuemax={book.slots.length}
              aria-valuenow={filledCount}
            >
              <div
                className="h-full rounded-full bg-brass-400"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="shrink-0 text-[9.5px] text-sand-400">
              {progressPercent}% reserved
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
            Deadline {book.submissionDeadline}
          </span>
        </div>
      </header>

      <div className="custom-scrollbar flex-1 overflow-y-auto bg-canvas">
        <div className="p-5 sm:p-8">
          <div className="grid gap-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-[9.5px] font-bold tracking-[0.16em] text-brass-700 uppercase">
                About this volume
              </h3>
              <p className="mt-2.5 text-[13px] leading-6 text-ink-600 sm:text-[13.5px]">
                {book.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip">
                  <FileText className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                  {book.citationStyle}
                </span>
                <span className="chip">
                  <Calendar className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                  {book.submissionDeadline}
                </span>
                <span className="chip chip-moss">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  {filledCount} reserved · {availableCount} open
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5 lg:col-span-5">
              <h3 className="flex items-center gap-2 text-[9.5px] font-bold tracking-[0.16em] text-brass-700 uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Suggested sub-themes
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {book.subThemes.map((theme) => (
                  <li
                    key={theme}
                    className="flex items-start gap-2 text-[11.5px] leading-5 font-medium text-ink-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600"
                      aria-hidden="true"
                    />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-sand-200 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[9.5px] font-bold tracking-[0.16em] text-brass-700 uppercase">
                  Slot availability
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink-950">
                  Author chapter slots
                </h3>
                <p className="mt-1 max-w-xl text-[11.5px] leading-5 text-ink-500">
                  12 slots per volume. Select any open slot to upload your
                  manuscript — ₹
                  {book.baseFee.toLocaleString('en-IN')} per chapter, payable only
                  after approval.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onUploadChapter(book.id)}
                className="btn btn-primary btn-sm shrink-0"
              >
                Submit chapter
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                      className="flex min-h-[128px] flex-col justify-between rounded-2xl border border-sand-200 bg-paper p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[9.5px] font-bold tracking-[0.1em] text-ink-400 uppercase">
                            {slotLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-sand-100 px-2 py-0.5 text-[9px] font-semibold text-ink-600">
                            <CheckCircle2
                              className="h-3 w-3 text-moss-600"
                              aria-hidden="true"
                            />
                            Reserved
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-3 font-serif text-[12.5px] leading-snug font-semibold text-ink-900">
                          “{slot.chapterTitle}”
                        </p>
                      </div>

                      <div className="mt-2.5 border-t border-sand-200/70 pt-2.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-ink-800">
                          <User
                            className="h-3.5 w-3.5 text-brass-700"
                            aria-hidden="true"
                          />
                          <span>{slot.authorName}</span>
                        </div>
                        <p className="mt-0.5 pl-5 text-[9.5px] leading-4 text-ink-500">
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
                    className="group flex min-h-[128px] flex-col justify-between rounded-2xl border border-dashed border-brass-400/80 bg-brass-50/60 p-4 text-left transition-colors hover:border-brass-600 hover:bg-brass-50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9.5px] font-bold tracking-[0.1em] text-brass-700 uppercase">
                          {slotLabel}
                        </span>
                        <span className="rounded-full bg-moss-100 px-2 py-0.5 text-[9px] font-bold text-moss-700">
                          Available
                        </span>
                      </div>
                      <p className="mt-2 font-serif text-[13px] leading-snug font-semibold text-ink-900">
                        Open for a new chapter
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-[10.5px] font-bold text-brass-700 transition-colors group-hover:text-brass-800">
                      <PlusCircle className="h-4 w-4" aria-hidden="true" />
                      Claim {slotLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-sand-200 bg-paper px-5 py-3 sm:hidden">
        <div>
          <span className="block text-[8.5px] font-bold tracking-[0.12em] text-ink-500 uppercase">
            Chapter fee
          </span>
          <span className="mt-0.5 block font-serif text-lg leading-none font-semibold text-ink-950">
            ₹{book.baseFee.toLocaleString('en-IN')}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onUploadChapter(book.id)}
          className="btn btn-accent h-10 px-4 text-[12px]"
        >
          Submit chapter
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </Modal>
  );
}
