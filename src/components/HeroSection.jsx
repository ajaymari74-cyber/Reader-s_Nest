import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  IndianRupee,
  Maximize2,
  Upload,
} from 'lucide-react';

export default function HeroSection({
  totalBooks,
  onOpenUpload,
  onOpenPoster,
}) {
  const highlights = [
    {
      icon: BookOpen,
      value: `${totalBooks} Volumes`,
      label: 'Open for Chapters',
    },
    {
      icon: IndianRupee,
      value: '₹1,000',
      label: 'Per Approved Chapter',
    },
    {
      icon: Clock,
      value: '48 Hours',
      label: 'Editorial Screening',
    },
    {
      icon: Award,
      value: 'ISBN + Cert',
      label: 'Printed Attribution',
    },
  ];

  return (
    <section
      id="home"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clear Value Proposition & Storefront Trust */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold tracking-wide text-amber-900">
              <span className="h-2 w-2 rounded-full bg-amber-600" />
              ISSN &amp; ISBN Registered Independent Publication
            </div>

            <h1 className="mt-4 font-serif text-3xl leading-[1.15] font-bold tracking-tight text-slate-900 sm:text-5xl">
              Publish Peer-Reviewed Book Chapters in{' '}
              <span className="text-amber-700">ISBN Edited Volumes</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Inviting original scholarly manuscripts from{' '}
              <strong className="font-semibold text-slate-900">
                PG Students, Ph.D. Research Scholars, and Faculty
              </strong>{' '}
              across Arts, Literature, Commerce, Science, and Technology.
              Reserve an open chapter slot online with zero upfront payment.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 sm:text-base"
              >
                <span>Browse 10 Edited Volumes</span>
                <ArrowRight className="h-4 w-4 text-amber-400" />
              </a>

              <button
                type="button"
                onClick={() => onOpenUpload()}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:text-base"
              >
                <Upload className="h-4 w-4 text-amber-600" />
                <span>Submit Manuscript</span>
              </button>
            </div>

            {/* Key Publication Assurances */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" />
                Pay ₹1,000 only after editorial acceptance
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" />
                Co-Author option available (+₹1,000)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" />
                Co-Editor &amp; Reviewer roles open
              </span>
            </div>

            {/* Crisp Storefront Spec Bar */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-center gap-2 text-slate-900">
                      <Icon className="h-4 w-4 text-amber-600" />
                      <span className="font-serif text-base font-bold sm:text-lg">
                        {item.value}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Official Call Poster */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-sm sm:p-4">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <span className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                  Official Call Brochure
                </span>
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                  10 Chapters / Book
                </span>
              </div>

              <div
                onClick={onOpenPoster}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenPoster();
                  }
                }}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <img
                  src="/Sample_adverteshmentBanner.jpeg"
                  alt="Readers Nest Publication Official Call for Book Chapters Poster"
                  className="max-h-[450px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <div className="border-t border-slate-200 bg-white px-4 py-2.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600">
                    Literature, Identity &amp; Resistance + 9 more volumes
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Enlarge
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
