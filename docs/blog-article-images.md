# Blog article images

Reference for SweatReceipts `Must Reads` article images, featured images, and social preview images.

For the visual creative system, house styles, and prompt-question framework, use [`blog-image-design-system.md`](blog-image-design-system.md). This file covers storage, dimensions, implementation, and publishing workflow.

## Canonical size

Use **1200 x 630 px** for blog article featured images.

Why:

- Article cards render featured images at `aspect-[1200/630]`.
- Article detail pages render the same image full-width with natural height.
- Open Graph metadata declares article images as `1200 x 630`.
- The same asset works cleanly for website cards, article heroes, LinkedIn, X/Twitter large cards, and most social previews.

Avoid placing important visual details within ~60 px of the edge. Cards crop with `object-cover`, and social platforms may add rounded corners or overlays.

## Current implementation

Articles are stored in Supabase:

- Table: `articles`
- Image field: `featured_image_url`
- Public article route: `/articles/[slug]`
- Admin publishing route: `/admin/articles`

Article images are stored in Supabase Storage:

- Bucket: `article-images`
- Public: yes
- File size limit: 5 MB
- Allowed MIME types: `image/jpeg`, `image/jpg`, `image/png`, `image/webp`, `image/gif`

Verified against the linked cloud Supabase project with:

```bash
supabase db query --linked "select id, name, public, file_size_limit, allowed_mime_types from storage.buckets where id = 'article-images';"
```

The admin upload API is already wired:

- Route: `src/app/api/admin/articles/upload-image/route.ts`
- Bucket target: `article-images`
- Stored path shape today: `article-images/{timestamp}-{random}.{ext}` inside the `article-images` bucket
- Returned value: public URL saved into `articles.featured_image_url`

## Recommended workflow

1. Generate or design the source image at `1200 x 630`.
2. Keep text out of the image unless there is a specific reason. The article title, excerpt, and metadata already carry the copy.
3. Export as PNG for crisp illustration, WebP for smaller final files, or JPEG only for photographic assets.
4. Keep the final upload under 5 MB.
5. Upload through `/admin/articles` so the CMS saves the public URL in `featured_image_url`.
6. Confirm the article card and article detail page both look right before publishing.

## Style direction

SweatReceipts article images should feel:

- **Vital:** energetic, health-forward, alive.
- **Sharp:** specific, structured, evidence-backed.
- **Human:** warm, useful, and close to a coach's real workflow.

Preferred visual language:

- Abstract editorial illustration over photorealism.
- Warm coral / vermillion / orange as the dominant brand energy.
- Secondary tension from fresh green, teal, black, cream, or warm off-white.
- Layered paper-cut, risograph, collage, ink, or bold vector styles can work.
- Visual metaphors around proof, timing, transformation, client wins, receipts, progress, and captured details.

Avoid:

- Generic SaaS dashboard art.
- Bro-fitness neon, shredded bodies, gym stock photos, or aggressive typography.
- Literal testimonial forms floating in space.
- Overly corporate vector people.
- Purple/blue startup gradients.
- Tiny embedded text that will be unreadable in cards or social previews.

## Article-specific notes: 7 questions

Draft: `docs/article-drafts/7-questions-article.md`

Core idea:

> Fitness coaches don't need better compliments. They need better proof.

Good image concepts for this article:

- A fresh client win being captured before it fades: sparks, paper layers, checkmarks, arrows, and a clock-like shape.
- Seven abstract question cards or prompts orbiting a central transformation mark.
- A warm receipt/ticket/postcard motif turning loose details into organized proof.
- Before/after contrast without literal body imagery: scattered fragments becoming a clean proof stack.

Do not put the article title inside the image unless Lance specifically asks for a text-based image.

For future articles, start with the house styles and prompt templates in [`blog-image-design-system.md`](blog-image-design-system.md), then return here to confirm size, upload, and CMS requirements.
