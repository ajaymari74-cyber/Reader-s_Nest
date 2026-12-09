import {
  ArrowUpDown,
  BookOpen,
  Calendar,
  Layers,
  Upload,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES } from '../data/booksData';

export default function BooksCatalogSection({
  books,
  searchQuery,
  onSearchChange,
  onViewSlots,
  onUploadForBook,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All Books');
  const [sortBy, setSortBy] = useState('default');

  const filteredAndSortedBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All Books' || book.category === selectedCategory;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.editor.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.volumeCode.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'filling-fast') {
      sorted.sort((a, b) => {
        const aFilled = a.slots.filter((s) => s.status === 'Booked').length;
        const bFilled = b.slots.filter((s) => s.status === 'Booked').length;
        return bFilled - aFilled;
      });
    } else if (sortBy === 'most-open') {
      sorted.sort((a, b) => {
        const aOpen = a.slots.filter((s) => s.status === 'Available').length;
        const bOpen = b.slots.filter((s) => s.status === 'Available').length;
        return bOpen - aOpen;
      });
    } else if (sortBy === 'deadline') {
      sorted.sort((a, b) => a.deadlineTimestamp - b.deadlineTimestamp);
    }

    return sorted;
  }, [books, selectedCategory, searchQuery, sortBy]);

  return (
    <section
      id="catalog"
      className="border-b border-slate-200 bg-[#F4F6F8] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-amber-700 uppercase">
              Call for Book Chapters • 2026–27 Series
            </span>
            <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Upcoming Edited Books ({books.length} Volumes)
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Browse open volumes, inspect booked &amp; available chapter slots
              (12 slots per book), and upload your manuscript.
            </p>
          </div>

          {/* Sort & Result Count */}
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs font-medium text-slate-500">
              Showing {filteredAndSortedBooks.length} of {books.length} volumes
            </span>

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort edited volumes"
                className="rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-8 text-xs font-semibold text-slate-800 shadow-2xs focus:border-slate-900 focus:outline-none"
              >
                <option value="default">Sort: Featured Volumes</option>
                <option value="filling-fast">Sort: Filling Fast</option>
                <option value="most-open">Sort: Most Slots Open</option>
                <option value="deadline">Sort: Earliest Deadline</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs (Horizontally scrollable on mobile) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-1 sm:w-auto">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === 'All Books'
                  ? books.length
                  : books.filter((b) => b.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[11px] ${
                      isActive
                        ? 'bg-white/15 text-amber-300'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              <span>Filter: “{searchQuery.trim()}”</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Amazon/Flipkart-Inspired Product Card Grid */}
        {filteredAndSortedBooks.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-3 font-serif text-lg font-bold text-slate-900">
              No matching volumes found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Clear your search filter or switch to All Books to view all 10
              open volumes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Books');
                onSearchChange('');
              }}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAndSortedBooks.map((book) => {
              const filledCount = book.slots.filter(
                (s) => s.status === 'Booked'
              ).length;
              const availableCount = book.slots.length - filledCount;
              const progressPercent = Math.round(
                (filledCount / book.slots.length) * 100
              );
              const isFillingFast = filledCount >= 4;

              return (
                <article
                  key={book.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-lg"
                >
                  {/* E-Commerce Book Display Stage */}
                  <div
                    onClick={() => onViewSlots(book)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onViewSlots(book);
                      }
                    }}
                    className="relative flex cursor-pointer items-center justify-center border-b border-slate-100 bg-[#F7F8FA] px-6 pt-9 pb-5"
                  >
                    {/* Subtle Status Badges */}
                    <span className="absolute top-2.5 left-2.5 rounded border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-700 uppercase">
                      {book.isbnStatus}
                    </span>
                    <span
                      className={`absolute top-2.5 right-2.5 rounded px-2 py-0.5 text-[10px] font-bold ${
                        isFillingFast
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {isFillingFast ? 'Filling Fast' : 'Slots Open'}
                    </span>

                    {/* Physical Book Cover Proportion */}
                    <div className="w-40 overflow-hidden rounded-md shadow-[0_10px_22px_-6px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/10 transition-transform duration-300 group-hover:-translate-y-1 sm:w-44">
                      <img
                        src={book.cover}
                        alt={book.title}
                        loading="lazy"
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Product Details Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="truncate text-amber-700">
                          {book.category}
                        </span>
                        <span className="shrink-0 font-mono text-slate-400">
                          {book.volumeCode}
                        </span>
                      </div>

                      <h3
                        onClick={() => onViewSlots(book)}
                        className="mt-1.5 line-clamp-2 cursor-pointer font-serif text-[16px] leading-snug font-bold text-slate-900 transition-colors group-hover:text-amber-700"
                      >
                        {book.title}
                      </h3>

                      <p className="mt-1.5 truncate text-xs text-slate-500">
                        Editor:{' '}
                        <span className="font-medium text-slate-700">
                          {book.editor}
                        </span>
                      </p>

                      {/* Pricing & Slot Stock Block */}
                      <div className="mt-3 border-t border-slate-100 pt-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <div>
                            <span className="text-lg font-bold text-slate-900">
                              ₹{book.baseFee.toLocaleString('en-IN')}
                            </span>
                            <span className="ml-1 text-xs text-slate-500">
                              / chapter
                            </span>
                          </div>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                            Co-Author +₹1,000
                          </span>
                        </div>

                        {/* Live Slot Availability */}
                        <div className="mt-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <Layers className="h-3.5 w-3.5" />
                              {availableCount} of {book.slots.length} Available
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {filledCount} Filled
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isFillingFast ? 'bg-amber-500' : 'bg-emerald-600'
                              }`}
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        </div>

                        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          Submit by {book.submissionDeadline}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onViewSlots(book)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                      >
                        View Slots ({availableCount})
                      </button>

                      <button
                        type="button"
                        onClick={() => onUploadForBook(book.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-2.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-amber-700"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        Submit
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
