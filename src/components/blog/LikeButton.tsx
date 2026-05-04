"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const MAX_LIKES_PER_ARTICLE = 50;

export default function LikeButton({
  articleId,
  initialLikes,
  label = "Likes",
}: {
  articleId: string;
  initialLikes: number;
  label?: string;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [userLikes, setUserLikes] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(`article_likes_${articleId}`);
    if (stored) setUserLikes(Number.parseInt(stored, 10) || 0);
  }, [articleId]);

  async function handleLike() {
    if (isLoading || userLikes >= MAX_LIKES_PER_ARTICLE) return;

    setIsLoading(true);
    setIsAnimating(true);

    try {
      const response = await fetch(`/api/articles/${articleId}/like`, {
        method: "POST",
      });

      if (response.ok) {
        const data = (await response.json()) as { likes: number };
        const nextUserLikes = userLikes + 1;
        setLikes(data.likes);
        setUserLikes(nextUserLikes);
        localStorage.setItem(
          `article_likes_${articleId}`,
          String(nextUserLikes)
        );
      }
    } finally {
      setIsLoading(false);
      window.setTimeout(() => setIsAnimating(false), 250);
    }
  }

  const maxed = userLikes >= MAX_LIKES_PER_ARTICLE;

  return (
    <button
      type="button"
      onClick={handleLike}
      disabled={maxed || isLoading}
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-text transition-all hover:border-primary/40 hover:bg-primary-light/70 disabled:cursor-not-allowed disabled:opacity-60 ${
        isAnimating ? "scale-105" : ""
      }`}
      title={maxed ? "Maximum likes reached" : "Like this article"}
    >
      <Heart className="h-4 w-4 fill-primary text-primary" />
      <span>
        {likes} {label}
      </span>
    </button>
  );
}
