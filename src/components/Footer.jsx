import {
  ArrowUpRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import './Footer.css';

const EXPLORE_LINKS = [
  { label: 'Home', page: 'home', href: '#/' },
  { label: 'Call for Book Chapters', page: 'volumes', href: '#/volumes' },
  { label: 'Author Guidelines', page: 'guidelines', href: '#/guidelines' },
  { label: 'About & Vision', page: 'about', href: '#/about' },
];

export default function Footer({
  onNavigate,
  onOpenUpload,
  onOpenWriterPortal,
  onOpenOwnerPortal,
  onOpenPoster,
}) {
  return (
    <footer className="rn-footer">
      <div className="shell pt-10 pb-8 sm:pt-16 sm:pb-10">
        {/* Top Typographic Brand Masthead */}
        <div className="rn-footer-masthead flex flex-col justify-between gap-6 p-5 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-200 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                2026–27 Series · Open
              </span>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-brass-300 uppercase">
                Read · Study · Work · Create
              </span>
            </div>

            <a
              href="#/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('home');
              }}
              className="rn-footer-wordmark mt-3.5 block text-2xl font-semibold text-white transition-opacity hover:opacity-90 sm:text-4xl"
            >
              Readers Nest{' '}
              <span className="italic text-brass-300">Publication</span>
            </a>

            <p className="mt-2.5 text-[13.5px] leading-relaxed text-sand-200 sm:text-[14px]">
              Academic book publisher producing ISBN-registered edited volumes
              for college faculty, Ph.D. scholars, and postgraduate students.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap lg:shrink-0">
            <button
              type="button"
              onClick={() => onOpenUpload()}
              className="btn btn-accent h-11 w-full rounded-full px-6 text-[13.5px] sm:w-auto"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Submit Chapter
            </button>
            <button
              type="button"
              onClick={onOpenWriterPortal}
              className="btn btn-outline-light h-11 w-full rounded-full px-5 text-[13.5px] sm:w-auto"
            >
              <BookOpenCheck
                className="h-4 w-4 text-brass-300"
                aria-hidden="true"
              />
              Writer Login
            </button>
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="btn btn-outline-light h-11 w-full rounded-full px-5 text-[13.5px] sm:w-auto"
            >
              <ShieldCheck
                className="h-4 w-4 text-brass-300"
                aria-hidden="true"
              />
              Owner Login
            </button>
          </div>
        </div>

        {/* Main Footer Content Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Contact Channels */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
              Editorial &amp; Author Desk
            </h3>
            <div className="mt-4 space-y-2.5">
              <a
                href="mailto:info@readersnestpublication.in"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-colors hover:border-brass-300/50 hover:bg-white/[0.08]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-brass-300"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-semibold tracking-wider text-sand-300 uppercase">
                      Email
                    </span>
                    <span className="block truncate text-[13px] font-medium text-white">
                      info@readersnestpublication.in
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-sand-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href="tel:+919626660242"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-colors hover:border-brass-300/50 hover:bg-white/[0.08]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-brass-300"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-wider text-sand-300 uppercase">
                      Phone / Helpline
                    </span>
                    <span className="block text-[13px] font-medium text-white">
                      +91 96266 60242
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-sand-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://wa.me/919626660242"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-[12.5px] font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp Support Desk
              </a>
            </div>
          </div>

          {/* Explore & Publish Side-by-Side on Mobile (2-col) and Aligned on Desktop */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-4 lg:gap-8">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.page}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(link.page);
                      }}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] text-sand-100 transition-colors hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="hidden h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:text-brass-300 sm:inline-block"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
                Publish
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenUpload()}
                    className="text-left text-[13.5px] text-sand-100 transition-colors hover:text-white"
                  >
                    Submit a Chapter
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPoster}
                    className="text-left text-[13.5px] text-sand-100 transition-colors hover:text-white"
                  >
                    Official Brochure
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('guidelines')}
                    className="text-left text-[13.5px] text-sand-100 transition-colors hover:text-white"
                  >
                    Fee Structure (₹1,000)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenWriterPortal}
                    className="inline-flex items-center gap-1.5 text-left text-[13.5px] text-sand-100 transition-colors hover:text-white"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-brass-300" aria-hidden="true" />
                    <span>Writer Tracking</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenOwnerPortal}
                    className="inline-flex items-center gap-1.5 text-left text-[13.5px] font-semibold text-brass-300 transition-colors hover:text-brass-200"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Owner Portal</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Publishing Standards Card */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
              ISBN &amp; Editorial Standards
            </h3>
            <div className="rn-footer-standards-card mt-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                  <BookOpen
                    className="h-4 w-4 text-brass-300"
                    aria-hidden="true"
                  />
                  Peer-Reviewed Volumes
                </span>
                <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-brass-300">
                  ISBN Applied
                </span>
              </div>

              <p className="mt-2.5 text-[12.5px] leading-relaxed text-sand-200">
                Every manuscript undergoes originality screening and editorial
                review prior to ISBN allocation. Certificates and printed author
                attributions are issued upon acceptance and fee settlement.
              </p>

              <div className="mt-4 flex flex-wrap gap-3 border-t border-white/12 pt-3.5 text-[11.5px] font-medium text-sand-100">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  No Upfront Fee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  48-Hr Screening
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Brand Wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 border-t border-white/10 pt-6 text-center"
        >
          <p className="rn-footer-ghost-brand">Readers Nest Publication</p>
        </div>

        {/* Cleanly Aligned Bottom Copyright Row */}
        <div className="mt-5 flex flex-col items-center gap-1.5 border-t border-white/12 pt-5 text-center text-[12px] text-sand-200 sm:flex-row sm:justify-between sm:text-left">
          <p>© 2026 Readers Nest Publication. All Rights Reserved.</p>
          <p className="text-sand-300">
            ISSN &amp; ISBN Registered Independent Academic Publisher
          </p>
        </div>
      </div>
    </footer>
  );
}
