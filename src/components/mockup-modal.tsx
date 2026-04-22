"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ModalSize = "default" | "wide";

const sizeClasses: Record<ModalSize, string> = {
  default: "max-w-4xl",
  wide: "max-w-7xl",
};

export default function MockupModal({
  isOpen,
  onClose,
  size = "default",
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  size?: ModalSize;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="modal-backdrop fixed inset-0 m-0 h-dvh max-h-dvh w-dvw max-w-dvw bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center"
    >
      <div
        className={`modal-content mx-4 max-h-[90dvh] w-full overflow-y-auto overscroll-contain rounded-2xl bg-white p-6 lg:mx-0 lg:p-8 ${sizeClasses[size]}`}
      >
        {/* Close button */}
        <div className="mb-4 flex justify-end">
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-black/5 hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-text/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
