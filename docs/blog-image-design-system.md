# SweatReceipts Blog Hero Image System

A reusable visual language, one-prompt framework, and publishing reference for creating consistent, premium blog hero images for SweatReceipts.

This is the **single source of truth** for Must Reads images. Use this doc to choose the style, write the final generation prompt, confirm production requirements, and upload the finished image.

The goal is **one complete prompt in, one usable final image out**. Do not plan on generating an image, then re-running that image through another prompt to fix basic requirements. That can change the image and lose the winning composition.

---

## 1. Core Visual Idea

SweatReceipts images should feel like:

> **Receipts from the gym floor. Proof while the win is still warm.**

The brand is not about generic fitness motivation. It is about **capturing real client outcomes and turning them into usable marketing proof**.

The best images should feel:

- Human
- Specific
- Tactile
- Evidence-driven
- Slightly gritty
- Editorial
- Strategic
- Grounded in real coaching outcomes

Avoid anything that feels like:

- Generic SaaS illustration
- Abstract productivity art
- Glossy fitness stock photography
- Influencer transformation content
- Floating icons and glowing shapes
- Corporate “success” imagery
- Overly polished AI collage

---

## 2. Production Requirements

Include these requirements in the **same final prompt** used to generate the image.

### Canonical Size

Use **1200 x 630 px** for blog article featured images.

Why:

- Article cards render featured images at `aspect-[1200/630]`.
- Article detail pages render the same image full-width with natural height.
- Open Graph metadata declares article images as `1200 x 630`.
- The same asset works cleanly for website cards, article heroes, LinkedIn, X/Twitter large cards, and most social previews.

Avoid placing important visual details within roughly 60 px of the edge. Cards crop with `object-cover`, and social platforms may add rounded corners or overlays.

### Default Prompt Footer

Append this to most final prompts:

```text
Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

### CMS And Storage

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

The admin upload API is already wired:

- Route: `src/app/api/admin/articles/upload-image/route.ts`
- Bucket target: `article-images`
- Stored path shape today: `article-images/{timestamp}-{random}.{ext}` inside the `article-images` bucket
- Returned value: public URL saved into `articles.featured_image_url`

### Publishing Checklist

1. Generate the source image from one complete prompt at `1200 x 630`.
2. Export as PNG for crisp illustration, WebP for smaller final files, or JPEG for photographic assets.
3. Keep the final upload under 5 MB.
4. Upload through `/admin/articles` so the CMS saves the public URL in `featured_image_url`.
5. Confirm the article card and article detail page both look right before publishing.

---

## 3. Visual Language Pillars

### 3.1 Proof, Not Inspiration

The images should show **evidence** rather than vague motivation.

Use visual cues like:

- Text messages from clients
- Coach notes
- Training logs
- Receipts
- Progress charts
- Lab/bloodwork references
- Before/after fragments
- Handwritten annotations
- Case file folders
- Photos clipped to notes
- Timestamps
- “Proof in progress” markings

The viewer should feel like they are looking at something real being documented.

---

### 3.2 Fitness Outcomes Without Fitness Clichés

The images can include fitness details, but avoid obvious gym-marketing clichés.

Use subtle, specific outcome cues:

- Jeans fitting again
- First pull-up
- Pain-free running
- Better bloodwork
- Deadlift progress
- Improved sleep
- More energy
- Reduced pain
- Showing up consistently
- Client feeling confident again

Avoid:

- Shirtless models
- Overly muscular bodies
- Fake “before and after” poses
- Neon gym lighting
- Stock-photo smiles
- Generic dumbbell hero shots
- Six-pack transformation imagery

---

### 3.3 The Coach as Strategist

SweatReceipts is not just about fitness results. It is about helping coaches **notice, capture, organize, and reuse proof**.

Visuals should often imply:

- A coach reviewing client progress
- A marketer turning results into sales copy
- A system for collecting client stories
- A process for identifying what changed
- A strategy for converting wins into testimonials, case studies, and proof assets

This gives the brand a sharper business angle.

---

### 3.4 Tactile Editorial Realism

The best visual world is tactile and real.

Use:

- Warm wood
- Paper scraps
- Receipt paper
- Notebooks
- Pens
- Coffee mugs
- Chalk
- Rubber gym flooring
- Clipboards
- Sticky notes
- Polaroid-style prints
- Markups in red pen
- Light grain
- Natural shadows

The image should feel like a premium editorial photograph, not a synthetic digital graphic.

---

## 4. Recommended Brand Palette

Use warm, grounded colours.

### Core tones

- Charcoal
- Warm black
- Off-white
- Cream
- Muted tan
- Kraft paper brown
- Soft grey
- Warm wood

### Accent tones

- Deep red markup
- Muted rust
- Earthy orange
- Faded green for progress/check marks
- Dark ink blue or black

### Avoid

- Bright neon colours
- Electric blue SaaS gradients
- Purple/pink AI glow
- Overly saturated fitness colours
- Plastic-looking whites

---

## 5. Reusable Hero Image Styles

Use these as repeatable house styles across the blog.

---

# Style 1: Proof Desk / Evidence Board

## Best for

Articles about:

- Testimonials
- Client wins
- Social proof
- Case studies
- Marketing proof
- Before/after stories
- Capturing client language
- Turning results into copy

## Visual Anchor

A coach or marketer’s desk where real client proof is being gathered and organized.

## Common Elements

- Smartphone with a client message
- Handwritten notes
- Question prompts
- Sticky notes
- Receipt-like scraps
- Notebook
- Red circles and arrows
- Progress labels
- Client outcome fragments
- Printed photos
- Coffee mug
- Pen
- “Proof in progress” markings

## Reusable Prompt Template

```text
Create a blog hero image in a gritty editorial “proof desk / evidence board” style for an article titled “[ARTICLE TITLE].”

