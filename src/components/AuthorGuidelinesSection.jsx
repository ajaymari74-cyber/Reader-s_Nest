import {
  Award,
  BookCheck,
  CheckCircle2,
  FileText,
  IndianRupee,
  ShieldCheck,
  Upload,
  UserCheck,
} from 'lucide-react';
import './AuthorGuidelinesSection.css';

export default function AuthorGuidelinesSection({ onOpenUpload }) {
  const specs = [
    { label: 'Abstract', value: '150 – 250 words, with 4–6 keywords' },
    {
      label: 'Full Chapter',
      value: '3,000 – 4,000 words (MS Word .doc/.docx or PDF)',
    },
    {
      label: 'Citation Style',
      value: 'MLA 9th edition / APA 7th / IEEE, as specified per volume',
    },
    {
      label: 'Originality',
      value: 'Unpublished original work only — strict plagiarism screening',
    },
  ];

  const benefits = [
    'Official ISBN number assigned by Readers Nest Publication',
    'Certificate of Publication for primary author and co-author',
    'Author name, designation, and college printed inside the volume',
    'Editorial screening confirmation before any fee is collected',
  ];

  return (
    <section
      id="guidelines"
      className="rn-guidelines-section py-14 sm:py-20"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">For Authors</span>
            <h2 className="display-lg mt-2.5 text-ink-950">
              Manuscript standards, benefits &amp; publication fee.
            </h2>
            <p className="lede mt-3">
              First preference is given to PG students and research scholars.
              Faculty members may also apply for editorial board positions.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenUpload}
            className="btn btn-primary btn-lg w-full shrink-0 sm:w-auto"
          >
            <Upload className="h-4 w-4 text-brass-300" aria-hidden="true" />
            Upload Your Manuscript
          </button>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="rn-guidelines-card p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="icon-tile">
                  <BookCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.12em] text-brass-700 uppercase">
                    Format &amp; Scope
                  </span>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold text-ink-950">
                    Submission requirements
                  </h3>
                </div>
              </div>

              <dl className="mt-5 divide-y divide-sand-200 border-t border-sand-200">
                {specs.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:items-baseline sm:gap-6"
                  >
                    <dt className="text-[11px] font-bold tracking-[0.08em] text-ink-500 uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-[14px] leading-6 font-medium text-ink-950">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rn-guidelines-card p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="icon-tile">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.12em] text-brass-700 uppercase">
                    Author Entitlements
                  </span>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold text-ink-950">
                    What every contributor receives
                  </h3>
                </div>
              </div>

              <ul className="mt-5 grid gap-3 border-t border-sand-200 pt-5 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[13.5px] leading-5 text-ink-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-moss-600"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rn-fee-card flex h-full flex-col justify-between p-6 text-sand-100 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
                    Chapter Contribution
                  </span>
                  <span className="rounded-md border border-white/15 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-sand-100">
                    Pay after approval
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-serif text-[42px] leading-none font-semibold tracking-[-0.025em] text-white">
                    ₹1,000
                  </span>
                  <span className="text-[13px] text-sand-300">per chapter</span>
                </div>

                <div className="mt-5 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04] px-4">
                  <div className="flex items-center justify-between py-3">
                    <span className="text-[13.5px] text-sand-200">
                      Single Author
                    </span>
                    <span className="inline-flex items-center text-[15px] font-bold text-white">
                      <IndianRupee
                        className="h-3.5 w-3.5 text-brass-300"
                        aria-hidden="true"
                      />
                      1,000
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-[13.5px] text-sand-200">
                      With Co-Author{' '}
                      <span className="text-sand-300">(+₹1,000)</span>
                    </span>
                    <span className="inline-flex items-center text-[15px] font-bold text-brass-300">
                      <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                      2,000
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-moss-600/35 bg-moss-700/20 p-3.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-moss-200"
                    aria-hidden="true"
                  />
                  <p className="text-[12.5px] leading-5 text-sand-100">
                    Zero payment is collected at upload. Once accepted by the
                    Editorial Board, a secure Razorpay link is sent to your
                    email.
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-brass-400/25 bg-brass-400/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-brass-300 uppercase">
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    Editorial Positions Available
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-5 text-sand-200">
                    Co-Editor, Associate Editor, and Academic Reviewer
                    applications can be selected inside the chapter submission
                    form.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onOpenUpload}
                  className="btn btn-accent w-full"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  Submit Your Chapter
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11.5px] text-sand-300">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  DOC, DOCX, or PDF · 3,000–4,000 words
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
