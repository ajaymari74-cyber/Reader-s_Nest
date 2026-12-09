import { ChevronRight } from 'lucide-react';
import AuthorGuidelinesSection from '../components/AuthorGuidelinesSection';
import ProcessSection from '../components/ProcessSection';
import './GuidelinesPage.css';

export default function GuidelinesPage({ onNavigate, onOpenUpload }) {
  return (
    <div className="rn-guidelines-page">
      <div className="page-header-banner">
        <div className="shell">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12px] font-medium text-sand-300"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-sand-400" aria-hidden="true" />
            <span className="text-brass-300">Guidelines &amp; Process</span>
          </nav>

          <div className="mt-4 max-w-2xl">
            <h1 className="display-lg text-white">
              Author Guidelines, Workflow &amp; Publication Fee
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-sand-200">
              Everything contributors need to format a chapter manuscript,
              understand our 48-hour screening process, and review post-approval
              fees.
            </p>
          </div>
        </div>
      </div>

      <ProcessSection onOpenUpload={() => onOpenUpload()} />

      <AuthorGuidelinesSection onOpenUpload={() => onOpenUpload()} />
    </div>
  );
}
