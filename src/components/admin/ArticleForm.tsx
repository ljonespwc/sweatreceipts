"use client";

/* eslint-disable @next/next/no-img-element */

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Save, Upload, X } from "lucide-react";
import { calculateReadingTime } from "@/lib/blog/reading-time";
import { generateSlug } from "@/lib/blog/slug";
import type { ArticleFormData, ArticleStatus } from "@/types/blog";
import BlogMarkdown from "@/components/blog/BlogMarkdown";

export default function ArticleForm({
  initialData,
  articleId,
  mode,
}: {
  initialData?: Partial<ArticleFormData>;
  articleId?: string;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [ctaText, setCtaText] = useState(initialData?.cta_text || "");
  const [featuredImageUrl, setFeaturedImageUrl] = useState(
    initialData?.featured_image_url || ""
  );
  const [status, setStatus] = useState<ArticleStatus>(
    initialData?.status || "draft"
  );
  const [publishDate, setPublishDate] = useState(
    initialData?.publish_date
      ? new Date(initialData.publish_date).toISOString().slice(0, 16)
      : new Date().toISOString().slice(0, 16)
  );
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/admin/articles/upload-image", {
      method: "POST",
      body: formData,
    });

    setUploading(false);

    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      setError(data.error || "Failed to upload image.");
      return;
    }

    const data = (await response.json()) as { url: string };
    setFeaturedImageUrl(data.url);
  }

  async function handleSave() {
    setError("");

    if (!title || !slug || !excerpt || !content) {
      setError("Title, slug, excerpt, and content are required.");
      return;
    }

    setSaving(true);

    const payload: ArticleFormData = {
      title,
      slug,
      excerpt,
      content,
      featured_image_url: featuredImageUrl || null,
      cta_text: ctaText || null,
      status,
      publish_date: new Date(publishDate).toISOString(),
      reading_time_minutes: calculateReadingTime(content),
    };

    const response = await fetch(
      mode === "create" ? "/api/admin/articles" : `/api/admin/articles/${articleId}`,
      {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setSaving(false);

    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      setError(data.error || "Failed to save article.");
      return;
    }

    router.push("/admin/articles");
    router.refresh();
  }

  const fieldClass =
    "mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30";
  const labelClass = "block text-sm font-semibold text-text";

  return (
    <div className="space-y-7">
      {error ? (
        <p className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="title" className={labelClass}>
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(event) => {
              const nextTitle = event.target.value;
              setTitle(nextTitle);
              if (mode === "create" && !slug) {
                setSlug(generateSlug(nextTitle));
              }
            }}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="slug" className={labelClass}>
            Slug
          </label>
          <input
            id="slug"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="excerpt" className={labelClass}>
          Excerpt <span className="font-normal text-text-muted">({excerpt.length}/200)</span>
        </label>
        <textarea
          id="excerpt"
          value={excerpt}
          onChange={(event) => setExcerpt(event.target.value)}
          maxLength={200}
          rows={3}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="cta" className={labelClass}>
          CTA Heading <span className="font-normal text-text-muted">(optional)</span>
        </label>
        <input
          id="cta"
          value={ctaText}
          onChange={(event) => setCtaText(event.target.value)}
          className={fieldClass}
          placeholder="Turn your next client win into proof."
        />
      </div>

      <div>
        <p className={labelClass}>Featured Image</p>
        {featuredImageUrl ? (
          <div className="mt-3">
            <img
              src={featuredImageUrl}
              alt="Featured"
              className="max-h-72 rounded-[8px] border border-border"
            />
            <button
              type="button"
              onClick={() => setFeaturedImageUrl("")}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-text hover:bg-surface"
            >
              <X className="h-4 w-4" />
              Remove image
            </button>
          </div>
        ) : (
          <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-text hover:bg-surface">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload image"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="content" className={labelClass}>
            Content (Markdown)
          </label>
          <button
            type="button"
            onClick={() => setShowPreview((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-text hover:bg-surface"
          >
            {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showPreview ? "Edit" : "Preview"}
          </button>
        </div>

        {showPreview ? (
          <div className="mt-2 min-h-[360px] rounded-[8px] border border-border bg-bg p-6 text-text">
            <BlogMarkdown content={content} />
          </div>
        ) : (
          <textarea
            id="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={20}
            className={`${fieldClass} font-mono text-sm`}
          />
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="status" className={labelClass}>
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as ArticleStatus)}
            className={fieldClass}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div>
          <label htmlFor="publishDate" className={labelClass}>
            Publish Date
          </label>
          <input
            id="publishDate"
            type="datetime-local"
            value={publishDate}
            onChange={(event) => setPublishDate(event.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : mode === "create" ? "Create article" : "Save changes"}
        </button>
      </div>
    </div>
  );
}