Show a realistic tabletop scene where a coach or marketer is gathering evidence related to [ARTICLE TOPIC / CORE IDEA].

Include a smartphone with a short client message, handwritten notes, question prompts, receipt-like paper scraps, a notebook, subtle arrows and circles, and visual cues that suggest turning client results into usable marketing proof.

Include hints of specific outcomes or concepts from the article, such as:
- [DETAIL 1]
- [DETAIL 2]
- [DETAIL 3]
- [DETAIL 4]
- [DETAIL 5]

The image should feel smart, tactile, strategic, and human — like real proof being captured while the moment is still fresh.

Use warm neutrals, charcoal, off-white, muted tan, kraft paper textures, and subtle earthy accent colours.

Avoid abstract glowing shapes, generic corporate icons, glossy fitness models, or overly polished stock-photo vibes.

Keep it visually rich but not cluttered, and suitable as a premium blog hero image.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

# Style 2: Documentary Gym Proof Shot

## Best for

Articles about:

- Training breakthroughs
- Client habits
- Coaching impact
- Strength progress
- Pain-free movement
- Consistency
- Real-world fitness outcomes

## Visual Anchor

A grounded, realistic gym environment where the proof of progress is visible through objects and details.

## Common Elements

- Rubber gym floor
- Barbell or dumbbells
- Chalk
- Water bottle
- Towel
- Training notebook
- Phone with client message
- Worn shoes
- Resistance bands
- Progress log
- Coach clipboard

## Reusable Prompt Template

