const WORDS_PER_MINUTE = 225;

export function calculateReadingTime(markdownContent: string): number {
  const plainText = markdownContent
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "")
    .replace(/#{1,6}\s/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "")
    .replace(/[*_~]/g, "")
    .replace(/^>\s/gm, "")
    .replace(/^-\s/gm, "")
    .replace(/^\d+\.\s/gm, "");

  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}
