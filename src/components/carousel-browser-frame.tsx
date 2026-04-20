import type { ReactNode } from "react";

/* ============================================
   CAROUSEL BROWSER FRAME
   --------------------------------------------
   Wraps a hosted-page mockup (Case Study Page or
   Wall of Love) in simulated Mac-style browser
   chrome. Shows the coach's own domain in a
   locked URL bar, reinforcing the "this lives on
   your site" story for the hosted asset.
   ============================================ */

export default function CarouselBrowserFrame({
  url,
  faviconText,
  children,
}: {
  url: string;
  faviconText: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Browser frame — rounded container with chrome top, page below */}
      <div className="w-full overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_24px_80px_oklch(30%_0.02_240/0.12)]">
        {/* Chrome — sticky so it stays visible while the page scrolls inside
            the modal. z-index keeps it above page content during scroll. */}
        <div className="sticky top-0 z-10 border-b border-black/10 bg-[oklch(96%_0.003_260)]">
          <div className="flex items-center gap-3 px-4 py-2.5">
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>

            {/* Tab — favicon chip + title */}
            <div className="hidden items-center gap-2 rounded-t-md border border-black/10 border-b-0 bg-white px-3 py-1.5 sm:flex">
              <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-text text-[9px] font-bold text-white">
                {faviconText}
              </span>
              <span className="text-xs text-text-muted">
                {/* Readable portion of the URL as a tab title */}
                {urlToTabTitle(url)}
              </span>
            </div>

            {/* URL bar */}
            <div className="flex flex-1 items-center gap-2 rounded-md bg-white px-3 py-1.5 ring-1 ring-black/10">
              {/* Lock icon */}
              <svg
                width="11"
                height="11"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-text-muted"
              >
                <rect x="3" y="7" width="10" height="7" rx="1.2" />
                <path d="M5.5 7V4.5a2.5 2.5 0 015 0V7" />
              </svg>
              <span className="truncate text-[12px] text-text">{url}</span>
            </div>
          </div>
        </div>

        {/* Page viewport — consumer (hosted-page component) scrolls inside here */}
        <div className="bg-white">{children}</div>
      </div>

      {/* Caption under frame — doubles as retention-story explainer */}
      <p className="text-xs text-text-muted">
        Embedded on your domain via SweatReceipts
      </p>
    </div>
  );
}

/** Strip the path off the URL to produce a short tab title. */
function urlToTabTitle(url: string): string {
  const slash = url.indexOf("/");
  return slash === -1 ? url : url.slice(0, slash);
}