```text
Create a documentary-style blog hero image set in a real gym environment for an article titled “[ARTICLE TITLE].”

Show realistic fitness surroundings such as rubber flooring, weights, chalk, a towel, a water bottle, and a training notebook or phone capturing evidence of a client outcome.

The image should communicate [ARTICLE CORE IDEA] through subtle visual storytelling rather than obvious staged posing.

Include visual clues connected to:
- [DETAIL 1]
- [DETAIL 2]
- [DETAIL 3]
- [DETAIL 4]
- [DETAIL 5]

Use natural lighting, realistic textures, slight editorial grain, and a grounded, non-glamorous look.

Avoid bodybuilder aesthetics, stock-photo smiles, neon colours, fake transformation poses, and generic fitness marketing clichés.

The result should feel honest, practical, and evidence-driven.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

# Style 3: Phone Screenshot + Real-World Composite

## Best for

Articles about:

- Client messages
- Testimonial capture
- DMs
- Follow-up questions
- Collecting proof quickly
- Voice-of-customer research
- Sales copy from real language

## Visual Anchor

A phone showing a believable client message, surrounded by physical proof objects that give the message context.

## Common Elements

- Smartphone as focal point
- Text message or DM
- Notebook
- Gym objects
- Running shoes
- Lab report
- Tape measure
- Food log
- Coach notes
- Progress photos
- Receipts

## Reusable Prompt Template

```text
Create a blog hero image in an editorial composite style with a smartphone as the focal point for an article titled “[ARTICLE TITLE].”

On the phone screen, show a short, believable client message related to [ARTICLE TOPIC].

Surround the phone with realistic physical objects connected to:
- [DETAIL 1]
- [DETAIL 2]
- [DETAIL 3]
- [DETAIL 4]
- [DETAIL 5]

The setting should feel realistic and lightly styled, like a high-quality editorial photograph rather than an ad.

Use subtle depth of field, warm natural texture, and restrained visual markup.

Avoid long readable text, fake app UI clutter, exaggerated success imagery, stock-photo energy, and generic abstract backgrounds.

The image should feel specific, modern, real, and proof-driven.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

# Style 4: Editorial Collage

## Best for

Articles about:

- Conceptual marketing ideas
- Strategy
- Proof systems
- Positioning
- Client stories
- Repeatable frameworks
- Turning outcomes into assets

## Visual Anchor

A designed collage combining paper, photos, notes, and fitness/coaching proof fragments.

## Common Elements

- Layered paper
- Torn edges
- Photo fragments
- Handwritten notes
- Redactions
- Arrows
- Labels
- Small fitness objects
- Progress symbols
- Case-study fragments
- Receipt textures

## Reusable Prompt Template

```text
Create an editorial collage-style blog hero image for an article titled “[ARTICLE TITLE].”

Use layered cut-paper and photographic elements to combine fitness-related objects, coaching tools, client proof artifacts, and strategic notes.

The image should communicate [ARTICLE CORE IDEA].

Include visual motifs connected to:
- [DETAIL 1]
- [DETAIL 2]
- [DETAIL 3]
- [DETAIL 4]
- [DETAIL 5]

Use torn paper textures, layered fragments, restrained annotations, and a premium editorial composition.

Keep the palette warm, muted, tactile, and grounded.

Avoid abstract AI art, childish illustration, generic corporate visuals, glossy stock photos, and floating tech icons.

The result should feel like a sharp niche publication with a distinct visual point of view.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

# Style 5: Minimal Symbolic Still Life

## Best for

Articles that need a cleaner, more restrained image.

Good for topics about:

- Focus
- Process
- Simplicity
- Messaging
- Strategy
- A single core idea
- Premium positioning

## Visual Anchor

A small number of carefully chosen objects arranged with intention.

## Common Elements

- Phone
- Notebook
- Pen
- Receipt
- Training log
- Tape measure
- Running shoe
- Lab report
- Stopwatch
- Clipboard
- One strong symbolic object

## Reusable Prompt Template

```text
Create a minimalist editorial still-life hero image for an article titled “[ARTICLE TITLE].”

Use a few carefully arranged objects that symbolize [ARTICLE CORE IDEA].

Include article-relevant objects such as:
- [OBJECT / DETAIL 1]
- [OBJECT / DETAIL 2]
- [OBJECT / DETAIL 3]
- [OBJECT / DETAIL 4]

Use clean composition, soft shadows, realistic textures, and a refined but grounded aesthetic.

The image should feel premium, intentional, calm, and specific.

Avoid abstract business imagery, cheesy symbolism, excessive text, glossy stock-photo styling, and clutter.

