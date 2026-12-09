import {
  Award,
  BookCheck,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Upload,
  UserCheck,
} from 'lucide-react';

export default function AuthorGuidelinesSection({ onOpenUpload }) {
  const specs = [
    { label: 'Abstract', value: '150 – 250 Words (with 4–6 Keywords)' },
    {
      label: 'Full Chapter Length',
      value: '3,000 – 4,000 Words (MS Word .doc / .docx or .pdf)',
    },
    {
      label: 'Citation Style',
      value: 'MLA 9th Edition / APA 7th / IEEE (as specified per book)',
    },
    {
      label: 'Originality Policy',
      value: 'Unpublished original work only (strict plagiarism screening)',
    },
  ];

  const benefits = [
    'Official ISBN Number assigned by Readers Nest Publication',
    'Certificate of Publication issued to primary author & co-author',
    'Author name, designation & college printed inside the volume',
    'Editorial & peer-review confirmation before any fee is collected',
  ];

  return (
    <section
      id="guidelines"
      className="border-b border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-700 uppercase">
              <FileText className="h-3.5 w-3.5" />
              Author Guidelines &amp; Fee Structure
            </span>
            <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Manuscript Format, Benefits &amp; Publication Fee
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              First preference is given to PG Students and Research Scholars.
              Faculty members may also apply for editorial board positions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenUpload()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <Upload className="h-4 w-4 text-amber-400" />
            Upload Manuscript
          </button>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {/* Manuscript Specs */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div className="flex items-center gap-2.5">
              <BookCheck className="h-5 w-5 text-amber-600" />
              <h3 className="font-serif text-lg font-bold text-slate-900">
                Submission Requirements
              </h3>
            </div>
            <dl className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
              {specs.map((row) => (
                <div key={row.label} className="py-3">
                  <dt className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-900">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Benefits & Editorial Roles */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-amber-600" />
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  What Every Author Receives
                </h3>
              </div>
              <ul className="mt-4 space-y-3 border-t border-slate-200 pt-4">
                {benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase">
                <UserCheck className="h-4 w-4 text-amber-700" />
                Editorial Positions Available
              </div>
              <p className="mt-1 text-xs leading-relaxed text-amber-900/90">
                Co-Editor, Associate Editor, and Academic Reviewer applications
                can be selected directly inside the chapter submission form.
              </p>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-900 bg-[#0F172A] p-6 text-white">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-amber-400 uppercase">
                  Chapter Contribution
                </span>
                <span className="rounded bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                  Pay Only After Approval
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-bold text-white">
                  ₹1,000
                </span>
                <span className="text-sm text-slate-300">per chapter</span>
              </div>

              <div className="mt-5 space-y-2.5 rounded-lg border border-slate-800 bg-slate-800/70 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Single Author</span>
                  <span className="font-bold text-white">₹1,000</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700 pt-2.5">
                  <span className="text-slate-300">
                    With Co-Author (+₹1,000)
                  </span>
                  <span className="font-bold text-amber-400">₹2,000</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-xs text-emerald-200 ring-1 ring-emerald-500/25">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                No payment is collected at submission. Once the Editorial Board
                approves your chapter, a secure payment link is sent to your
                email.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
