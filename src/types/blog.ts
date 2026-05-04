export type ArticleStatus = "draft" | "published" | "archived";

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image_url: string | null;
  cta_text: string | null;
  status: ArticleStatus;
  publish_date: string;
  created_at: string;
  updated_at: string;
  author_id: string | null;
  reading_time_minutes: number | null;
}

export interface ArticleWithLikes extends Article {
  likes: number;
}

export interface ArticleFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image_url: string | null;
  cta_text: string | null;
  status: ArticleStatus;
  publish_date: string;
  reading_time_minutes: number | null;
}