The final image should feel smart and understated while still clearly connected to coaching, client outcomes, and proof.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

# Style 6: Coach’s Operating System

## Best for

Articles about:

- Systems
- Workflows
- Processes
- Client follow-up
- Testimonial collection
- Marketing operations
- Turning coaching into repeatable proof

## Visual Anchor

A coach’s workspace showing a practical system for capturing, organizing, and using client outcomes.

## Common Elements

- Laptop
- Phone
- Notepad
- Question list
- Printed templates
- Progress tracker
- Sticky notes
- Client call notes
- Whiteboard or clipboard
- Folder system
- “Proof library” references

## Reusable Prompt Template

```text
Create a blog hero image showing a coach’s or strategist’s operating system for an article titled “[ARTICLE TITLE].”

Show a realistic workspace with a laptop, notepad, question list, phone, printed notes, client call notes, and visual traces of a system for capturing and organizing client outcomes.

The core idea is: [ARTICLE CORE IDEA].

Include subtle cues related to:
- [DETAIL 1]
- [DETAIL 2]
- [DETAIL 3]
- [DETAIL 4]
- [DETAIL 5]

The mood should be efficient, thoughtful, practical, and evidence-driven.

Use a realistic editorial aesthetic rather than a tech-product ad look.

Avoid generic corporate office imagery, fake dashboard graphics, cheesy success symbolism, and overly polished startup visuals.

The image should feel like a real working system, not a staged productivity poster.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

## 6. Article-to-Image Brief Template

Use this before generating any new blog hero image.

```markdown
# Article Image Brief

## Article Title

[Paste article title]

## One-Sentence Summary

[What is the article actually saying?]

## Core Emotional / Strategic Idea

[What should the image make the reader feel or understand?]

## 3–5 Concrete Visual Details From the Article

- [Detail 1]
- [Detail 2]
- [Detail 3]
- [Detail 4]
- [Detail 5]

## Preferred Image Style

Choose one:

- Proof Desk / Evidence Board
- Documentary Gym Proof Shot
- Phone Screenshot + Real-World Composite
- Editorial Collage
- Minimal Symbolic Still Life
- Coach’s Operating System

## Desired Mood

Examples:

- gritty
- warm
- documentary
- strategic
- premium
- human
- tactical
- calm
- urgent
- evidence-driven

## What To Avoid

- [Avoid 1]
- [Avoid 2]
- [Avoid 3]
- [Avoid 4]

## Aspect Ratio

- 1200x630

## Text in Image?

Recommended default:

