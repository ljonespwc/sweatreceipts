"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ArchiveRequestButton({ requestId }: { requestId: string }) {
  const router = useRouter();
  const [isArchiving, setIsArchiving] = useState(false);

  async function archiveRequest() {
    const ok = window.confirm(
      "Archive this request? The client link will stop working."
    );

    if (!ok) return;

    setIsArchiving(true);

    try {
      const response = await fetch(
        `/api/coach/testimonial-requests/${requestId}/archive`,
        { method: "POST" }
      );

      if (!response.ok) {
        window.alert("Could not archive this request. Please try again.");
        return;
      }

      router.refresh();
    } finally {
      setIsArchiving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={archiveRequest}
      disabled={isArchiving}
      className="font-semibold text-text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isArchiving ? "Archiving..." : "Archive"}
    </button>
  );
}
