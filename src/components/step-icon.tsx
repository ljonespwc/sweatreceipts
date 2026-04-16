export default function StepIcon({
  step,
  className = "",
}: {
  step: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex ${className}`}>
      {/* Circle background */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
        >
          {step === 1 && <ClipboardIcon />}
          {step === 2 && <CardsIcon />}
          {step === 3 && <ShareIcon />}
        </svg>
      </div>
      {/* Number badge */}
      <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
        {step}
      </span>
    </div>
  );
}

function ClipboardIcon() {
  return (
    <>
      <rect x="8" y="4" width="16" height="24" rx="2" />
      <path d="M12 4V2h8v2" />
      <path d="M12 14l3 3 5-6" />
    </>
  );
}

function CardsIcon() {
  return (
    <>
      <rect x="4" y="8" width="14" height="18" rx="2" />
      <rect x="10" y="4" width="14" height="18" rx="2" />
      <path d="M14 10h6M14 14h4" />
    </>
  );
}

function ShareIcon() {
  return (
    <>
      <path d="M4 16v8a2 2 0 002 2h20a2 2 0 002-2v-8" />
      <path d="M16 4v16" />
      <path d="M10 10l6-6 6 6" />
    </>
  );
}
