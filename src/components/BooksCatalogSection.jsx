import {
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Calendar,
  Layers,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES } from '../data/booksData';
import './BooksCatalogSection.css';

export default function BooksCatalogSection({
  books,
  searchQuery = '',
  onSearchChange,
  onViewSlots,
  onUploadForBook,
  previewLimit = null,
  onViewAllVolumes = null,
  onNavigateGuidelines = null,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All Books');
  const [sortBy, setSortBy] = useState('default');

  const filteredAndSortedBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All Books' || book.category === selectedCategory;
      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.editor.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.volumeCode.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'filling-fast') {
      sorted.sort((a, b) => {
        const aFilled = a.slots.filter((slot) => slot.status === 'Booked').length;
        const bFilled = b.slots.filter((slot) => slot.status === 'Booked').length;
        return bFilled - aFilled;
      });
    } else if (sortBy === 'most-open') {
      sorted.sort((a, b) => {
        const aOpen = a.slots.filter((slot) => slot.status === 'Available').length;
        const bOpen = b.slots.filter((slot) => slot.status === 'Available').length;
        return bOpen - aOpen;
      });
    } else if (sortBy === 'deadline') {
      sorted.sort((a, b) => a.deadlineTimestamp - b.deadlineTimestamp);
    }

    return sorted;
  }, [books, selectedCategory, searchQuery, sortBy]);

  const displayedBooks = previewLimit
    ? filteredAndSortedBooks.slice(0, previewLimit)
    : filteredAndSortedBooks;

  const resetFilters = () => {
    setSelectedCategory('All Books');
    onSearchChange?.('');
  };

  return (
    <section id="catalog" className="rn-catalog-section py-14 sm:py-20">
      <div className="shell">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              {previewLimit
                ? 'Featured Edited Volumes · 2026–27'
                : 'Open Volumes · 2026–27 Series'}
            </span>
            <h2 className="display-lg mt-2.5 text-ink-950">
              {previewLimit
                ? 'Upcoming edited volumes'
                : 'Select an edited volume for your chapter'}
            </h2>
            <p className="lede mt-2.5 max-w-xl">
              {previewLimit
                ? `Check open chapter slots across ${books.length} upcoming volumes and submit your manuscript directly.`
                : `Browse ${books.length} edited books, check slot availability, and submit directly to the volume editor.`}
            </p>
          </div>

          {previewLimit && onViewAllVolumes ? (
            <button
              type="button"
              onClick={onViewAllVolumes}
              className="btn btn-primary w-full shrink-0 sm:w-auto"
            >
              View All {books.length} Edited Volumes
              <ArrowRight className="h-4 w-4 text-brass-300" aria-hidden="true" />
            </button>
          ) : (
            <div className="flex w-full items-center justify-between gap-3 lg:w-auto lg:flex-col lg:items-end lg:gap-2">
              <span className="text-[12.5px] font-medium text-ink-500">
                Showing{' '}
                <strong className="font-semibold text-ink-950">
                  {filteredAndSortedBooks.length}
                </strong>{' '}
                of {books.length} volumes
              </span>
              <div className="relative inline-flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-ink-500"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  aria-label="Sort edited volumes"
                  className="h-9 rounded-lg border border-sand-300 bg-paper py-0 pr-7 pl-8 text-[12.5px] font-semibold text-ink-900 transition-colors hover:border-ink-800 focus:border-ink-900 focus:outline-none"
                >
                  <option value="default">Sort: Featured volumes</option>
                  <option value="filling-fast">Sort: Filling fast</option>
                  <option value="most-open">Sort: Most slots open</option>
                  <option value="deadline">Sort: Earliest deadline</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Category Tabs & Search Toolbar (Full Catalog Mode) */}
        {!previewLimit && (
          <div className="mt-7 flex flex-col gap-3 border-y border-sand-200 py-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-1 lg:w-auto lg:pb-0">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === 'All Books'
                    ? books.length
                    : books.filter((book) => book.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-[12.5px] font-semibold transition-colors ${
                      isActive
                        ? 'border-ink-900 bg-ink-900 text-white'
                        : 'border-sand-300 bg-paper text-ink-700 hover:border-ink-800 hover:text-ink-950'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[11px] leading-none font-bold ${
                        isActive
                          ? 'bg-white/15 text-brass-300'
                          : 'bg-sand-100 text-ink-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-[290px]">
              <label htmlFor="catalog-search" className="sr-only">
                Search volumes, editors or subjects
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(event) => onSearchChange?.(event.target.value)}
                placeholder="Search title, editor, or code…"
                className="field h-9 py-0 pr-9 pl-10 text-[13px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange?.('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-sand-100 hover:text-ink-950"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Product Grid */}
        {displayedBooks.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-sand-300 bg-canvas px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-sand-200 bg-paper text-brass-700">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ink-950">
              No matching volumes found.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-600">
              Try a different book title, editor, or subject — or reset the
              filters to browse all {books.length} open volumes.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn btn-primary mt-5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {displayedBooks.map((book) => {
              const filledCount = book.slots.filter(
                (slot) => slot.status === 'Booked'
              ).length;
              const availableCount = book.slots.length - filledCount;
              const progressPercent = Math.round(
                (filledCount / book.slots.length) * 100
              );
              const isFillingFast = filledCount >= 4;

              return (
                <article
                  key={book.id}
                  className="rn-book-card group flex flex-col overflow-hidden rounded-xl transition-all duration-200 sm:rounded-2xl"
                >
                  {/* Clean Book Cover Display Stage */}
                  <div
                    onClick={() => onViewSlots(book)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onViewSlots(book);
                      }
                    }}
                    aria-label={`View chapter slots for ${book.title}`}
                    className="rn-book-stage flex cursor-pointer flex-col items-center"
                  >
                    <div className="flex w-full items-center justify-between gap-1 px-2.5 pt-2.5 sm:px-3.5 sm:pt-3">
                      <span className="truncate rounded border border-sand-300 bg-paper/95 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-ink-700 uppercase sm:px-2 sm:text-[10.5px]">
                        {book.volumeCode}
                      </span>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-bold sm:px-2 sm:text-[11px] ${
                          isFillingFast
                            ? 'border border-brass-300 bg-brass-100 text-brass-700'
                            : 'border border-moss-200 bg-moss-50 text-moss-700'
                        }`}
                      >
                        {isFillingFast ? 'Filling Fast' : 'Slots Open'}
                      </span>
                    </div>

                    <div className="w-full px-3 pt-2.5 pb-3.5 sm:px-6 sm:pt-4 sm:pb-6">
                      <div className="mx-auto w-[74%] max-w-[126px] overflow-hidden rounded-r-md rounded-l-xs shadow-book ring-1 ring-ink-950/12 transition-transform duration-300 group-hover:-translate-y-1 sm:w-[56%] sm:max-w-[172px]">
                        <img
                          src={book.cover}
                          alt={`${book.title} cover`}
                          width="640"
                          height="853"
                          loading="lazy"
                          decoding="async"
                          className="aspect-[3/4] w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card Details (Aligned Top & Bottom Across All Columns) */}
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-1.5 text-[10.5px] sm:text-[11.5px]">
                        <span className="truncate font-bold text-brass-700">
                          {book.category}
                        </span>
                        <span className="hidden shrink-0 font-medium text-ink-500 sm:inline">
                          {book.isbnStatus}
                        </span>
                      </div>

                      <h3 className="mt-1.5 sm:mt-2">
                        <button
                          type="button"
                          onClick={() => onViewSlots(book)}
                          className="rn-book-title-clamp line-clamp-2 w-full text-left font-serif text-[14.5px] leading-[1.3] font-semibold text-ink-950 transition-colors group-hover:text-brass-700 sm:text-[18px] sm:leading-[1.28]"
                        >
                          {book.title}
                        </button>
                      </h3>

                      <p className="mt-1.5 truncate text-[11px] text-ink-600 sm:mt-2 sm:text-[12.5px]">
                        <span className="hidden sm:inline">Editor: </span>
                        <span className="font-semibold text-ink-900">
                          {book.editor}
                        </span>
                      </p>

                      <p className="mt-1 flex items-center gap-1 truncate text-[10.5px] text-ink-500 sm:mt-1.5 sm:gap-1.5 sm:text-[12px]">
                        <Calendar
                          className="h-3 w-3 shrink-0 text-ink-400 sm:h-3.5 sm:w-3.5"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          By {book.submissionDeadline}
                        </span>
                      </p>
                    </div>

                    {/* Slot Progress & E-Commerce Pricing Block */}
                    <div className="mt-auto pt-3 sm:pt-4">
                      <div className="flex items-center justify-between gap-1 text-[10.5px] sm:text-[12px]">
                        <span className="inline-flex items-center gap-1 font-semibold text-moss-700">
                          <Layers
                            className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
                            aria-hidden="true"
                          />
                          <span>
                            {availableCount}/{book.slots.length} Open
                          </span>
                        </span>
                        <span className="shrink-0 text-ink-500">
                          {filledCount} Filled
                        </span>
                      </div>

                      <div
                        className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-sand-100 sm:mt-2"
                        role="progressbar"
                        aria-label={`${filledCount} of ${book.slots.length} chapter slots reserved`}
                        aria-valuemin={0}
                        aria-valuemax={book.slots.length}
                        aria-valuenow={filledCount}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isFillingFast ? 'bg-brass-500' : 'bg-moss-600'
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>

                      <div className="mt-2.5 flex flex-col items-start gap-1 border-t border-sand-200 pt-2.5 sm:mt-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:pt-3">
                        <div className="whitespace-nowrap">
                          <span className="font-serif text-[16.5px] leading-none font-bold text-ink-950 sm:text-xl">
                            ₹{book.baseFee.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-ink-500 sm:text-[12px]">
                            {' '}
                            / chapter
                          </span>
                        </div>
                        <span className="rounded bg-sand-50 px-1.5 py-0.5 text-[10px] font-semibold text-ink-600 ring-1 ring-sand-200 sm:px-2 sm:text-[11px]">
                          Co-Author +₹1,000
                        </span>
                      </div>

                      <div className="mt-3 flex flex-col gap-1.5 sm:mt-3.5 sm:grid sm:grid-cols-2 sm:gap-2">
                        <button
                          type="button"
                          onClick={() => onViewSlots(book)}
                          className="btn btn-secondary h-9 w-full px-2 text-[11.5px] sm:h-10 sm:px-2.5 sm:text-[12.5px]"
                        >
                          View Slots
                        </button>
                        <button
                          type="button"
                          onClick={() => onUploadForBook(book.id)}
                          className="btn btn-accent h-9 w-full gap-1.5 px-2 text-[11.5px] sm:h-10 sm:px-2.5 sm:text-[12.5px]"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-sand-200 pt-5 text-[12.5px] text-ink-600 sm:flex-row sm:items-center">
          <p>
            Each edited volume holds 12 author chapter slots. Slot availability
            updates live as submissions are approved.
          </p>
          {onNavigateGuidelines ? (
            <button
              type="button"
              onClick={onNavigateGuidelines}
              className="inline-flex items-center gap-1 font-semibold text-ink-900 transition-colors hover:text-brass-700"
            >
              Read author guidelines
              <span aria-hidden="true">→</span>
            </button>
          ) : (
            <a
              href="#guidelines"
              className="inline-flex items-center gap-1 font-semibold text-ink-900 transition-colors hover:text-brass-700"
            >
              Read author guidelines
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