- Minimal text only
- No large readable headlines unless intentional
- Use shorthand labels, notes, fragments, receipts, or message snippets instead
```

---

## 7. One-Prompt Workflow

Use this workflow for every article.

### Step 1: Read the Article

Do not generate from the title alone unless speed matters more than quality.

The title gives the topic. The article gives the **visual specifics**.

---

### Step 2: Write the One-Sentence Summary

Example:

> This article teaches coaches how to capture specific client proof immediately after a win, before the useful details fade.

---

### Step 3: Pull 3–5 Concrete Details

Look for specifics that can become visual anchors.

Examples:

- “Jeans fit again”
- “First pull-up”
- “Pain-free running”
- “Improved bloodwork”
- “Deadlift went from 235 to 315”

These details make the image feel real instead of generic.

---

### Step 4: Pick the Best House Style

Use the article’s job to choose the style.

| Article Type | Best Style |
|---|---|
| Testimonials / proof / case studies | Proof Desk / Evidence Board |
| Client fitness wins | Documentary Gym Proof Shot |
| Client messages / DMs / follow-up | Phone Screenshot + Real-World Composite |
| Big strategic ideas | Editorial Collage |
| Clean conceptual topics | Minimal Symbolic Still Life |
| Systems and processes | Coach’s Operating System |

---

### Step 5: Build the Final Prompt

Use the chosen style template.

Fill in:

- Article title
- Core idea
- Specific details
- Mood
- Avoid list
- Aspect ratio

Then append the **Default Prompt Footer** from Production Requirements. The final prompt should contain every requirement needed to generate the finished image in one pass.

---

### Step 6: Generate The Image

Generate from the final prompt.

If the image tool supports multiple candidates from the same prompt in one run, that is fine. If not, generate one strong image from the complete prompt.

Judge the result based on:

- Does it feel like SweatReceipts?
- Does it show proof instead of vague inspiration?
- Does it avoid stock-photo fitness clichés?
- Does it have enough specificity?
- Is it too cluttered?
- Does it work as a hero image with article text nearby?

---

### Step 7: Only Re-Generate If Necessary

Avoid image-to-image or "fix this image" follow-up prompts unless Lance specifically wants that tradeoff. Follow-up prompts can change the composition, objects, and mood.

If the image fails in a major way, rewrite the original prompt and generate again from scratch. Keep the same core visual anchor and only adjust the failure point.

Examples:

- “Make it less cluttered.”
- “Reduce readable text.”
- “Make the phone message shorter.”
- “Add more receipt-paper texture.”
- “Make it feel less corporate.”
- “Make the gym evidence subtler.”
- “Make it warmer and more premium.”
- “Remove fake icons.”
- “Make the composition cleaner for a blog hero.”

---

## 8. Prompt Quality Checklist

Before generating, check the prompt against this list.

### Good SweatReceipts Image Prompts Include

- A specific article title
- A one-sentence core idea
- 3–5 article-specific visual details
- A clear house style
- A strong mood
- A clear avoid list
- A visual anchor
- A realistic physical setting
- Evidence/proof artifacts
- A defined aspect ratio: `1200x630px`
- Safe-margin and no-large-title instructions

### Weak Prompts Usually Have

- Only a title
- Generic words like “fitness success”
- No concrete client outcome
- No visual anchor
- No avoid list
- Too much emphasis on models or bodies
- Too much text in the image
- Abstract business language
- No connection to the SweatReceipts brand idea
- Missing production requirements

---

## 9. Text-in-Image Guidance

AI image tools often struggle with exact text. Use text carefully.

### Safer Text Types

- Short labels
- One-word headings
- Message snippets
- Dates
- Numbers
- Check marks
- Circled words
- Handwritten fragments

### Riskier Text Types

- Full article titles
- Long lists
- Exact quotes
- Detailed tables
- Paragraphs
- Complex UI screens

### Recommended Default

Use **visual shorthand**, not long text.

Good examples:

- “First pull-up”
- “Jeans fit”
- “Pain-free”
- “A1C ↓”
- “235 → 315”
- “Proof”
- “Client win”
- “Follow up today”

Avoid trying to make the image carry the full article message through readable text.

---

## 10. Common Failure Modes

Watch for these problems.

### 10.1 Too Generic

The image could appear on any marketing blog.

Fix:

- Add client-specific proof details.
- Add receipt textures.
- Add gym/coaching context.
- Add a clear physical setting.

---

### 10.2 Too Fitness-Influencer

The image looks like a transformation ad.

Fix:

- Remove posed models.
- Focus on evidence artifacts.
- Use notes, phones, receipts, logs, and coaching tools.

---

### 10.3 Too Corporate SaaS

The image looks like a generic productivity app header.

Fix:

- Remove dashboards, glowing icons, abstract graphs.
- Add tactile paper, real objects, handwritten notes, and gym-adjacent proof.

---

### 10.4 Too Cluttered

The image has too many objects and no clear focal point.

Fix:

- Choose one dominant visual anchor.
- Use fewer notes.
- Make the phone, notebook, or main object the hero.
- Keep supporting details secondary.

---

### 10.5 Too Much Text

The image becomes hard to read or visually noisy.

Fix:

- Use shorthand labels.
- Use fewer words.
- Let objects carry meaning.
- Avoid full headlines inside the image.

---

## 11. Filled Example: “The 7 Questions to Ask Before a Client Win Goes Cold”

## Article Title

The 7 questions to ask before a client win goes cold

## One-Sentence Summary

This article teaches coaches how to capture detailed proof from a client win immediately, before the specific details fade.

## Core Idea

A client has just shared a meaningful fitness win, and the coach is turning that fresh moment into usable marketing proof.

## Concrete Visual Details

- Client text message
- Question prompts
- Jeans fitting again
- First pull-up
- Pain-free running
- Improved bloodwork
- Deadlift progress

## Preferred Style

Proof Desk / Evidence Board

## Mood

- gritty
- warm
- strategic
- tactile
- human
- evidence-driven

## Avoid

- generic abstract shapes
- corporate icons
- glossy fitness models
- stock-photo transformation imagery
- glowing AI visuals
- cluttered unreadable text

## Finished Prompt

```text
Create a blog hero image in a gritty editorial “proof desk / evidence board” style for an article titled “The 7 questions to ask before a client win goes cold.”

