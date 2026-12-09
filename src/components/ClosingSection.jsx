import {
  ArrowRight,
  CheckCircle2,
  Maximize2,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import './ClosingSection.css';

export default function ClosingSection({
  onOpenUpload,
  onOpenPoster,
  onNavigateVolumes,
  volumeCount,
  slotCount,
}) {
  const highlights = [
    'Limited to 12 Chapters per Edited Volume',
    'First Preference for PG Students & Research Scholars',
    '₹1,000 per Chapter (Co-Author +₹1,000)',
    'Co-Editor, Associate Editor & Reviewer Roles Open',
  ];

  return (
    <section
      aria-labelledby="closing-title"
      className="rn-closing-section py-14 text-sand-100 sm:py-20"
    >
      <div className="shell">
        <div className="rn-closing-banner grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="lg:col-span-7">
            <span className="eyebrow text-brass-300">
              2026–27 Call for Book Chapters
            </span>
            <h2
              id="closing-title"
              className="display-lg mt-3 max-w-xl text-white"
            >
              Submit your chapter to the 2026–27 series.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-sand-200">
              <strong className="text-white">{slotCount} chapter slots</strong>{' '}
              are open across {volumeCount} ISBN-registered edited books. Upload
              your manuscript now and pay the contribution fee only after
              approval.
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13px] font-medium text-sand-100"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brass-300"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onOpenUpload}
                className="btn btn-accent btn-lg w-full sm:w-auto"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Submit Your Manuscript
              </button>
              <button
                type="button"
                onClick={onNavigateVolumes}
                className="btn btn-outline-light btn-lg w-full sm:w-auto"
              >
                Browse Open Volumes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-sand-300">
              <ShieldCheck
                className="h-4 w-4 text-moss-200"
                aria-hidden="true"
              />
              Zero upfront fee — payment link is sent only after editorial approval.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[310px]">
              <button
                type="button"
                onClick={onOpenPoster}
                className="group block w-full overflow-hidden rounded-xl border border-white/15 bg-paper p-2 text-left shadow-book transition-transform duration-200 hover:-translate-y-1"
                aria-label="Open the official 2026–27 call for chapters brochure"
              >
                <img
                  src="/brand/call-brochure-thumb.jpg"
                  alt="Readers Nest Publication official call for book chapters brochure"
                  width="480"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-lg object-cover"
                />
                <span className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-ink-950 px-3.5 py-2.5 text-white">
                  <span>
                    <span className="block text-[11px] font-bold tracking-wider text-brass-300 uppercase">
                      Official Brochure
                    </span>
                    <span className="mt-0.5 block text-[12px] font-medium text-sand-100">
                      Click to enlarge full poster
                    </span>
                  </span>
                  <Maximize2
                    className="h-4 w-4 shrink-0 text-brass-300 transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
