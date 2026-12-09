import { ArrowRight, Clock3, ShieldCheck, Upload } from 'lucide-react';
import './ProcessSection.css';

const STEPS = [
  {
    number: '01',
    title: 'Choose a volume',
    description:
      'Browse the 10 open 2026–27 edited volumes and select an available chapter slot aligned with your research discipline.',
  },
  {
    number: '02',
    title: 'Reserve & submit',
    description:
      'Upload your manuscript (.doc, .docx, or .pdf) along with author details. Zero fee is collected at submission.',
  },
  {
    number: '03',
    title: 'Editorial screening',
    description:
      'Our editorial board verifies originality, scope, and citation formatting — typically within 48 hours.',
  },
  {
    number: '04',
    title: 'Publish & receive',
    description:
      'After acceptance, complete the ₹1,000 contribution via Razorpay to receive ISBN attribution and your Certificate of Publication.',
  },
];

export default function ProcessSection({ onOpenUpload }) {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="rn-process-section py-14 sm:py-20"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Publication Workflow</span>
            <h2 id="process-title" className="display-lg mt-2.5 text-ink-950">
              From manuscript submission to ISBN print.
            </h2>
            <p className="lede mt-3 max-w-xl">
              A transparent, four-stage editorial workflow designed for academic
              authors. You retain full visibility and pay only after acceptance.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenUpload}
            className="btn btn-primary btn-lg w-full shrink-0 sm:w-auto"
          >
            <Upload className="h-4 w-4 text-brass-300" aria-hidden="true" />
            Start Your Submission
          </button>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="rn-process-card flex flex-col justify-between p-6"
            >
              <div>
                <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-brass-50 px-2.5 font-mono text-xs font-bold text-brass-700 ring-1 ring-brass-200">
                  {step.number}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-ink-900/15 bg-ink-950 px-5 py-4 text-sand-100 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium">
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-brass-300" aria-hidden="true" />
              48-hour editorial screening
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-moss-200" aria-hidden="true" />
              No payment before acceptance
            </span>
          </div>
          <a
            href="#guidelines"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-brass-300 transition-colors hover:text-brass-200"
          >
            Review submission guidelines
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