Show a realistic tabletop scene where a coach or marketer is gathering evidence from a recent client success.

Include a smartphone with a short client text message about a fitness win, handwritten notes with question prompts, receipt-like paper scraps, a notebook, subtle arrows and circles, and visual cues that suggest turning a client result into usable marketing proof.

Include hints of specific fitness outcomes such as jeans fitting again, first pull-up, pain-free running, improved bloodwork, and strength progress like deadlifts going up.

The image should feel smart, tactile, strategic, and human — like real proof being captured while the moment is still fresh.

Use warm neutrals, charcoal, off-white, muted tan, kraft paper textures, and subtle earthy accent colours.

Avoid abstract glowing shapes, generic corporate icons, glossy fitness models, or overly polished stock-photo vibes.

Keep it visually rich but not cluttered, and suitable as a premium blog hero image.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

## 12. Default SweatReceipts Negative Prompt

Use this with most generations.

```text
Avoid generic SaaS illustration, abstract glowing shapes, floating business icons, cheesy fitness models, influencer transformation photos, neon gym lighting, plastic-looking stock photography, fake dashboard UI, motivational poster energy, excessive readable text, perfect airbrushed bodies, corporate blue gradients, childish cartoon illustration, and cluttered compositions.
```

---

## 13. Default SweatReceipts Style Add-On

Add this to most prompts when you want consistency.

```text
Use a tactile premium editorial style with realistic materials, warm neutral tones, charcoal and off-white contrast, kraft paper textures, handwritten annotations, subtle red markup, natural shadows, and grounded documentary realism. The image should feel specific, human, strategic, and evidence-driven.
```

---

## 14. Fast Prompt Builder

Use this when moving quickly.

```text
Create a [STYLE] blog hero image for an article titled “[ARTICLE TITLE].”

The article is about [ONE-SENTENCE SUMMARY].

Show [PRIMARY VISUAL ANCHOR] with visual clues including [DETAIL 1], [DETAIL 2], [DETAIL 3], [DETAIL 4], and [DETAIL 5].

The image should feel [MOOD WORDS].

Use the SweatReceipts visual language: tactile editorial realism, warm neutrals, charcoal, off-white, muted tan, receipt-paper textures, handwritten proof notes, subtle red markup, and realistic coaching/fitness evidence.

Avoid generic SaaS illustration, glossy fitness models, abstract glowing shapes, corporate icons, stock-photo transformation imagery, and excessive readable text.

Create the image at 1200x630px, landscape blog hero format. Keep the main visual subject centered with comfortable safe margins so it works in article cards, article hero layouts, and social preview crops. Do not include the article title as large readable text. Use only short, realistic fragments such as labels, notes, message snippets, numbers, dates, or handwritten marks. Keep the composition visually rich but not cluttered.
```

---

## 15. Decision Rule

When unsure which style to use, default to:

> **Proof Desk / Evidence Board**

This is the most ownable style for SweatReceipts because it directly connects the brand name to the core promise:

> **Turn client outcomes into receipts.**
