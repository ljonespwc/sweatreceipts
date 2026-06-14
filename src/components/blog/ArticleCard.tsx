import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { ArticleWithLikes } from "@/types/blog";
import { formatReadingTime } from "@/lib/blog/reading-time";

export default function ArticleCard({ article }: { article: ArticleWithLikes }) {
  const publishDate = new Date(article.publish_date).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-border bg-bg shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
    >
      {article.featured_image_url ? (
        <div className="relative aspect-[1200/630] overflow-hidden bg-surface">
          <Image
            src={article.featured_image_url}
            alt={article.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="mesh-green flex aspect-[1200/630] items-center justify-center px-6">
          <span className="font-hand text-3xl font-bold text-primary">
            The Playbook
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-display text-2xl font-bold leading-tight text-text">
          {article.title}
        </h2>
        <p className="mt-3 line-clamp-3 text-base leading-relaxed text-text-muted">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <span>{publishDate}</span>
            {article.reading_time_minutes ? (
              <>
                <span aria-hidden="true">|</span>
                <span>{formatReadingTime(article.reading_time_minutes)}</span>
              </>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1 text-text">
            <Heart className="h-4 w-4 fill-primary text-primary" />
            {article.likes}
          </span>
        </div>
      </div>
    </Link>
  );
}
