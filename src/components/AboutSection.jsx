import {
  BookMarked,
  Building2,
  Compass,
  Mail,
  MessageCircle,
  Phone,
  Target,
} from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: BookMarked,
      tag: 'Publishing House',
      title: 'About Readers Nest Publication',
      description:
        'An independent academic book publisher serving Arts & Science colleges, engineering institutions, and university departments with structured edited volumes and ISBN registration.',
    },
    {
      icon: Compass,
      tag: 'Our Vision',
      title: 'Accessible Scholarly Publishing',
      description:
        'To give postgraduate students, doctoral scholars, and teaching faculty a credible, affordable, and transparent platform to publish peer-reviewed book chapters.',
    },
    {
      icon: Target,
      tag: 'Our Mission',
      title: 'Timely Review & Print Quality',
      description:
        'To maintain clear editorial timelines, strict originality checks, proper citation formatting, and prompt issuance of ISBN records and publication certificates.',
    },
  ];

  return (
    <section id="about" className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-amber-700 uppercase">
            About the Publisher
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Credible Academic Publishing Without Hidden Delays
          </h2>
        </div>

        {/* 3-Column Clean Editorial Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-slate-300 hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900">
                    <Icon className="h-5 w-5 text-amber-600" />
                  </div>
                  <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Official Contact & Editorial Office Strip */}
        <div className="mt-8 rounded-xl border border-slate-800 bg-[#0F172A] p-5 text-white sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white sm:text-base">
                  Editorial &amp; ISBN Processing Desk
                </h3>
                <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
                  For volume proposals, bulk college submissions, or chapter
                  status queries, contact our desk directly.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="mailto:info@readersnestpublication.in"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-amber-400 sm:text-sm"
              >
                <Mail className="h-4 w-4 text-amber-400" />
                info@readersnestpublication.in
              </a>

              <a
                href="tel:+919626660242"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-amber-400 sm:text-sm"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                +91 96266 60242
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/20 px-3 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
