import {
  Mail,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { useState } from 'react';

export default function Navbar({
  pendingCount,
  searchQuery,
  onSearchChange,
  onOpenUpload,
  onOpenAdmin,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Call for Chapters', href: '#catalog' },
    { label: 'Guidelines', href: '#guidelines' },
    { label: 'About', href: '#about' },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Top Publisher Utility Bar */}
      <div className="border-b border-slate-800 bg-[#0F172A] text-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <p className="truncate font-medium">
            ISSN &amp; ISBN Registered Independent Publication •{' '}
            <span className="text-amber-400">
              ₹1,000 / Chapter (Pay After Approval)
            </span>
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              href="mailto:info@readersnestpublication.in"
              className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
            >
              <Mail className="h-3 w-3 text-amber-400" />
              info@readersnestpublication.in
            </a>
            <a
              href="tel:+919626660242"
              className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3 text-amber-400" />
              +91 96266 60242
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <div className="h-10 w-10 overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5 shadow-xs sm:h-11 sm:w-11">
            <img
              src="/Reader's_Nest_logo.jpeg"
              alt="Readers Nest Publication Logo"
              className="h-full w-full rounded-md object-cover"
            />
          </div>
          <div className="text-left leading-tight">
            <span className="block font-serif text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Readers Nest Publication
            </span>
            <span className="block text-[10px] font-medium tracking-wide text-slate-500 sm:text-[11px]">
              Independent Academic &amp; Book Publishing
            </span>
          </div>
        </a>

        {/* Storefront Search Bar (Desktop & Tablet) */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden max-w-sm flex-1 md:flex lg:max-w-md"
        >
          <div className="relative flex w-full items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search edited books, subjects, or editors..."
              className="w-full rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-slate-900 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-lg border border-slate-900 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Search
            </button>
          </div>
        </form>

        {/* Links + Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:inline-flex"
          >
            <ShieldCheck className="h-4 w-4 text-amber-600" />
            <span>Editorial Portal</span>
            {pendingCount > 0 && (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-600 px-1 text-[10px] font-bold text-white">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenUpload()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-amber-700 sm:px-4 sm:text-sm"
          >
            <Upload className="h-4 w-4" />
            <span className="hidden sm:inline">Submit Chapter</span>
            <span className="sm:hidden">Submit</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar (Visible < md) */}
      <div className="border-t border-slate-100 px-4 py-2 md:hidden">
        <form onSubmit={handleSearchSubmit} className="relative flex w-full">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search books, subjects, or editors..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pr-16 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="absolute top-1 right-1 bottom-1 rounded-md bg-slate-900 px-3 text-xs font-semibold text-white"
          >
            Go
          </button>
        </form>
      </div>

      {/* Mobile / Tablet Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg xl:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="mt-1 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                Editorial Portal (Admin)
              </span>
              {pendingCount > 0 && (
                <span className="rounded-full bg-amber-600 px-2 py-0.5 text-xs font-bold text-white">
                  {pendingCount} Pending
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
