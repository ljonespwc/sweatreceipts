-- Create blog tables, likes, and public article image storage.

CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  featured_image_url TEXT,
  cta_text TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  publish_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reading_time_minutes INTEGER
);

CREATE TABLE IF NOT EXISTS public.article_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  like_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_article_likes UNIQUE(article_id)
);

CREATE INDEX IF NOT EXISTS idx_articles_slug ON public.articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_status_publish_date ON public.articles(status, publish_date DESC);
CREATE INDEX IF NOT EXISTS idx_article_likes_article_id ON public.article_likes(article_id);

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_likes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published articles" ON public.articles;
CREATE POLICY "Public can read published articles"
  ON public.articles
  FOR SELECT
  USING (status = 'published');

DROP POLICY IF EXISTS "Admin can read all articles" ON public.articles;
CREATE POLICY "Admin can read all articles"
  ON public.articles
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can insert articles" ON public.articles;
CREATE POLICY "Admin can insert articles"
  ON public.articles
  FOR INSERT
  WITH CHECK (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can update articles" ON public.articles;
CREATE POLICY "Admin can update articles"
  ON public.articles
  FOR UPDATE
  USING (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can delete articles" ON public.articles;
CREATE POLICY "Admin can delete articles"
  ON public.articles
  FOR DELETE
  USING (
    auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Public can read article likes" ON public.article_likes;
CREATE POLICY "Public can read article likes"
  ON public.article_likes
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public can insert article likes" ON public.article_likes;
CREATE POLICY "Public can insert article likes"
  ON public.article_likes
  FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public can update article likes" ON public.article_likes;
CREATE POLICY "Public can update article likes"
  ON public.article_likes
  FOR UPDATE
  USING (true);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_articles_updated_at ON public.articles;
CREATE TRIGGER update_articles_updated_at
  BEFORE UPDATE ON public.articles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_article_likes_updated_at ON public.article_likes;
CREATE TRIGGER update_article_likes_updated_at
  BEFORE UPDATE ON public.article_likes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'article-images',
  'article-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

DROP POLICY IF EXISTS "Public can read article images" ON storage.objects;
CREATE POLICY "Public can read article images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'article-images');

DROP POLICY IF EXISTS "Admin can upload article images" ON storage.objects;
CREATE POLICY "Admin can upload article images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'article-images'
    AND auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can update article images" ON storage.objects;
CREATE POLICY "Admin can update article images"
  ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'article-images'
    AND auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );

DROP POLICY IF EXISTS "Admin can delete article images" ON storage.objects;
CREATE POLICY "Admin can delete article images"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'article-images'
    AND auth.uid() IS NOT NULL
    AND auth.jwt()->>'email' IN ('lance.jones@precisionnutrition.com', 'lancecj@gmail.com')
  );
