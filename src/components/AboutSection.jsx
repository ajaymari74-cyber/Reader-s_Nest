import {
  BookMarked,
  Building2,
  Compass,
  Mail,
  MessageCircle,
  Phone,
  Target,
} from 'lucide-react';
import './AboutSection.css';

export default function AboutSection({ volumeCount, openSlots }) {
  const pillars = [
    {
      icon: BookMarked,
      tag: 'Publishing House',
      title: 'About Readers Nest Publication',
      description:
        'An independent academic book publisher serving Arts & Science colleges, engineering institutes, and university departments with ISBN-registered edited books.',
    },
    {
      icon: Compass,
      tag: 'Our Vision',
      title: 'Accessible ISBN Book Publishing',
      description:
        'To make peer-reviewed book chapter publishing simple and affordable for PG students, Ph.D. scholars, and teaching faculty.',
    },
    {
      icon: Target,
      tag: 'Our Mission',
      title: 'Fast Review & Proper Attribution',
      description:
        'To complete initial editorial screening within 48 hours, verify originality, and deliver ISBN records and publication certificates on time.',
    },
  ];

  return (
    <section
      id="about"
      className="rn-about-section py-14 sm:py-20"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="eyebrow">About the Press</span>
            <h2 className="display-lg mt-2.5 max-w-2xl text-ink-950">
              Academic book publishing with clear timelines.
            </h2>
            <p className="lede mt-3.5 max-w-xl">
              Readers Nest Publication publishes edited volumes with ISBN
              registration for college faculty and research scholars.
            </p>

            <div className="mt-8 border-t border-sand-200">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="grid grid-cols-[auto_1fr] gap-4 border-b border-sand-200 py-5 sm:gap-5"
                  >
                    <div className="icon-tile">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.12em] text-brass-700 uppercase">
                        {pillar.tag}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-ink-950">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-ink-600">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rn-about-desk-card overflow-hidden rounded-2xl text-sand-100">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-brass-300">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
                    Editorial Desk
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl leading-tight font-semibold text-white">
                  Contact our editorial &amp; ISBN desk.
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-sand-200">
                  For edited volume proposals, department bulk submissions, or
                  manuscript status updates, contact our desk directly.
                </p>

                <div className="mt-6 space-y-2.5">
                  <a
                    href="mailto:info@readersnestpublication.in"
                    className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-colors hover:border-brass-300/50 hover:bg-white/[0.08]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-brass-300"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-[10.5px] font-bold tracking-wider text-sand-300 uppercase">
                        Email the Desk
                      </span>
                      <span className="mt-0.5 block truncate text-[13.5px] font-medium text-white">
                        info@readersnestpublication.in
                      </span>
                    </span>
                  </a>

                  <a
                    href="tel:+919626660242"
                    className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-colors hover:border-brass-300/50 hover:bg-white/[0.08]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-brass-300"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-[10.5px] font-bold tracking-wider text-sand-300 uppercase">
                        Call or WhatsApp
                      </span>
                      <span className="mt-0.5 block text-[13.5px] font-medium text-white">
                        +91 96266 60242
                      </span>
                    </span>
                  </a>
                </div>

                <a
                  href="https://wa.me/919626660242"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-moss-600/40 bg-moss-700/25 px-3.5 py-2 text-[12px] font-semibold text-moss-100 transition-colors hover:bg-moss-700/40"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Support Active
                </a>

                <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                  <div>
                    <dt className="text-[10.5px] font-semibold tracking-wider text-sand-300 uppercase">
                      Volumes
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-white">
                      {volumeCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] font-semibold tracking-wider text-sand-300 uppercase">
                      Open Slots
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-white">
                      {openSlots}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] font-semibold tracking-wider text-sand-300 uppercase">
                      Per Book
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-white">
                      12
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-white/10 bg-[#081020] px-6 py-3.5 text-[11.5px] text-sand-300 sm:px-8">
                ISSN &amp; ISBN Registered Independent Academic Publisher
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
