import { ArrowRight, Compass, Target } from 'lucide-react';
import './VisionMissionSection.css';

export default function VisionMissionSection({ onNavigateAbout }) {
  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-title"
      className="vision-mission-section py-10 sm:py-14"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Our Vision &amp; Mission</span>
            <h2
              id="vision-mission-title"
              className="display-md mt-2 text-ink-950"
            >
              Why scholars publish with Readers Nest
            </h2>
          </div>

          <button
            type="button"
            onClick={onNavigateAbout}
            className="btn btn-secondary btn-sm self-start sm:self-auto"
          >
            About the Press
            <ArrowRight className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Our Vision */}
          <article className="vm-card">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-brass-700 uppercase">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Our Vision
              </span>
              <h3 className="mt-2.5 font-serif text-xl font-semibold text-ink-950">
                Simple, affordable ISBN publishing for academic authors.
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-600">
                We help PG students, Ph.D. scholars, and college faculty publish
                peer-reviewed book chapters across disciplines without high
                publishing costs.
              </p>
            </div>
          </article>

          {/* Our Mission */}
          <article className="vm-card vm-card--navy">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-brass-300 uppercase">
                <Target className="h-4 w-4" aria-hidden="true" />
                Our Mission
              </span>
              <h3 className="mt-2.5 font-serif text-xl font-semibold text-white">
                48-hour screening, ISBN indexing &amp; print credit.
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-sand-200">
                Screen manuscripts quickly, collect the ₹1,000 fee only after
                approval, and provide printed chapter credit with official
                publication certificates.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
