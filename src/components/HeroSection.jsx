import {
  ArrowRight,
  Check,
  Maximize2,
  Upload,
} from 'lucide-react';
import './HeroSection.css';

export default function HeroSection({
  books,
  onNavigateVolumes,
  onOpenUpload,
  onOpenPoster,
}) {
  const totalBooks = books.length;
  const openSlots = books.reduce(
    (sum, book) =>
      sum + book.slots.filter((slot) => slot.status === 'Available').length,
    0
  );

  const featured = books[0];
  const featuredBooked = featured
    ? featured.slots.filter((slot) => slot.status === 'Booked').length
    : 0;
  const featuredTotal = featured ? featured.slots.length : 0;
  const featuredOpen = featuredTotal - featuredBooked;
  const featuredProgress = featuredTotal
    ? Math.round((featuredBooked / featuredTotal) * 100)
    : 0;

  const leftBook = books[1];
  const rightBook = books[2];

  const stats = [
    { value: `${totalBooks}`, label: 'Active Edited Volumes' },
    { value: `${openSlots}`, label: 'Chapter Slots Open' },
    { value: '₹1,000', label: 'Per Approved Chapter' },
    { value: '48 hr', label: 'Editorial Screening' },
  ];

  return (
    <section id="home" className="rn-hero-section">
      <div className="shell py-10 sm:py-14 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-18">
        {/* Left Column: Brand Value Proposition */}
        <div className="animate-rise lg:col-span-6 xl:col-span-7">
          <span className="eyebrow">
            ISSN &amp; ISBN Registered Independent Press
          </span>

          <h1 className="display-xl mt-4 text-ink-950">
            Publish Peer-Reviewed{' '}
            <span className="italic text-brass-700">Chapters in Print.</span>
          </h1>

          <p className="lede mt-5 max-w-xl">
            Open to{' '}
            <strong className="font-semibold text-ink-950">
              PG Students, Ph.D. Scholars, and Faculty
            </strong>{' '}
            across Arts, Humanities, Commerce, Science, and Technology. Choose a
            chapter slot in {totalBooks} edited books and pay only after
            editorial acceptance.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onNavigateVolumes}
              className="btn btn-primary btn-lg w-full sm:w-auto"
            >
              Browse Open Volumes
              <ArrowRight className="h-4 w-4 text-brass-300" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenUpload}
              className="btn btn-secondary btn-lg w-full sm:w-auto"
            >
              <Upload className="h-4 w-4 text-brass-700" aria-hidden="true" />
              Submit Manuscript
            </button>
          </div>

          <ul className="mt-6 flex flex-col gap-2 text-[13px] font-medium text-ink-700 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {[
              'Pay ₹1,000 only after approval',
              'Official ISBN & certificate',
              'Co-author & editor roles open',
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-moss-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Clean Hairline Spec Grid */}
          <dl className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-xl border border-sand-200 bg-paper p-3.5 shadow-2xs"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-2xl leading-none font-semibold tracking-[-0.02em] text-ink-950">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[11.5px] leading-snug font-medium text-ink-500">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Structured Exhibition Showcase (Zero Overlapping Text) */}
        <div
          className="animate-rise mt-10 lg:col-span-6 lg:mt-0 xl:col-span-5"
          style={{ animationDelay: '100ms' }}
        >
          <div className="rn-hero-showcase mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl text-sand-100">
            {/* Upper Gallery Band */}
            <div className="rn-hero-gallery px-5 pt-7 pb-6 sm:px-7">
              <div className="mb-5 flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] text-brass-300 uppercase">
                <span>2026–27 Edited Series</span>
                <span>12 Chapters / Volume</span>
              </div>

              {/* Clean 3-Book Shelf Composition */}
              <div className="mx-auto flex max-w-[360px] items-end justify-center gap-3 sm:gap-4">
                {leftBook && (
                  <div className="w-[29%] shrink-0 overflow-hidden rounded-r-md rounded-l-xs opacity-90 shadow-book ring-1 ring-white/15">
                    <img
                      src={leftBook.cover}
                      alt={leftBook.title}
                      width="640"
                      height="853"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                )}

                {featured && (
                  <div className="z-10 w-[38%] shrink-0 -translate-y-1.5 overflow-hidden rounded-r-md rounded-l-xs shadow-book ring-1 ring-brass-300/40">
                    <img
                      src={featured.cover}
                      alt={featured.title}
                      width="640"
                      height="853"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                )}

                {rightBook && (
                  <div className="w-[29%] shrink-0 overflow-hidden rounded-r-md rounded-l-xs opacity-90 shadow-book ring-1 ring-white/15">
                    <img
                      src={rightBook.cover}
                      alt={rightBook.title}
                      width="640"
                      height="853"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="rn-hero-shelf-rule mx-auto mt-1 w-full max-w-[360px]" />
            </div>

            {/* Dedicated Featured Volume Status Strip */}
            {featured && (
              <div className="border-b border-white/10 bg-[#141e33] px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-brass-300 uppercase">
                    Featured · {featured.volumeCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-700/30 px-2.5 py-0.5 text-[11px] font-semibold text-moss-100 ring-1 ring-moss-200/25">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {featuredOpen} of {featuredTotal} slots open
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-1 font-serif text-[16px] font-semibold text-white">
                  {featured.title}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <div
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
                    role="progressbar"
                    aria-label={`${featuredBooked} of ${featuredTotal} slots reserved`}
                    aria-valuemin={0}
                    aria-valuemax={featuredTotal}
                    aria-valuenow={featuredBooked}
                  >
                    <div
                      className="h-full rounded-full bg-brass-400 transition-[width] duration-500"
                      style={{ width: `${featuredProgress}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-sand-300">
                    {featuredBooked}/{featuredTotal} reserved
                  </span>
                </div>
              </div>
            )}

            {/* Dedicated Official Brochure Bar */}
            <button
              type="button"
              onClick={onOpenPoster}
              className="group flex w-full items-center justify-between gap-3 bg-[#090e1a] px-5 py-3.5 text-left transition-colors hover:bg-[#1e293b] sm:px-6"
              aria-label="Open the official 2026–27 call for chapters brochure"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src="/brand/call-brochure-thumb.jpg"
                  alt=""
                  width="48"
                  height="72"
                  className="h-12 w-9 shrink-0 rounded border border-white/15 object-cover object-top"
                />
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-wider text-brass-300 uppercase">
                    Official Call Brochure
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] font-medium text-sand-100">
                    Inspect full guidelines &amp; fee poster
                  </span>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors group-hover:border-brass-300/50 group-hover:bg-white/15">
                <Maximize2 className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
                View
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
