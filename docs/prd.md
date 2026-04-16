# SweatReceipts — Product Requirements Document

**Version:** 1.1 (Draft)
**Author:** Lance Jones
**Last Updated:** April 14, 2026
**Status:** Pre-build specification
**Domain:** sweatreceipts.com

---

## Table of Contents

1. [Document Overview](#1-document-overview)
2. [Executive Summary](#2-executive-summary)
3. [Problem Statement](#3-problem-statement)
4. [Market Opportunity](#4-market-opportunity)
5. [Target Users & Personas](#5-target-users--personas)
6. [Goals & Non-Goals](#6-goals--non-goals)
7. [Core Concept: The Marketing Asset Library](#7-core-concept-the-marketing-asset-library)
8. [Product Requirements](#8-product-requirements)
9. [Detailed User Flows](#9-detailed-user-flows)
10. [Data Model](#10-data-model)
11. [Non-Functional Requirements](#11-non-functional-requirements)
12. [Technical Architecture](#12-technical-architecture)
13. [UX Principles & Design Requirements](#13-ux-principles--design-requirements)
14. [Analytics & Event Taxonomy](#14-analytics--event-taxonomy)
15. [Phased Delivery](#15-phased-delivery)
16. [Success Metrics](#16-success-metrics)
17. [Launch Strategy](#17-launch-strategy)
18. [Risks & Mitigations](#18-risks--mitigations)
19. [Out of Scope](#19-out-of-scope)
20. [Open Questions](#20-open-questions)
21. [Glossary](#21-glossary)

---

## 1. Document Overview

### 1.1 Purpose

This Product Requirements Document (PRD) specifies the product and engineering requirements for **SweatReceipts**, a transformation marketing platform for health and fitness coaches. It is intended to serve as the authoritative reference for product, design, and engineering work through the MVP release and into Phase 2.

### 1.2 Scope

This PRD covers:

- The full MVP feature set required for initial launch
- Phase 2 features scheduled for post-launch delivery
- Phase 3+ features intentionally deferred
- Technical architecture, data model, and integration points
- Launch strategy, success metrics, and analytics
- Known risks, open questions, and explicitly out-of-scope items

This PRD does NOT cover:

- Detailed visual design specifications (separate design system document to follow)
- Marketing website copy and brand guidelines (separate brand document)
- Legal terms of service, privacy policy, or vendor contracts

### 1.3 Intended Audience

- **Primary:** The builder (Lance Jones) acting as solo developer and product owner
- **Secondary:** Potential future contractors, designers, or advisors reviewing the project
- **Tertiary:** Potential partners (Precision Nutrition leadership, anchor YouTuber partners) who may need product clarity to evaluate partnership opportunities

### 1.4 Document Conventions

- **MUST** / **MUST NOT** — Requirements that are non-negotiable for MVP
- **SHOULD** / **SHOULD NOT** — Strong recommendations; deviations require explicit justification
- **MAY** — Optional features or approaches
- **TBD** — Item requires further decision before implementation
- Open questions are tagged inline with `[OQ-##]` and aggregated in Section 20

### 1.5 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-04-13 | Initial draft |
| 1.1 | 2026-04-14 | Added Wall of Love as MVP asset. Restructured pricing model (low base + overage + unlimited + annual discount). Added Section 8.13 Retention Architecture. Added iframe embedding architecture for hosted assets on coach's domain. Added deactivation UX flow. Expanded retention metrics. Added R13–R15 churn-related risks. Added OQ-16 through OQ-20. |

---

## 2. Executive Summary

### 2.1 Product

**SweatReceipts** is a web-based SaaS product that enables health and fitness coaches to turn client transformation data into a library of professional marketing assets. Coaches enter structured data about their clients' results — body composition, measurements, strength gains, before/after photos — and optionally collect client testimonials via magic link. SweatReceipts generates multiple marketing asset types from each transformation, including downloadable case study cards, full case study web pages, a "wall of love" testimonial aggregator, extracted testimonial quotes, and an embeddable transformation gallery.

Hosted assets (case study pages, wall of love, transformation gallery) are served from SweatReceipts infrastructure but embedded on the coach's own domain via iframe or Web Component. The coach's URL appears in the visitor's browser, not SweatReceipts. This preserves the coach's brand while keeping the content infrastructure-dependent — creating a durable retention mechanism without sacrificing coach ownership of their marketing.

### 2.2 Core Value Proposition

> "Turn every client transformation into a full marketing asset library — in under two minutes."

One client engagement produces multiple marketing assets (image cards, case study pages, extractable quotes, website gallery entries). The more transformations a coach enters, the more valuable the product becomes — a natural retention flywheel.

### 2.3 Target Market

Health and fitness coaches in Canada and the United States with at least five current or historical clients. This includes:

- Nutrition coaches
- Personal trainers (online and in-person)
- Strength & conditioning coaches
- Health coaches (broadly defined)

### 2.4 Business Model

Subscription SaaS with a low base tier ($15/mo Active), an unlimited tier ($79/mo Pro), and an Agency tier ($149/mo) for white-label and teams. The Active tier includes 2 transformations/month with per-card overage pricing — keeping dormant coaches subscribed at low cost while scaling revenue with active usage. Aggressive annual discounts (roughly 20% off) drive annual billing adoption. Free tier exists for product trial only, with SweatReceipts-branded hosted URLs. Gross margins expected at 95%+ given low infrastructure and AI costs relative to subscription revenue.

### 2.5 Launch Strategy Summary

Pre-launch customer development through Precision Nutrition's coach directory (Lance's employer, with internal stakeholder approval). Primary distribution through a potential partnership with Precision Nutrition itself, anchored by relationships with the current CEO and Dr. John Berardi (PN's founder). Supplementary distribution through fitness YouTube partnerships with creators whose audience is fitness business operators.

### 2.6 Key Differentiators

1. **Purpose-built for fitness coaches** — no generic testimonial tool understands body composition, strength metrics, or before/after photo handling
2. **Asset library, not just cards** — one transformation yields multiple marketing assets across formats
3. **Hosted content on the coach's own domain** — case study pages, walls of love, and galleries embedded via iframe keep the coach's branding visible and their URLs canonical, while SweatReceipts hosts the content
4. **Standalone — no integrations required** — works for any coach regardless of what tools they use
5. **Flexible photo modes** — before/after, lifestyle-only, or no photos; the card adapts
6. **Three collection modes** — coach-driven (fastest), hybrid (coach + client), or client-driven (self-service)

---

## 3. Problem Statement

### 3.1 The Core Problem

Health and fitness coaches need to showcase client transformations as marketing assets. Client transformations are the single most effective tool for coach client acquisition — more persuasive than credentials, methodology descriptions, or brand messaging. Prospective clients want to see evidence that people like them achieved results with this specific coach.

Despite knowing this, coaches face a fragmented and manual workflow for producing transformation marketing content:

1. **Data is scattered.** Progress photos live in the coach's phone camera roll or inside their coaching platform (Trainerize, TrueCoach, My PT Hub). Measurements are in a spreadsheet or notebook. Testimonials are in text threads or email.
2. **No tool assembles it.** To create a single transformation post, the coach opens Canva, finds or creates a template, drags in photos, types in numbers, writes a caption, and adjusts the layout for each platform (Instagram square, Stories vertical, LinkedIn horizontal).
3. **Every transformation is a fresh manual effort.** There is no template library that remembers the coach's brand, no system that extracts quotes from testimonials, no automation that generates multi-format outputs from one input.
4. **Clients are hard to wrangle.** Testimonial collection is awkward. Coaches don't know when to ask, how to ask, or how to follow up without pestering. Clients procrastinate, and potentially compelling transformations go undocumented.
5. **The result is under-marketing.** Coaches who have spectacular client results under-share them because the friction to produce assets is too high. The market never sees the proof that would drive conversions.

### 3.2 Who Feels This Problem Most Acutely

- Coaches transitioning from in-person to online coaching, where marketing assets become essential
- Coaches running group programs who need continuous social proof to fill cohorts
- Coaches expanding their business beyond referrals, who need digital assets to attract strangers
- Coaches with 5–50 clients — enough to have material, not so many that they've built custom internal tooling

### 3.3 Existing Workarounds and Their Gaps

| Workaround | What It Does | What It Misses |
|------------|--------------|----------------|
| Canva templates | Lets coaches design cards manually | 30–60 minutes per post; requires design skill; no data model; no multi-format output |
| Screenshots from coaching platform | Shows progress graphs internally | Unbranded; not shareable; no testimonial integration; not formatted for social |
| Generic testimonial tools (Senja, Testimonial.to) | Collects text/video testimonials | No body composition data; no before/after photos; no fitness metrics; not fitness-specific |
| Before/after apps (Fit-Stitch, Snapsie) | Creates single side-by-side images | Consumer apps; no coach dashboard; no branding; no widget; no multi-client management |
| Hiring a social media manager | Produces polished content | $500–$2,000/month; requires coach input anyway; slow turnaround |

None of these solve the full pipeline: **client data in → multi-format marketing library out.**

### 3.4 Why Now

- Fitness coaching is rapidly consolidating online, with coaches increasingly dependent on digital marketing
- Platforms like Trainerize and TrueCoach have normalized digital progress tracking, creating more clients with structured transformation data
- Short-form video (Instagram Reels, TikTok, YouTube Shorts) has raised the bar for transformation content, increasing the production burden on coaches
- AI has matured enough to extract, summarize, and generate high-quality text assets from client input
- Modern web technologies (Satori, Edge Functions) enable real-time, server-side image generation at scale, which was prohibitively expensive or slow two years ago

---

## 4. Market Opportunity

### 4.1 Total Addressable Market (TAM)

- **Personal trainers globally:** 740,000+ (4.4% annualized growth)
- **Certified fitness professionals in the U.S.:** 130,000+
- **Personal training market size:** $13.9B (2025), projected $43.3B by 2036
- **Nutrition coaching market (Precision Nutrition as reference):** Tens of thousands of certified coaches actively coaching clients

### 4.2 Serviceable Addressable Market (SAM) — Canada + U.S. Focus

Realistic Canadian and U.S. health and fitness coaches with at least 5 clients, reachable through digital marketing:

- Estimated ~200,000 coaches
- At $79/month average revenue per user (ARPU), SAM = ~$190M/year

### 4.3 Serviceable Obtainable Market (SOM)

Assuming modest capture over 3 years:

- 1% capture = 2,000 coaches × $79/mo = $1.9M ARR
- 2% capture = 4,000 coaches × $79/mo = $3.8M ARR
- 5% capture = 10,000 coaches × $79/mo = $9.5M ARR

### 4.4 Growth Vectors Post-MVP

- Expansion into adjacent coaching niches (life coaching, career coaching, business coaching) — each requires adaptation of the metric model but the core asset library concept transfers
- Expansion into broader geographies (UK, Australia, EU) — minimal product changes required
- Expansion into wellness-adjacent categories (physical therapy, chiropractic, mental health coaching) where transformation showcasing applies

---

## 5. Target Users & Personas

### 5.1 Primary Persona: The Ambitious Fitness Coach

**Demographics:**
- 28–45 years old
- Based in Canada or the U.S.
- Runs coaching as primary or significant secondary income
- Technically comfortable but not a developer
- Spends $50–$150/month on coaching software today

**Coaching profile:**
- 5–50 current clients
- Mix of online and in-person clients (online growing)
- Prices services $100–$500/month per client, or $1,500–$5,000 for transformation packages
- Is actively trying to grow their business through digital marketing
- Posts to Instagram at least weekly; may also use TikTok, YouTube Shorts, or LinkedIn

**Current behavior:**
- Already creates "Transformation Tuesday" or similar transformation-focused content
- Uses Canva or similar design tools manually
- Asks clients for testimonials inconsistently; gets inconsistent responses
- Tracks client progress in a coaching platform (Trainerize, TrueCoach) or spreadsheet
- Has a website, often built on Squarespace, Wix, Webflow, or a platform-specific site

**Goals:**
- Acquire new clients consistently
- Reduce time spent on marketing admin
- Differentiate from other coaches in a crowded market
- Build credibility and authority

**Frustrations:**
- Manual content creation eats into coaching time
- Client testimonial requests feel awkward
- Transformation posts in Canva take too long to justify frequency
- Can't effectively showcase the depth of their results (body comp + photos + strength + consistency)

**Success looks like:**
- Posts transformation content 2–4x per week with minimal effort
- Website has a live, always-updating transformation gallery
- Has a library of professional case study pages to share with prospects
- Converts more discovery calls into paying clients

### 5.2 Secondary Persona: The Newly Online Coach

A personal trainer transitioning from a gym job to an online coaching business. Has 5–15 clients, is actively building their brand, and needs every marketing asset they can get. Price-sensitive; likely on the $15/month Active tier initially, paying per-card overages as volume grows. Natural upgrade path to Pro once creating 5+ transformations per month.

### 5.3 Secondary Persona: The Group Program Operator

A coach running a $99–$299/month group coaching program with 50–200 members. Less focused on individual high-touch transformations and more focused on aggregate program results ("Our 12-week program members lose an average of 12 pounds"). Will use SweatReceipts for individual spotlights AND aggregate gallery stats.

### 5.4 Non-Users (Explicitly Not Targeted)

- Coaches with zero clients (no source material for assets)
- Fitness influencers/enthusiasts who don't coach clients
- Gym chains with centralized marketing teams (different buying process; not a self-serve SaaS target)
- Physical therapists, chiropractors, or medical professionals (different compliance context and data handling requirements)

### 5.5 Persona-Informed Feature Priorities

| Feature | Primary Persona | Newly Online | Group Program |
|---------|----------------|--------------|---------------|
| Coach-driven mode (fast card creation) | Critical | Critical | Critical |
| Hybrid mode (client testimonial layer) | High | Medium | Medium |
| Client-driven mode (self-service) | Medium | High | Low |
| Gallery widget for website | High | High | High |
| Aggregate stats (Phase 2) | Medium | Low | Critical |
| Case study pages | High | High | Medium |
| White-label option | Low | Low | High |

---

## 6. Goals & Non-Goals

### 6.1 Product Goals

**G1: Reduce transformation content creation time from 30–60 minutes to under 2 minutes.**
The coach-driven workflow MUST enable a coach to produce a polished, shareable transformation card in under 120 seconds from clicking "New Transformation" to downloading the image.

**G2: Enable multiple marketing assets from a single transformation entry.**
Each transformation MUST yield at minimum: a transformation card (in three aspect ratios), a case study web page, and extractable testimonial quotes. Additional asset types (social captions, video scripts, PDFs, AI voice-collected testimonials) are scheduled for Phase 2.

**G3: Make client testimonial collection effortless for both coach and client.**
The coach MUST be able to request a testimonial in a single action. The client MUST be able to submit a testimonial on their phone in under 3 minutes.

**G4: Produce professional-quality output that coaches would be proud to share.**
Generated cards and case study pages MUST visually match or exceed what a coach could produce manually in Canva with 30–60 minutes of effort.

**G5: Support three viable collection modes without forcing the coach into one workflow.**
Coach-driven, hybrid, and client-driven modes MUST all be first-class paths, each producing valid transformations.

**G6: Accommodate transformations that don't involve before/after photos.**
The product MUST support lifestyle-photo-only and data-only transformations, with the card layout automatically adapting.

### 6.2 Business Goals

**B1:** Reach 100 paying customers within 6 months of launch.
**B2:** Achieve monthly churn rate below 5% after customers have 10+ transformations in their library.
**B3:** Validate the pricing model with a healthy mix across tiers — roughly 40% Active, 50% Pro, 10% Agency once mature. Active tier should retain dormant-but-growing coaches who would otherwise churn; Pro tier should capture active content creators.
**B4:** Secure at least one material distribution partnership (ideally with Precision Nutrition) before paid marketing spend begins.

### 6.3 Non-Goals

**N1: SweatReceipts is NOT a progress tracking platform.**
Coaches use Trainerize, TrueCoach, My PT Hub, or similar for ongoing client tracking. SweatReceipts is for marketing-ready result snapshots, not ongoing data capture.

**N2: SweatReceipts is NOT a social media scheduler or auto-publisher.**
The product generates assets in formats coaches can download, copy, and paste into their posting workflow. Direct publishing to Instagram, LinkedIn, or other platforms is explicitly out of scope for MVP and likely for Phase 2.

**N3: SweatReceipts does NOT integrate with coaching platforms via API.**
The product is intentionally standalone. No Trainerize API, no TrueCoach integration, no Zapier requirement. Coaches enter data manually (fast path) or via client submission.

**N4: SweatReceipts does NOT provide legal consent workflow automation.**
Model releases, photo usage permissions, and client consent for public display are handled manually by the coach, outside of the product. The product provides permission checkboxes but does not generate legal documents or enforce compliance.

**N5: SweatReceipts does NOT serve non-fitness coaching niches at launch.**
Business coaches, life coaches, and career coaches are not target users. Metric model and templates are fitness-specific.

**N6: SweatReceipts does NOT provide automated photo editing.**
The product does not enhance, crop, color-correct, or otherwise modify client photos. Photos are displayed as uploaded.

---

## 7. Core Concept: The Marketing Asset Library

### 7.1 The Central Idea

Every client transformation represents a compounding marketing asset. The same coaching engagement — one client, one set of results — can produce multiple marketing outputs when properly structured. SweatReceipts' core thesis is that **the coach's job is to enter the data once; the product's job is to generate everything downstream.**

### 7.2 The MVP Asset Types (Five)

Assets fall into two categories: **portable assets** (downloaded, used outside SweatReceipts) and **hosted assets** (served from SweatReceipts infrastructure, embedded on the coach's own domain). Portable assets are lead magnets and consumption features; hosted assets are the retention engine.

**Asset 1: Transformation Cards (Portable)**
Platform-optimized image files (PNG) generated server-side via Satori + Sharp. Downloadable for coaches to post manually on Instagram, LinkedIn, in ads, in emails, etc. Each transformation yields three variants:
- Instagram square (1080×1080)
- Stories / Reels vertical (1080×1920)
- LinkedIn horizontal (1200×627)

Each card includes: coach branding, verified badge, client name or initials, photos (or data-only layout), key metrics with deltas, timeline, optional testimonial excerpt, and SweatReceipts attribution (removable on Agency tier).

**Asset 2: Case Study Web Page (Hosted — embedded on coach's domain)**
A structured, shareable web page containing the full transformation narrative. Hosted on SweatReceipts infrastructure but designed to be embedded on the coach's own website via iframe (e.g., `yourdomain.com/success/sarah-k`). The iframe serves the content while the visitor's browser displays the coach's URL. Auto-formatted in problem → approach → results → testimonial structure. Includes photos, metrics grid, full testimonial, program details, and a call-to-action for the coach. If the coach cancels, the iframe content fails to load — creating a natural retention hook.

Also accessible via a direct SweatReceipts URL (sweatreceipts.com/coach/[slug]/[transformation-slug]) as a fallback and for sharing (e.g., in email, DMs, or social posts).

**Asset 3: Wall of Love (Hosted — embedded on coach's domain)**
An aggregated testimonial page combining quotes, photos, and transformation highlights from multiple approved clients. Embedded on the coach's website (typically at `yourdomain.com/results` or `yourdomain.com/testimonials`) via iframe. Serves as the primary conversion page for new prospects — the single destination that showcases breadth of client success. Coach configures which transformations appear, in what order, and whether to emphasize specific quote types (results-based, process-based, or emotional). Updates automatically as new transformations are approved. Like the case study page, it fails to load if the coach's subscription lapses.

**Asset 4: Extracted Testimonial Quotes (Portable)**
AI-processed standalone quotes extracted from the full client testimonial. Each transformation produces 2–3 quotes, each tagged by type (results-based, process-based, or emotional) and with a suggested use case (website hero, email signature, testimonial wall, social caption, etc.). Quotes are copyable and editable from the coach dashboard.

**Asset 5: Transformation Gallery Widget (Hosted — embedded on coach's domain)**
A smaller embeddable component (sidebar or inline block on any coach site page) showing aggregate stats (total clients, average weight lost, average body fat change) and a rotating feed of recent transformation cards. Implemented as a Web Component with Shadow DOM for style isolation, or as an iframe if simpler for the host. Updates automatically as new transformations are added. Distinct from the Wall of Love (full page) — the gallery widget is a smaller, reusable block that can live on a coach's homepage, about page, or blog sidebar.

### 7.3 Phase 2+ Asset Types (Not MVP)

- **Social media captions** — AI-generated platform-specific captions with hashtags
- **Video scripts / talking points** — structured 60–90 second scripts for Reels, Shorts, TikTok
- **PDF case studies** — coach-branded downloadable PDFs for proposals and sales emails
- **AI voice testimonial collection** — clients opt to record a phone interview with an AI instead of filling out a form
- **Content calendar view** — scheduling interface for queued assets
- **Results portfolio page** — public aggregator page for all of a coach's case studies

### 7.4 The Asset Library as Retention Mechanism

Each transformation entered by the coach becomes part of their personal marketing library. Unlike a one-off design tool, the value of SweatReceipts compounds with use:

- A coach with 5 transformations has 20+ assets in their library
- A coach with 20 transformations has 80+ assets
- A coach with 50 transformations has a comprehensive portfolio

The cost of switching away from SweatReceipts grows over time because the coach would lose access to their asset library. This creates natural retention without feature lock-in tactics.

More importantly, **hosted assets create active retention dependence.** When a coach embeds a case study page or wall of love on their own website, those pages are served from SweatReceipts. If the coach cancels their subscription, the embedded iframe fails to load — their marketing page breaks. This makes cancellation an actively costly decision, not a passive one. A coach who downloaded cards and walked away loses nothing; a coach who has a wall of love embedded on their homepage has an immediate, visible problem if they cancel.

Portable assets (downloaded cards, copied quotes) are lead magnets and consumption features — they demonstrate value but don't hold customers. Hosted assets (case study pages, wall of love, gallery widget) are the retention architecture.

---

## 8. Product Requirements

### 8.1 Core Entities

The product is organized around five primary entities:

1. **Coach** — the paying user; owns a workspace with branding and a subscription
2. **Client** — a person the coach coaches; owned by and visible only to the coach
3. **Transformation** — a specific before/after result for a client, with metrics, photos, and optionally a testimonial
4. **Asset** — a marketing output (card, case study page, quote, widget entry) derived from a transformation
5. **Testimonial** — client-submitted qualitative content, processed by AI into structured quotes and narratives

### 8.2 Account & Workspace Requirements

**Sign-up:**
- Coaches MUST be able to sign up with email + password or via Google OAuth
- Email verification MUST be required before creating any transformations
- A coach workspace MUST be created automatically on first sign-up

**Workspace configuration:**
- Each coach MUST be able to upload a logo (PNG, JPG; max 2MB)
- Each coach MUST be able to set primary and secondary brand colors (hex codes)
- Each coach MUST be able to enter their business name, display name, and coaching specialty (nutrition, personal training, strength, etc.)
- Each coach MUST be able to set their website URL (used for CTA links on case study pages and widget)
- Each coach MUST have a unique workspace URL slug (e.g., `sweatreceipts.com/coach/james-parker`) — auto-generated from business name, editable once

**Account settings:**
- Coaches MUST be able to update email, password, and profile information
- Coaches MUST be able to cancel their subscription from the settings page
- Coaches SHOULD be able to export their transformation data as CSV (Phase 2)

### 8.3 Collection Modes (Detailed Requirements)

#### 8.3.1 Coach-Driven Mode

The primary and fastest mode. Requirements:

- Coach MUST be able to click "New Transformation" from any page in the dashboard
- Coach MUST be able to enter or select an existing client (name + optional email)
- Coach MUST be able to upload photos via drag-and-drop, file picker, or paste (from clipboard or screenshot)
- Coach MUST be able to select a photo mode: before/after, lifestyle-only, or data-only
- Coach MUST be able to enter metrics in any of the supported categories (see 8.5)
- Coach MUST see a real-time preview of the transformation card as they enter data
- Coach MUST be able to save the transformation as a draft OR publish it immediately
- Coach MUST be able to optionally trigger a testimonial request to the client (hybrid mode activation)
- Total time from clicking "New Transformation" to downloading a card MUST be achievable in under 120 seconds for an average case

#### 8.3.2 Hybrid Mode

An extension of coach-driven mode where the coach triggers a testimonial request:

- Coach MUST be able to send a magic link to the client's email with a single click
- Client MUST receive an email within 60 seconds of the request
- The magic link MUST expire after 14 days (configurable in Phase 2)
- Client MUST NOT need to create an account to submit their testimonial
- Client MUST be able to see the pre-filled transformation summary when they open the link ("Coach Sarah entered: Lost 22 lbs in 12 weeks, body fat 28% → 19%")
- Client MUST be able to: add their written testimonial, optionally upload their own photos, confirm permission to display publicly
- Client MUST be able to revise their testimonial until the coach approves it for publication
- Coach MUST receive a notification email when the client submits their testimonial
- Coach MUST approve the testimonial before it appears on any public-facing asset (case study page, widget)

#### 8.3.3 Client-Driven Mode

A fully self-service submission path initiated by the coach:

- Coach MUST be able to send a blank magic link (no pre-filled data) to a client's email
- Client MUST complete a guided multi-step form:
  - Step 1: Enter metric values (before and after)
  - Step 2: Upload photos (or skip)
  - Step 3: Write testimonial
  - Step 4: Permission and privacy checkboxes
- Each step MUST be skippable except metrics (at least one metric required) and the permission checkbox
- Client MUST see a preview of the card before final submission
- Upon submission, the transformation MUST enter a "Pending Coach Review" state
- Coach MUST approve the submission before assets are published

### 8.4 Photo Modes (Detailed Requirements)

Three photo modes MUST be supported, with the card template automatically adapting:

**Before/After Mode:**
- Requires both a "before" and "after" photo
- Card displays photos side-by-side with labels (BEFORE / AFTER) and optional week numbers
- Default layout for most transformations

**Lifestyle-Only Mode:**
- Requires one photo (typically an "after" or current state photo)
- Card displays the photo prominently as a hero image
- Metrics displayed below the photo
- Suitable for strength-focused, performance-focused, or non-visual transformations

**Data-Only Mode:**
- No photos required
- Client initials displayed as a circular avatar (AI-generated solid color background)
- Metrics form the visual hero of the card, with a large lead metric
- Testimonial excerpt as secondary content
- Suitable when client prefers privacy or photos aren't available

**Photo handling requirements:**
- Accepted formats: JPG, PNG, HEIC (auto-converted to JPG)
- Maximum file size: 10MB per photo
- Photos MUST be stored in Supabase Storage with row-level security
- Photos MUST be displayed at aspect ratios that preserve the original without distortion
- Photos MUST NOT be automatically modified, cropped, or enhanced
- The coach MAY reposition/crop a photo within the card template (Phase 2)

### 8.5 Fitness Data Model — Metric Categories

Coaches (or clients) can enter metrics in any of the following categories. Each metric has a label, a "before" value, an "after" value, and optionally a unit.

**Body Composition:**
- Weight (lbs or kg)
- Body fat percentage
- Lean muscle mass (lbs or kg)

**Measurements:**
- Chest (inches or cm)
- Waist (inches or cm)
- Hips (inches or cm)
- Arms — left, right (inches or cm)
- Thighs — left, right (inches or cm)
- Calves — left, right (inches or cm)
- Neck (inches or cm)

**Strength:**
- Any named lift (Squat, Deadlift, Bench Press, Overhead Press, Pull-ups, etc.)
- Value in lbs, kg, or reps
- Custom lift names allowed

**Performance:**
- Mile time, 5K time, marathon time
- Max pull-ups, push-ups, plank hold duration
- VO2 max
- Resting heart rate
- Other coach-defined performance metrics

**Compliance:**
- Sessions completed (count or percentage)
- Program weeks completed
- Habit streak (longest consecutive days)
- Workout consistency (percentage)

**Custom:**
- Any coach-defined metric with a label, before value, after value, and optional unit
- Supports both numeric and qualitative deltas (e.g., "Energy level: 4/10 → 9/10")

**Metric display rules:**
- The product MUST auto-calculate deltas and percentage changes where applicable
- Coaches MUST be able to mark a metric as "featured" to emphasize it on the card
- Coaches MUST be able to reorder metrics in the card preview
- The card template will display up to 4 metrics by default; additional metrics appear on the case study page

### 8.6 AI Processing Layer

SweatReceipts uses AI (Anthropic Claude / OpenAI / Gemini — provider choice TBD, selected per task) to transform raw client testimonial input into polished marketing assets. Requirements:

**Testimonial structuring:**
- When a client submits a testimonial, the AI MUST structure it into a coherent narrative with implicit problem → approach → results → reflection structure for use on the case study page
- The AI MUST NOT fabricate facts, metrics, or quotes
- The AI MUST preserve the client's distinctive phrases and voice verbatim in at least the extracted quotes

**Quote extraction:**
- The AI MUST extract 2–3 standalone quotes from each testimonial
- Each quote MUST be tagged by type: results-based, process-based, or emotional
- Each quote MUST include a suggested use case (e.g., "website hero," "testimonial wall," "ad copy")
- Coaches MUST be able to edit extracted quotes before using them

**Transparency:**
- Coaches MUST be able to see the original client testimonial alongside the AI-processed version
- Clients MAY optionally review the AI-processed output before it's finalized (Phase 2)
- The product UI MUST clearly label AI-generated content with a distinct visual indicator (e.g., sparkle icon + "AI-extracted" label)

**Model selection:**
- MVP default provider: TBD (Anthropic Claude / OpenAI / Gemini) — each has strengths for different tasks; final per-task selection deferred
- The architecture MUST support running experiments across multiple models and providers (Claude / GPT / Gemini variants) without code changes — use a model configuration abstraction
- Cost per transformation is not a current constraint but SHOULD be tracked as a metric

### 8.7 Asset Generation Requirements

**Transformation Cards (Portable):**
- MUST be generated server-side using Satori (JSX → SVG) + Sharp (SVG → PNG)
- Card generation MUST complete in under 500ms for typical inputs
- Cards MUST be cached on CDN (Vercel Edge or Supabase Storage with CDN)
- Cards MUST be regenerated automatically when the underlying transformation data changes
- MVP ships with at least 2 card templates; Phase 2 expands to 5+
- Downloaded cards are permanent to the coach once saved — they remain usable even if the coach's subscription lapses (they are, by definition, portable)

**Case Study Pages (Hosted — Embedded on Coach's Domain):**
- MUST be server-rendered Next.js pages with OpenGraph meta tags for rich social sharing
- MUST be iframe-embeddable with a single line of HTML:
  ```html
  <iframe src="https://sweatreceipts.com/embed/coach/[slug]/[transformation-slug]" width="100%" height="1800" frameborder="0"></iframe>
  ```
- The embeddable variant MUST:
  - Strip SweatReceipts navigation/chrome (coach sees only their content)
  - Auto-resize based on content height (via postMessage to parent)
  - Inherit coach branding (logo, colors) from the coach's workspace config
  - Display a subtle "Powered by SweatReceipts" footer (removable on Agency tier)
- MUST also be accessible as a standalone sharable URL (sweatreceipts.com/coach/[slug]/[transformation-slug]) for social sharing, email, etc.
- MUST respect client permissions (if the client has not approved public display, the page MUST 404)
- MUST fail gracefully (iframe shows a minimal "This content is temporarily unavailable" message) if the coach's subscription is inactive — the host page doesn't break catastrophically, but the content is clearly missing
- MUST include a coach-configurable CTA button linking to their website, booking page, or contact form

**Wall of Love (Hosted — Embedded on Coach's Domain):**
- MUST be iframe-embeddable with a single line of HTML
- MUST aggregate multiple approved transformations into a single scrollable page
- Coach MUST be able to configure:
  - Which transformations appear (include/exclude individual transformations)
  - Display order (newest first, featured order, random)
  - Emphasis on quote type (e.g., "show more process-based quotes")
  - Number of transformations displayed before "Load more" (if any)
  - Layout style (masonry, list, carousel)
  - Whether to include aggregate stats at the top
- MUST update automatically as new transformations are approved (no coach action required)
- MUST respect subscription status (iframe returns placeholder if inactive)
- MUST inherit coach branding

**Extracted Quotes (Portable):**
- MUST be generated and cached at the time the client testimonial is submitted
- MUST be displayable in the coach dashboard with copy-to-clipboard functionality
- MUST be editable by the coach (edits overwrite the AI version but preserve the original testimonial)

**Gallery Widget (Hosted — Embedded on Coach's Domain):**
- MUST be distributable as either:
  - A Web Component: `<script>` tag + `<div data-sweatreceipts="[coach-id]">` (preferred for style-integrated placement)
  - An iframe embed (preferred for simple placement where host page styling doesn't need to bleed through)
- MUST use Shadow DOM (when Web Component) for style isolation
- MUST load in under 50KB gzipped (initial script)
- MUST make a single API call to fetch the coach's widget configuration and approved transformations
- MUST respect client permissions and subscription status
- MUST display aggregate stats (configurable in coach settings)

### 8.8 Coach Dashboard Requirements

**Transformation List View:**
- Display all transformations with: client name/initials, transformation date, featured metric, status (draft, pending client, pending approval, published)
- Filter by status
- Sort by date, client name, or status
- Search by client name

**Transformation Detail View:**
- Display the full transformation with all metrics, photos, testimonial, and assets
- Asset library tab showing all generated assets (cards, case study link, quotes)
- Edit, duplicate, archive actions
- Download and share buttons for each asset
- Status change controls (approve, unpublish, delete)

**Workspace Settings:**
- Branding (logo, colors)
- Business info (name, specialty, website)
- Subscription management (upgrade/downgrade/cancel)
- Widget configuration (which metrics to display, layout, colors)

### 8.9 Client Submission Interface Requirements

- MUST be mobile-first (most clients will open on phone)
- MUST work on modern iOS Safari, Chrome, Firefox, and Edge
- MUST require no authentication beyond the magic link
- MUST include progress indicator for multi-step flows
- MUST save partial progress if the client closes the tab (auto-save on step completion)
- MUST have a clear privacy statement explaining how the submitted data will be used

### 8.10 Subscription & Payments

#### 8.10.1 Pricing Philosophy

Pricing is designed around three realities specific to this product:

1. **Not every coach creates transformations at the same cadence.** Some add 10/month; some add 2/month; some add none for a stretch. A flat unlimited subscription over-charges light users and under-monetizes heavy users.
2. **Hosted assets create ongoing value; portable assets create one-time value.** Coaches should pay ongoing fees for ongoing value (hosted pages, embeds) and marginal fees for marginal production (per-card creation).
3. **Dormancy risk is real.** A coach who "got what they came for" with a flat $79/month plan cancels. A coach with a $15/month base has no reason to cancel even during dormant periods — and is still subscribed when they land their next client.

The pricing model is therefore **low base + included monthly allowance + per-card overage + unlimited tier for power users + aggressive annual discount.**

#### 8.10.2 Tiers

| Tier | Monthly | Annual (per month, billed yearly) | Included transformations/month | Per-card overage | Key features |
|------|---------|-----------------------------------|-------------------------------|------------------|--------------|
| **Free** | $0 | — | 1 transformation (lifetime) | — | SweatReceipts-branded hosted URLs only (no coach-domain embedding), 1 card template, no wall of love, no custom branding |
| **Active** | $15/mo | $12/mo ($144/yr) | 2 transformations/month | $15/card | Full coach branding, iframe embeds on coach's own domain, case study pages, wall of love, 2 card templates, quote extraction |
| **Pro** | $79/mo | $59/mo ($708/yr) | Unlimited | — | All templates, customizable wall of love and gallery widget, priority AI, Phase 2+ features as released (social captions, AI voice, etc.) |
| **Agency** | $149/mo | $119/mo ($1,428/yr) | Unlimited | — | All Pro features + white-label (remove SweatReceipts branding), custom domain support, team access (up to 5 seats), PDF exports (Phase 3) |

**Self-sorting logic:** A coach creating 3+ transformations per month saves money on Pro vs. Active with overages ($15 + 3×$15 = $60 vs. $79 — Active is cheaper). At 5+ transformations per month, Pro is clearly better ($15 + 5×$15 = $90 > $79). This is intentional — heavy users naturally migrate to Pro; light users stay on Active at a sustainable price.

#### 8.10.3 Annual Billing

- Annual billing saves ~20% (displayed prominently as "Save 2 months")
- Annual MUST be the default/recommended option in the upgrade UI
- Annual billing discount applies to all paid tiers (Active, Pro, Agency)
- Annual plans include the same monthly transformation allowance (multiplied by 12) with no rollover
- Overage pricing on annual Active plan is the same $15/card rate, billed at end of month

#### 8.10.4 Billing Requirements

- Card payment via Stripe or Lemon Squeezy (TBD — see [OQ-01])
- Monthly and annual billing options available; annual is default recommendation
- Prorated upgrades/downgrades
- 14-day free trial on Active and Pro tiers (no credit card required; degrade to Free tier if trial expires)
- Failed payment recovery (retry cadence: 1 day, 3 days, 7 days, then downgrade to Free tier)
- Overage pricing (Active tier): charges MUST be communicated clearly before each card is generated — "This is your 3rd card this month. Creating it will charge $15 to your card on file. Continue?" — no surprise charges
- Annual subscribers MAY purchase per-card overages (e.g., an annual Active subscriber who exceeds 2 transformations in a given month)

#### 8.10.5 Asset Access on Subscription Lapse

**If a coach downgrades to Free tier or cancels entirely:**
- Previously downloaded cards remain in the coach's possession (portable assets are permanent)
- Hosted assets (case study pages, wall of love, gallery widget) stop serving — iframe embeds on the coach's site will show a minimal placeholder ("This content is temporarily unavailable")
- Direct SweatReceipts URLs to case study pages return a 404 or redirect to a coach-configurable URL
- The coach's workspace data is retained for 90 days (grace period), then 12 months (read-only archived), then deleted per retention policy in Section 11.6
- Resubscribing within the retention window restores all hosted content immediately

**This model is the central retention mechanism.** The coach's marketing infrastructure depends on the subscription. Cancellation has an immediate, visible consequence on their own website. See Section 8.13 (Retention Architecture) for full detail.

### 8.11 Authentication & Authorization

- **Coach auth:** Email/password + Google OAuth via Clerk / Supabase Auth (TBD)
- **Client auth:** Magic link only, no persistent sessions beyond submission
- **Widget auth:** Public API endpoints scoped to the coach's `coach_id`; no auth required
- **Case study pages:** Public by default if approved; 404 if unapproved or deleted
- **Supabase Row Level Security (RLS) MUST enforce coach data isolation at the database level**

### 8.12 Notifications

**Email notifications (via Resend):**
- Coach: "Welcome" email on sign-up
- Coach: "Testimonial received" when a client submits
- Coach: "Pending approval" reminder after 3 days if submissions sit unreviewed
- Coach: "Trial ending soon" at day 12 of trial
- Client: "Testimonial request" with magic link
- Client: Reminder at day 3 and day 7 if unsubmitted (opt-out controllable by coach)

**In-app notifications:**
- Not required for MVP; Phase 2 consideration

### 8.13 Retention Architecture

Retention is not a feature — it's an architectural decision made at the product level. This section documents the retention mechanisms built into SweatReceipts and why they exist.

#### 8.13.1 The Retention Problem (Specific to This Product)

SweatReceipts faces a structural churn risk unique to its category: a coach can sign up, enter their existing 10–20 clients, generate a batch of transformation assets, and then feel "done." Unlike a workflow tool (Notion, Slack) where usage is continuous, or a consumption tool (Netflix) where the product is the ongoing service, a pure "asset creation" tool risks becoming a one-time project.

This risk is amplified by the fact that the assets, once created, have independent value. A downloaded card works forever. A copied quote works forever. There's no server-side dependency.

#### 8.13.2 The Retention Strategy

The product architecture addresses this in three ways:

**1. Portable vs. hosted asset split.**
Downloaded cards and copied quotes are portable — they work independently of subscription. This is intentional; it makes the product feel generous and trustworthy. But hosted assets (case study pages, wall of love, gallery widget) are server-dependent — they only work while the subscription is active. Over time, coaches integrate these hosted assets into their own websites (wall of love at yourdomain.com/results, case studies linked from sales pages, gallery widget on homepages), creating a dependency that makes cancellation actively costly.

**2. Low base tier to prevent dormancy churn.**
The $15/month Active tier gives dormant coaches a cheap reason to stay subscribed. A coach not actively creating new transformations has no pressure to cancel — they're paying $15 to keep their infrastructure alive. When they land their next client, they're already subscribed and can immediately add a new transformation (paying the $15 per-card overage, which is still cheaper than churning and re-signing later).

**3. Per-card overage pricing at the low tier.**
Beyond the 2 included monthly transformations, the Active tier charges $15 per additional card. This monetizes burst usage (5 cards in a month = $75) without requiring a plan upgrade. It also preserves revenue during moderate-activity periods without forcing a Pro subscription.

**4. Unlimited tier for power users.**
A coach creating 5+ transformations per month is clearly doing this at scale. Pro at $79/month is a natural upgrade and doesn't require per-card decision-making. The unlimited tier also unlocks Phase 2+ premium features (social captions, AI voice, customization).

#### 8.13.3 Deactivation UX Requirements

Cancellation MUST be friction-full in a way that is honest, not deceptive. The goal is to ensure the coach understands what they are about to lose, not to trap them.

When a coach initiates cancellation, the flow MUST:

1. **Show concrete impact.** Display a summary of what will stop working:
   - "You have 12 case study pages embedded on your website. These will stop displaying when your subscription ends."
   - "Your wall of love at yourdomain.com/results will no longer load."
   - "Your gallery widget on 2 pages will break."
   - List the actual URLs and pages that will be affected.

2. **Offer a pause option.** Let coaches pause their subscription for 1–3 months instead of canceling. During a paused subscription, hosted assets continue to serve (or show a "paused" state that's less jarring than cancellation), and no monthly fee is charged. At the end of the pause, the subscription resumes. This captures coaches experiencing a temporary slowdown rather than a permanent exit.

3. **Offer a downgrade.** If the coach is on Pro or Agency, offer Active ($15) as an alternative to full cancellation. The Active tier keeps the infrastructure alive at minimal cost.

4. **Allow full cancellation.** After showing impact and alternatives, coaches MUST be able to confirm cancellation in a single click. No dark patterns, no forced phone calls, no 10-step exit surveys. Honest friction only.

5. **Respect the decision.** After cancellation, send a factual confirmation email summarizing what has been archived and when data will be fully deleted. No guilt-trip copy.

#### 8.13.4 Retention Mechanics Summary

| Mechanic | Purpose | Active in MVP? |
|----------|---------|----------------|
| Hosted case study pages (iframe-embedded on coach site) | Embed infrastructure on coach's own website | Yes |
| Hosted wall of love | Primary conversion page for coach; breaks if canceled | Yes |
| Hosted gallery widget | Secondary embed for homepages, sidebars | Yes |
| $15/month Active tier | Dormancy floor; prevents "I'll cancel and come back" churn | Yes |
| Per-card overage pricing | Monetizes burst usage without forcing upgrade | Yes |
| Unlimited Pro tier | Natural upgrade path for power users | Yes |
| Annual billing with ~20% discount | Shifts decision frequency from monthly to yearly | Yes |
| Pause subscription | Captures temporary slowdowns instead of full exits | Phase 2 |
| Deactivation impact UX | Honest friction at cancellation moment | Yes |
| Time-based credibility badge ("member since 2026") | Compounding status value | Deferred (not MVP) |
| Living widget stats (updating counters) | Compounding performance value | Deferred (not MVP) |
| Coach directory / verified listing | Acquisition channel that also drives retention | Phase 3 |

---

## 9. Detailed User Flows

### 9.1 Flow: Coach Sign-Up and Onboarding

1. Visitor arrives at sweatreceipts.com and clicks "Start Free Trial"
2. Sign-up form: email + password OR "Continue with Google"
3. Email verification (Google OAuth skips this)
4. Welcome screen: "Tell us about your coaching business"
   - Business name
   - Coaching specialty (nutrition, personal training, strength, health — multi-select)
   - Approximate number of current clients (dropdown: 5–10, 11–25, 26–50, 51+)
5. Branding setup: upload logo, choose primary color (with swatches or hex input)
6. Workspace URL confirmation (auto-generated from business name; editable)
7. Dashboard home with guided first-run experience:
   - "Create your first transformation" CTA prominently displayed
   - Optional tutorial video (90 seconds)
   - Sample transformations pre-loaded as examples (read-only, labeled "Sample")

### 9.2 Flow: Coach-Driven Transformation Creation

1. Coach clicks "New Transformation" from dashboard
2. **Step 1 — Client:** Enter client name (required) and email (optional, required if testimonial request will be sent)
3. **Step 2 — Photos:** Select photo mode
   - If "Before/After": upload both photos
   - If "Lifestyle": upload one photo
   - If "Data-Only": skip to next step
4. **Step 3 — Metrics:** Add metrics from the category picker
   - Each metric: label, before value, after value, unit
   - At least one metric required
   - Coach can mark one as "featured" (displayed larger on card)
5. **Step 4 — Context:** Optional fields
   - Program name (e.g., "12-Week Transformation")
   - Timeline / duration
   - Coach's own descriptive notes for the case study page
6. **Step 5 — Preview:** Real-time card preview with template picker
   - Two templates at MVP (photo-focused, data-focused)
   - Format toggle (Instagram, Stories, LinkedIn)
7. **Step 6 — Action:** Choose next step
   - "Save as Draft"
   - "Publish" (makes case study page and widget entry live)
   - "Request Client Testimonial" (sends magic link, transformation enters hybrid mode)
8. Post-action: coach redirected to transformation detail view with asset library

### 9.3 Flow: Hybrid Mode — Client Adds Testimonial

1. Coach has created a transformation and clicked "Request Client Testimonial"
2. Client receives email with magic link
3. Client opens link on their phone
4. Landing screen: "Coach [Name] is creating a case study about your transformation. Can you help by adding your story?"
5. Screen 1: Pre-filled summary display
   - "Coach entered: Lost 22 lbs in 12 weeks, body fat 28% → 19%, deadlift 135 → 225 lbs"
   - "Is this accurate?" — Yes / Request correction
6. Screen 2: Testimonial input
   - Guided prompts (structured to extract results, process, and emotional content):
     - "What was your biggest challenge before starting?"
     - "What was the biggest result you got?"
     - "What surprised you about the process?"
     - "What would you tell someone considering this coach?"
   - Each prompt optional; free text
   - Option to re-upload a photo or add a new one
7. Screen 3: Permissions
   - Checkbox: "I give my coach permission to use my name and photo in marketing" (required for name/photo display)
   - Checkbox: "Use only my initials and photos publicly" (alternative to above)
   - Checkbox: "Do not display my photos publicly" (metrics/testimonial still usable)
8. Screen 4: Preview + submit
   - Shows how the client's data will appear on the card
   - "Submit" button
9. Confirmation: "Thanks! Your coach has been notified and will review before publishing."
10. Background: AI processes testimonial into quotes and case study narrative
11. Coach receives email notification
12. Coach reviews in dashboard and clicks "Approve & Publish"
13. All assets go live

### 9.4 Flow: Client-Driven Mode — Full Client Submission

1. Coach clicks "Invite Client" from dashboard
2. Enters client name and email
3. System sends a blank magic link
4. Client opens link on their phone
5. Landing screen: "Coach [Name] invited you to share your transformation story."
6. Screen 1: Metric entry with category picker (same as coach's flow but simplified)
7. Screen 2: Photo upload (with mode selector)
8. Screen 3: Testimonial prompts (same as hybrid mode)
9. Screen 4: Permissions
10. Screen 5: Preview
11. Submit → Coach notified → Coach reviews and approves in dashboard

### 9.5 Flow: Coach Approves and Publishes a Transformation

1. Coach receives "Pending approval" email
2. Coach opens transformation in dashboard
3. Sees full view: photos, metrics, full testimonial, AI-extracted quotes, card preview
4. Coach can:
   - Edit any field
   - Edit AI-generated quotes
   - Select template, adjust colors
   - Approve & publish (makes case study page and widget entry public)
   - Request client revisions (sends client a link to edit)
   - Save for later (remains in Pending state)

### 9.6 Flow: Coach Downloads and Uses an Asset

1. Coach opens a published transformation
2. "Asset Library" tab shows: transformation cards (3 formats), case study link, extracted quotes
3. For each asset:
   - Download button (cards)
   - Copy link button (case study, quotes)
   - Copy text button (quotes, captions in Phase 2)
4. Coach copies or downloads the asset and pastes/uploads to their own posting workflow (Instagram app, LinkedIn, website CMS)

### 9.7 Flow: Embedding Hosted Assets on the Coach's Website

Three hosted asset types can be embedded on the coach's site: individual case study pages, the wall of love, and the gallery widget. Each follows a similar flow with slight variations.

**9.7.1 Embedding a Case Study Page**

1. Coach opens a published transformation in dashboard
2. Clicks "Embed" on the case study page asset
3. Modal displays:
   - Preview of the embedded content
   - Embed code snippet:
     ```html
     <iframe
       src="https://sweatreceipts.com/embed/coach/james-parker/sarah-k"
       width="100%"
       height="1800"
       frameborder="0"
       title="Sarah K. - 12-Week Transformation">
     </iframe>
     ```
   - Instructions for popular platforms: Squarespace (add Code Block), Wix (Embed HTML), Webflow (Embed Element), WordPress (Custom HTML block)
   - "Copy" button for the embed code
4. Coach pastes into their website at the desired location
5. Iframe loads with the coach's branding applied, served from SweatReceipts infrastructure
6. The visitor's browser shows the coach's URL (e.g., yourdomain.com/success/sarah-k), not sweatreceipts.com

**9.7.2 Embedding the Wall of Love**

1. Coach navigates to "Wall of Love" section in dashboard
2. Configures wall of love:
   - Which transformations to include (checkboxes, with "Include all approved by default")
   - Display order (newest first, random, featured order)
   - Emphasis on quote types (e.g., show more "process-based" quotes)
   - Number shown before "Load more" action
   - Layout style (masonry, list, carousel)
   - Aggregate stats at top (on/off, which stats)
3. Real-time preview updates as settings change
4. Coach clicks "Embed"
5. Embed code copied:
   ```html
   <iframe
     src="https://sweatreceipts.com/embed/coach/james-parker/wall"
     width="100%"
     height="2400"
     frameborder="0"
     title="Client Results">
   </iframe>
   ```
6. Coach pastes into their website (typically at yourdomain.com/results or yourdomain.com/testimonials)
7. Wall of love updates automatically as new transformations are approved — no re-embedding required

**9.7.3 Embedding the Gallery Widget**

1. Coach navigates to Widget settings in dashboard
2. Configures widget: layout (grid, carousel, inline), colors, metrics displayed, number of recent transformations
3. Real-time preview
4. Embed code offered in two formats:
   - **Web Component** (preferred, style-integrated):
     ```html
     <script src="https://sweatreceipts.com/widget.js" async></script>
     <div data-sweatreceipts="[coach-id]"></div>
     ```
   - **Iframe** (alternative, simpler):
     ```html
     <iframe src="https://sweatreceipts.com/embed/coach/[slug]/widget" width="100%" height="600" frameborder="0"></iframe>
     ```
5. Coach chooses format based on their platform needs and pastes into site
6. Widget loads and displays approved transformations + aggregate stats

### 9.8 Flow: Coach Upgrades / Downgrades Subscription

1. Coach navigates to Settings → Subscription
2. Current plan displayed with usage (e.g., "2/2 transformations this month on Active, 1 overage card billed at $15")
3. Coach clicks "Upgrade to Pro" (or "Downgrade to Active")
4. For upgrades: Stripe/Lemon Squeezy checkout flow with proration; annual option highlighted
5. For downgrades: confirmation step showing what changes (features lost, pricing that will apply)
6. Immediate access to new tier features (or degradation on downgrade effective at next billing period)
7. Confirmation email sent

### 9.9 Flow: Coach Attempts to Cancel Subscription

1. Coach navigates to Settings → Subscription → "Cancel subscription"
2. **Impact screen** — shows concrete consequences of cancellation:
   - "You currently have 12 case study pages and 1 wall of love embedded on your website."
   - List of URLs on the coach's site that will show placeholder content:
     - yourdomain.com/results (wall of love)
     - yourdomain.com/success/sarah-k (case study)
     - yourdomain.com/about (gallery widget)
     - (etc.)
   - "Your SweatReceipts-hosted pages will return 404 after cancellation."
3. **Alternatives offered:**
   - "Pause subscription for 1, 2, or 3 months" (if available in MVP) — hosted assets remain active, no billing
   - "Downgrade to Active ($15/mo)" — keeps hosted infrastructure alive at minimum cost (shown only if coach is on Pro or Agency)
4. **Confirm cancellation** — single-click confirm after alternatives are reviewed. No forced surveys, no additional friction.
5. **Post-cancellation:**
   - Subscription ends at end of current billing period
   - Hosted assets enter 90-day grace period (still serving)
   - After grace period: hosted assets return placeholder content; direct URLs 404
   - 12-month archive: data retained read-only; coach can resubscribe to restore
   - After 12 months: data deleted per retention policy
6. Confirmation email sent with data retention timeline

### 9.10 Flow: Client Requests Data Removal (Post-Publication)

(Manual process for MVP; no in-product workflow)

1. Client contacts coach directly to request removal
2. Coach opens the transformation in their dashboard
3. Coach clicks "Unpublish" or "Delete"
4. Case study page 404s; widget entry disappears; cards remain on coach's device if downloaded
5. Transformation moves to archived state

Note: A formal client-initiated data removal workflow is Phase 3+ per [OQ-02].

---

## 10. Data Model

### 10.1 Primary Tables (Supabase / PostgreSQL)

```sql
-- Coaches (auth managed by Clerk / Supabase Auth — TBD; mirrored here)
coaches
  id                  uuid PRIMARY KEY
  auth_user_id        text UNIQUE NOT NULL  -- Clerk user id or Supabase auth.users.id
  email               text UNIQUE NOT NULL
  business_name       text NOT NULL
  display_name        text
  specialty           text[]  -- ['nutrition', 'personal_training', 'strength', 'health']
  workspace_slug      text UNIQUE NOT NULL
  website_url         text
  logo_url            text
  brand_color_primary text  -- hex
  brand_color_secondary text -- hex
  subscription_tier   text NOT NULL DEFAULT 'free'  -- 'free', 'active', 'pro', 'agency'
  subscription_status text NOT NULL DEFAULT 'trial'
    -- 'trial', 'active', 'past_due', 'paused', 'cancelled', 'grace_period', 'archived'
  billing_interval    text DEFAULT 'monthly'  -- 'monthly', 'annual'
  trial_ends_at       timestamptz
  current_period_start timestamptz
  current_period_end  timestamptz
  paused_until        timestamptz  -- if subscription_status = 'paused'
  cancelled_at        timestamptz
  grace_period_ends_at timestamptz  -- 90 days after cancellation; hosted assets still active until this date
  archive_ends_at     timestamptz   -- 12 months after cancellation; data deleted after this
  stripe_customer_id  text  -- or lemon_squeezy_customer_id
  transformations_included_per_month integer  -- current plan's allowance (e.g., 2 for Active, null for unlimited)
  transformations_used_this_period integer DEFAULT 0
  created_at          timestamptz DEFAULT now()
  updated_at          timestamptz DEFAULT now()

-- Billing events (per-card overages and other usage-based charges)
billing_events
  id                  uuid PRIMARY KEY
  coach_id            uuid NOT NULL REFERENCES coaches(id) ON DELETE CASCADE
  transformation_id   uuid REFERENCES transformations(id) ON DELETE SET NULL
  event_type          text NOT NULL  -- 'overage_card', 'subscription_renewal', 'upgrade', 'downgrade', etc.
  amount_cents        integer NOT NULL
  currency            text NOT NULL DEFAULT 'usd'
  stripe_charge_id    text
  created_at          timestamptz DEFAULT now()

-- Clients (owned by a coach)
clients
  id                  uuid PRIMARY KEY
  coach_id            uuid NOT NULL REFERENCES coaches(id) ON DELETE CASCADE
  name                text NOT NULL
  email               text
  initials            text  -- computed/stored for data-only display
  notes               text  -- coach-only notes
  created_at          timestamptz DEFAULT now()

-- Transformations
transformations
  id                  uuid PRIMARY KEY
  coach_id            uuid NOT NULL REFERENCES coaches(id) ON DELETE CASCADE
  client_id           uuid NOT NULL REFERENCES clients(id) ON DELETE CASCADE
  slug                text NOT NULL  -- for URL: /coach/james/client-name-12w
  status              text NOT NULL DEFAULT 'draft'
    -- 'draft', 'pending_client', 'pending_approval', 'published', 'archived'
  photo_mode          text NOT NULL  -- 'before_after', 'lifestyle', 'data_only'
  before_photo_url    text
  after_photo_url     text
  lifestyle_photo_url text
  program_name        text
  program_duration_weeks integer
  coach_narrative     text  -- free-form notes from coach, used on case study page
  featured_metric_id  uuid  -- FK to metrics table; which metric is the "hero" on the card
  template_id         text  -- which card template
  permission_name     boolean DEFAULT false
  permission_photos   boolean DEFAULT false
  permission_initials_only boolean DEFAULT false
  published_at        timestamptz
  created_at          timestamptz DEFAULT now()
  updated_at          timestamptz DEFAULT now()
  UNIQUE(coach_id, slug)

-- Metrics (one-to-many with transformations)
metrics
  id                  uuid PRIMARY KEY
  transformation_id   uuid NOT NULL REFERENCES transformations(id) ON DELETE CASCADE
  category            text NOT NULL  -- 'body_composition', 'measurements', 'strength', 'performance', 'compliance', 'custom'
  label               text NOT NULL  -- 'Weight', 'Deadlift', 'Waist', etc.
  before_value        numeric
  after_value         numeric
  unit                text  -- 'lbs', 'kg', 'inches', 'cm', '%', 'seconds', 'reps', etc.
  display_order       integer
  is_featured         boolean DEFAULT false
  qualitative_before  text  -- fallback for non-numeric (e.g., '4/10')
  qualitative_after   text
  created_at          timestamptz DEFAULT now()

-- Testimonials
testimonials
  id                  uuid PRIMARY KEY
  transformation_id   uuid NOT NULL REFERENCES transformations(id) ON DELETE CASCADE
  raw_text            text  -- exactly what the client submitted
  structured_narrative text  -- AI-processed version for case study page
  submitted_at        timestamptz
  processed_at        timestamptz
  processing_model    text  -- which AI model was used (for tracking/experiments)
  created_at          timestamptz DEFAULT now()

-- Extracted quotes (derived from testimonials)
quotes
  id                  uuid PRIMARY KEY
  testimonial_id      uuid NOT NULL REFERENCES testimonials(id) ON DELETE CASCADE
  transformation_id   uuid NOT NULL REFERENCES transformations(id) ON DELETE CASCADE
  text                text NOT NULL  -- the quote itself
  quote_type          text  -- 'results', 'process', 'emotional'
  suggested_use       text  -- 'website_hero', 'testimonial_wall', 'social_caption', 'ad_copy'
  is_edited           boolean DEFAULT false  -- true if coach has modified from AI version
  created_at          timestamptz DEFAULT now()

-- Magic links (for client submissions)
magic_links
  id                  uuid PRIMARY KEY
  transformation_id   uuid REFERENCES transformations(id) ON DELETE CASCADE
  coach_id            uuid NOT NULL REFERENCES coaches(id) ON DELETE CASCADE
  client_email        text NOT NULL
  token               text UNIQUE NOT NULL  -- the unique URL token
  mode                text NOT NULL  -- 'hybrid' or 'client_driven'
  expires_at          timestamptz NOT NULL
  used_at             timestamptz
  created_at          timestamptz DEFAULT now()

-- Generated assets (cache layer)
assets
  id                  uuid PRIMARY KEY
  transformation_id   uuid NOT NULL REFERENCES transformations(id) ON DELETE CASCADE
  asset_type          text NOT NULL  -- 'card_instagram', 'card_stories', 'card_linkedin', 'case_study_page'
  url                 text  -- CDN URL or relative path
  generated_at        timestamptz
  template_version    text
  UNIQUE(transformation_id, asset_type, template_version)

-- Widget configuration (small embedded widget)
widget_configs
  id                  uuid PRIMARY KEY
  coach_id            uuid UNIQUE NOT NULL REFERENCES coaches(id) ON DELETE CASCADE
  layout              text DEFAULT 'grid'  -- 'grid', 'carousel', 'list', 'inline'
  max_transformations integer DEFAULT 6
  show_aggregate_stats boolean DEFAULT true
  colors_override     jsonb  -- optional overrides of coach's brand colors for widget only
  metrics_displayed   text[] -- which aggregate metrics to show
  created_at          timestamptz DEFAULT now()
  updated_at          timestamptz DEFAULT now()

-- Wall of Love configuration (full-page aggregated testimonial embed)
wall_of_love_configs
  id                  uuid PRIMARY KEY
  coach_id            uuid UNIQUE NOT NULL REFERENCES coaches(id) ON DELETE CASCADE
  layout              text DEFAULT 'masonry'  -- 'masonry', 'list', 'carousel'
  display_order       text DEFAULT 'newest_first'  -- 'newest_first', 'featured', 'random'
  quote_type_emphasis text[]  -- e.g., ['process', 'emotional'] to bias extraction display
  max_visible         integer DEFAULT 12  -- before "Load more"
  show_aggregate_stats boolean DEFAULT true
  excluded_transformation_ids uuid[]  -- transformations coach has explicitly excluded
  include_photos      boolean DEFAULT true
  colors_override     jsonb
  created_at          timestamptz DEFAULT now()
  updated_at          timestamptz DEFAULT now()
```

### 10.2 Key Indexes

- `coaches(auth_user_id)` — fast user lookup on auth
- `coaches(workspace_slug)` — fast public page routing
- `transformations(coach_id, status)` — dashboard queries
- `transformations(slug)` with partial index WHERE status = 'published' — fast public page routing
- `magic_links(token)` UNIQUE — fast token validation
- `metrics(transformation_id, display_order)` — fast card rendering

### 10.3 Row Level Security Policies

Supabase RLS MUST enforce:

- **coaches:** A coach can read/update only their own row (matched by `auth_user_id`)
- **clients:** A coach can CRUD only clients where `coach_id = their own id`
- **transformations:** Same pattern. Public read-only access to rows where `status = 'published'` AND permissions allow
- **metrics, testimonials, quotes, assets:** Inherit permissions from the parent transformation
- **magic_links:** No direct client read access; validated server-side only
- **widget_configs:** Public read for `coach_id = [any]` (needed for widget to load); coach-only write

### 10.4 Public Data Exposure (Widget & Case Study)

The widget and case study pages need to access coach and transformation data without authentication. This is handled via:

- Dedicated read-only API endpoints (`/api/public/coach/[slug]`, `/api/public/transformation/[coach-slug]/[transformation-slug]`)
- Server-side functions that enforce publication status and permissions
- No direct public table access; all reads go through validated API routes

### 10.5 Storage (Supabase Storage)

Buckets:

- `photos` — all client photos; RLS enforces coach ownership
- `logos` — coach workspace logos; public read (referenced in cards/widgets)
- `cards` — generated transformation card PNGs; public read with CDN caching

### 10.6 Example Data

A fully-specified example transformation:

```json
{
  "transformation": {
    "id": "uuid",
    "client_name": "Sarah K.",
    "status": "published",
    "photo_mode": "before_after",
    "program_name": "12-Week Strength & Fat Loss",
    "program_duration_weeks": 12,
    "metrics": [
      { "category": "body_composition", "label": "Weight", "before": 172, "after": 150, "unit": "lbs", "featured": true },
      { "category": "body_composition", "label": "Body Fat", "before": 28, "after": 19, "unit": "%" },
      { "category": "strength", "label": "Deadlift", "before": 135, "after": 225, "unit": "lbs" },
      { "category": "measurements", "label": "Waist", "before": 34, "after": 29, "unit": "inches" }
    ],
    "testimonial": {
      "raw_text": "...",
      "structured_narrative": "...",
      "quotes": [
        { "text": "I actually kept it off this time.", "type": "results", "suggested_use": "website_hero" },
        { "text": "He never made me feel like I had to be perfect — just consistent.", "type": "process", "suggested_use": "testimonial_wall" },
        { "text": "For the first time in 10 years, I feel strong — not just thin.", "type": "emotional", "suggested_use": "social_caption" }
      ]
    }
  }
}
```

---

## 11. Non-Functional Requirements

### 11.1 Performance

- Dashboard time-to-interactive MUST be under 2 seconds on a fast 3G connection
- Card generation (Satori + Sharp) MUST complete in under 500ms p95
- Case study pages MUST achieve Lighthouse Performance score ≥ 85
- Widget initial script MUST be ≤ 50KB gzipped
- Widget time-to-display first transformation MUST be under 1 second on a reasonable connection

### 11.2 Availability

- Target uptime: 99.5% (allows ~3.6 hours/month of downtime)
- Vercel and Supabase both offer uptime SLAs that meet this target
- Status page SHOULD be provisioned in Phase 2

### 11.3 Security

- All traffic over HTTPS/TLS 1.2+
- Clerk / Supabase Auth (TBD) handles authentication tokens, session management, and OAuth flows
- Supabase RLS enforces row-level authorization at the database level
- Environment variables (API keys, service tokens) MUST NOT be committed to Git
- Dependency vulnerability scanning (GitHub Dependabot enabled)
- User-uploaded photos scanned for malware (Supabase Storage handles this)

### 11.4 Privacy

- GDPR-compliant data handling (even though initial launch is Canada/US, preparing for EU expansion)
- Clear privacy policy before launch; link in footer of every page
- Client data is owned and controlled by the coach; clients can request removal via the coach
- SweatReceipts does not sell, share, or use client data for any purpose beyond providing the product to the coach
- Analytics use privacy-respecting defaults (see 11.6)

### 11.5 Accessibility

- WCAG 2.1 AA compliance target for coach dashboard and client submission flows
- Keyboard navigation supported throughout
- Color contrast meets AA standards
- Screen reader-accessible labels on all form elements
- Cards include alt text generation for images where possible (Phase 2)

### 11.6 Data Retention

- Transformations retained indefinitely while the coach has an active subscription
- On subscription cancellation: 90-day grace period, then read-only access; data retained for 12 months before deletion
- Coach can export their data as CSV at any time (Phase 2)
- Client-submitted data inherits these retention rules (tied to coach's account lifecycle)

### 11.7 Browser Support

- **Coach dashboard:** Latest 2 versions of Chrome, Firefox, Safari, Edge on desktop
- **Client submission:** Mobile-first — iOS Safari 15+, Android Chrome (recent)
- **Widget:** Backward-compatible to browsers used on coaches' websites (typically 2–3 years of Chrome/Safari/Firefox/Edge)

### 11.8 Scalability

- MVP expected load: <500 coaches, <10,000 transformations, <1M widget impressions/month
- Architecture MUST support 10,000 coaches without fundamental re-architecting
- Card generation scales horizontally via Vercel Edge Functions
- Database scale-up path: Supabase Pro → Team → Enterprise as needed

### 11.9 Internationalization

- MVP is English-only (Canada/US launch)
- Architecture SHOULD support i18n (UI strings externalized, date/number formatting via Intl APIs) so it can be added in Phase 3+
- Metric units support both imperial (lbs, inches) and metric (kg, cm)

---

## 12. Technical Architecture

### 12.1 High-Level Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                         Users                                 │
│  ┌─────────────┐   ┌─────────────┐   ┌──────────────────┐     │
│  │   Coaches   │   │   Clients   │   │  Widget viewers  │     │
│  │ (dashboard) │   │(magic link) │   │  (embedded site) │     │
│  └──────┬──────┘   └──────┬──────┘   └────────┬─────────┘     │
└─────────┼─────────────────┼───────────────────┼───────────────┘
          │                 │                   │
          ▼                 ▼                   ▼
┌─────────────────────────────────────────────────────────────┐
│                    Vercel (Next.js App)                     │
│  ┌──────────────┐  ┌─────────────┐  ┌──────────────────┐    │
│  │  Dashboard   │  │ Submission  │  │  Public pages    │    │
│  │   (auth'd)   │  │   (magic)   │  │ (case studies)   │    │
│  └──────────────┘  └─────────────┘  └──────────────────┘    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │       API Routes + Edge Functions                    │   │
│  │  - Card generation (Satori + Sharp)                  │   │
│  │  - Public APIs (widget, case study)                  │   │
│  │  - Magic link creation / validation                  │   │
│  │  - AI processing orchestration                       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
          │                   │                   │
          ▼                   ▼                   ▼
┌──────────────┐   ┌────────────────┐   ┌──────────────────┐
│ Clerk /      │   │    Supabase    │   │  Anthropic /     │
│ Supabase     │   │  (DB, storage, │   │  OpenAI /        │
│ Auth (TBD)   │   │      RLS)      │   │  Gemini          │
└──────────────┘   └────────────────┘   └──────────────────┘

┌───────────────┐   ┌───────────────┐   ┌───────────────────┐
│ Lemon Squeezy │   │    Resend     │   │   Vercel Edge     │
│   / Stripe    │   │   (email)     │   │     (CDN)         │
└───────────────┘   └───────────────┘   └───────────────────┘
```

### 12.2 Tech Stack (Detailed)

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 14+ (App Router) | Server components, Edge Functions, OG image generation, Vercel-native |
| Hosting | Vercel | Best-in-class Next.js support, global edge network, simple solo-dev DX |
| Database | Supabase (PostgreSQL) | Managed Postgres, RLS, realtime, storage. Supabase Auth is also a candidate (see Auth row). |
| Auth | Clerk / Supabase Auth (TBD) | Clerk: superior Next.js integration, pre-built components, easy social login, handles MFA. Supabase Auth: already in stack, one fewer vendor, tight RLS integration. Decision deferred. |
| Payments | Lemon Squeezy (primary) or Stripe (alternate) | Lemon Squeezy handles global tax compliance; Stripe is more widely understood |
| Email | Resend | Modern API, great DX, 3K free emails/month, good deliverability |
| Image generation | Satori + Sharp | 100× lighter than Puppeteer, fast enough for edge deployment, supports Tailwind |
| AI | Anthropic Claude / OpenAI / Gemini (per-task TBD) | Each provider has strengths: Claude for long-form narrative and testimonial processing, OpenAI for structured extraction, Gemini for specific tasks where it outperforms or is cheaper. Architecture routes per task. |
| Widget | Custom Web Component + Shadow DOM | Style isolation, small bundle, works on any host site |
| Code hosting | GitHub | Standard; enables Dependabot, Actions, issue tracking |
| Monitoring (Phase 2) | Vercel Analytics + Sentry or similar | Performance and error tracking |

### 12.3 Why Standalone (No Integrations)

As documented in the blueprint, SweatReceipts does not integrate with coaching platforms (Trainerize, TrueCoach, My PT Hub) via API or Zapier. Rationale:

- Zero friction at signup (no "connect your account" step that breaks for half of users)
- Works for all coaches regardless of what platform they use (or don't use)
- Faster to build (no OAuth flows, webhooks, rate limits, maintaining breaking API changes)
- Broader market (addressable market = all fitness coaches, not a subset)

Integration requests from customers will be tracked as potential Phase 3+ features but are not required for product viability.

### 12.4 Card Generation Architecture

1. Coach or client submits transformation data
2. When the transformation is published or updated, a background job triggers card regeneration
3. The regeneration API route receives the transformation ID
4. Server-side:
   - Fetch transformation data, metrics, photos from Supabase
   - Fetch coach branding from `coaches` table
   - For each format (Instagram, Stories, LinkedIn):
     - Build a React/JSX component with the card layout
     - Pass to Satori → SVG
     - Pass SVG to Sharp → PNG
     - Upload PNG to Supabase Storage `cards` bucket
     - Record CDN URL in `assets` table
5. Return URLs to the client (for dashboard display)

Total time p95: under 1.5 seconds for all three formats.

### 12.5 Embedded Asset Architecture

Hosted assets (case study pages, wall of love, gallery widget) are served from SweatReceipts infrastructure but embedded on coach websites. Two serving mechanisms are used depending on the asset:

#### 12.5.1 Iframe-Served Assets (Case Study Pages and Wall of Love)

Case study pages and walls of love are full-page-style content. They're served via dedicated embed routes on sweatreceipts.com and embedded as iframes on coach sites.

```
<!-- On coach's website (e.g., yourdomain.com/success/sarah-k) -->
<iframe
  src="https://sweatreceipts.com/embed/coach/james-parker/sarah-k"
  width="100%"
  height="1800"
  frameborder="0"
  title="Sarah K. - 12-Week Transformation"
  loading="lazy">
</iframe>
```

**Server-side (Next.js app):**
1. Request arrives at `/embed/coach/[slug]/[transformation-slug]` (for case study) or `/embed/coach/[slug]/wall` (for wall of love)
2. Middleware validates the coach's subscription status:
   - `active`, `trial`, or `grace_period` → render full content
   - `cancelled`, `past_due` (after grace), or `archived` → render minimal placeholder
   - `paused` → render "paused" state (brand-preserved, friendly messaging)
3. Server-renders the content with coach branding applied
4. Response includes:
   - `X-Frame-Options` and `Content-Security-Policy: frame-ancestors *` to permit cross-origin embedding
   - `Cache-Control` headers for performance (short TTL to reflect subscription state changes)
5. Iframe content includes a small JavaScript snippet that uses `postMessage` to send height updates to the parent frame, enabling auto-resize

**Auto-resize pattern (inside iframe):**
```javascript
// Inside the embedded page
const sendHeight = () => {
  window.parent.postMessage(
    { type: 'sweatreceipts:resize', height: document.body.scrollHeight },
    '*'
  );
};
window.addEventListener('load', sendHeight);
new ResizeObserver(sendHeight).observe(document.body);
```

**Parent-side auto-resize (optional, enables fluid heights):**
Coaches embedding the iframe can optionally add a small listener script provided in the embed instructions:
```javascript
window.addEventListener('message', (e) => {
  if (e.data?.type === 'sweatreceipts:resize') {
    document.querySelector('iframe[src*="sweatreceipts"]').height = e.data.height + 'px';
  }
});
```

If the coach doesn't add the listener, the iframe uses a sensible default height (fixed px) that works for most content lengths.

#### 12.5.2 Web Component Gallery Widget

The gallery widget is a smaller, inline-friendly component that benefits from Shadow DOM style isolation and a lighter embed experience.

```html
<!-- On coach's website -->
<script src="https://sweatreceipts.com/widget.js" async></script>
<div data-sweatreceipts="coach-uuid"></div>
```

1. `widget.js` is a small loader (~25KB gzipped)
2. On page load, it finds all `[data-sweatreceipts]` elements
3. For each element, it creates a Web Component with Shadow DOM
4. The component fetches `/api/public/widget/[coach-uuid]` which returns:
   - Subscription status (so widget can gracefully degrade if inactive)
   - Coach branding (logo, colors)
   - Widget config (layout, metrics, max transformations)
   - Approved transformations (with photos, metrics, quote, case study link)
5. The component renders inside its shadow root (fully isolated from host page styles)
6. An impression is logged via a non-blocking beacon

The gallery widget is also available as an iframe for coaches on platforms where Web Components aren't well-supported or where they prefer the simpler embed.

#### 12.5.3 Subscription-Aware Degradation

All hosted embed endpoints MUST respect the coach's current subscription status:

| Status | Embed renders |
|--------|---------------|
| `trial`, `active`, `grace_period` | Full content |
| `paused` | "Currently paused" placeholder with coach branding preserved |
| `cancelled` (post-grace) | Minimal "This content is temporarily unavailable" placeholder |
| `past_due` | Full content (to avoid penalizing coaches for payment retries) |
| `archived` | 404 / placeholder |

This is a defining architectural property of the retention model — see Section 8.13.

### 12.6 AI Processing Pipeline

1. Client submits testimonial via magic link form
2. On submission, a server-side function:
   - Stores raw testimonial in `testimonials.raw_text`
   - Enqueues an AI processing job (can be in-request for MVP given low volume; move to a queue like Vercel Queue or Railway job for scale)
3. AI processing:
   - Call the configured AI provider (Anthropic / OpenAI / Gemini) with structured prompt:
     - Input: raw testimonial + transformation metrics
     - Task: produce (a) structured narrative for case study, (b) 2–3 extracted quotes tagged by type
     - Output: JSON schema-conforming response
   - Parse response; store in `testimonials.structured_narrative` and `quotes` table
4. Send notification to coach
5. Coach reviews in dashboard

Prompt engineering will be an iterative process; prompts SHOULD be stored in a versioned config file (not hardcoded) to enable easy experimentation.

### 12.7 Environments

- **Production:** sweatreceipts.com (Vercel Production deployment, Supabase Production project)
- **Staging:** staging.sweatreceipts.com (Vercel Preview or separate deployment, Supabase staging project)
- **Local:** developer machine, Supabase local Docker setup, Clerk development instance (if Clerk is selected)

### 12.8 CI / CD

- GitHub Actions for PR checks (lint, typecheck, build)
- Vercel auto-deploys `main` to production
- Vercel Preview deploys for every PR
- Supabase migrations via CLI (`supabase migration` workflow)

### 12.9 Observability (MVP and Phase 2)

**MVP:**
- Vercel build and runtime logs
- Supabase query performance dashboard
- Manual error surfacing (check Vercel logs)

**Phase 2:**
- Sentry or similar for error tracking
- Structured logging with request IDs
- Product analytics (Mixpanel, PostHog, or similar) — see Section 14

---

## 13. UX Principles & Design Requirements

### 13.1 Design Principles

**Principle 1: Speed over polish.**
The coach-driven workflow MUST feel fast. Every interaction should be snappy. Loading states should be minimal (< 500ms where possible). If a task can be done in one click or two, it should be.

**Principle 2: Progressive disclosure.**
Don't ask coaches to fill in every field upfront. Show essentials first; expose advanced options only when needed. A coach should be able to create a valid transformation with minimal input.

**Principle 3: Mobile-first for clients, desktop-first for coaches.**
The coach dashboard is primarily used on desktop (data entry, asset downloads). The client submission flow is primarily used on phone (photos, quick testimonial). Optimize accordingly.

**Principle 4: Template beats blank canvas.**
Every form should have reasonable defaults. Every card should have a template applied. Every testimonial should have structured prompts. Coaches don't want to design; they want to publish.

**Principle 5: Honest about AI.**
When content is AI-generated or AI-processed, the UI must indicate it clearly with an icon and label. Coaches should never feel deceived about what's automated.

### 13.2 Visual Design Direction (MVP-Appropriate)

- Clean, modern SaaS aesthetic
- Dark and light modes supported (dark default on dashboard; light default on client-facing pages)
- Primary color palette coach-configurable per workspace
- Default brand palette (for SweatReceipts marketing pages): energetic — likely a blend of deep green (strength, health), warm accent (results, energy), crisp white/neutrals
- Typography: modern sans-serif (system fonts for performance, or Inter via Google Fonts)
- Spacing: generous; breathing room > density

### 13.3 Card Template Design Requirements

Card templates MUST:

- Be readable at Instagram feed size (displayed at ~350px wide in feed)
- Have clear typographic hierarchy (client name, key metric, testimonial)
- Include the SweatReceipts verification badge subtly but visibly
- Support coach branding (logo in corner, primary color accent)
- Handle long client names, long metric labels, long testimonial excerpts gracefully (truncation with ellipsis)
- Work with all three photo modes

### 13.4 Case Study Page Design Requirements

- Reads like a quality blog post, not a data dump
- Clear sections: intro, photos, metrics, narrative, testimonial, CTA
- Mobile-responsive (single column on phone)
- OpenGraph meta tags for rich social sharing previews
- Visible attribution to SweatReceipts at the bottom (can be removed on Agency white-label tier)

### 13.5 Client Submission UI Requirements

- Multi-step form with progress indicator
- Each step fits on one mobile screen without scrolling (where possible)
- Large tap targets (min 44×44 px per Apple/Google guidelines)
- Clear, reassuring copy — this client is helping their coach, not being sold to
- Privacy language is clear and prominent

### 13.6 Empty States

- Dashboard with no transformations: prominent "Create your first transformation" CTA with sample preview
- Transformation with no testimonial: clear "Request from client" or "Add manually" options
- Widget with no published transformations: placeholder text "Your transformations will appear here once approved"

### 13.7 Error States

- All errors MUST have human-readable copy (no raw error codes)
- Recoverable errors should offer a path forward ("Try again," "Contact support")
- Form validation errors show inline, not modal
- Global errors (auth failure, network outage) show a banner with retry option

---

## 14. Analytics & Event Taxonomy

### 14.1 Analytics Tooling

MVP: Minimal — use Vercel Analytics for page views, plus built-in user analytics from the chosen auth provider (Clerk or Supabase).

Phase 2: Adopt product analytics platform (PostHog, Mixpanel, or Amplitude). PostHog is a likely candidate given its open-source option and feature flagging capabilities.

### 14.2 Core Events to Track

**Coach lifecycle:**
- `coach_signed_up` — sign-up completed
- `coach_onboarding_completed` — finished workspace setup
- `coach_first_transformation_created` — created first transformation
- `coach_first_asset_downloaded` — downloaded first card
- `coach_widget_embedded` — embed code copied (proxy for installation)
- `coach_upgraded` — moved to paid tier
- `coach_churned` — subscription cancelled

**Transformation lifecycle:**
- `transformation_created` — new transformation started
- `transformation_published` — moved to published state
- `transformation_testimonial_requested` — magic link sent to client
- `transformation_testimonial_received` — client submitted testimonial
- `transformation_approved` — coach approved after client submission
- `card_downloaded` — specific card format downloaded
- `case_study_link_copied` — case study URL copied
- `quote_copied` — specific quote copied

**Widget:**
- `widget_loaded` — widget instance loaded on a host page
- `widget_transformation_viewed` — a transformation card appeared in viewport
- `widget_cta_clicked` — user clicked through to case study page

**Client-side (on submission interface):**
- `magic_link_opened` — client opened their link
- `submission_step_completed` — each step completion
- `submission_abandoned` — session started but not completed
- `submission_completed` — full submission sent

### 14.3 Key Funnel Metrics

- **Sign-up to first transformation:** % of sign-ups who create a transformation
- **Testimonial request to submission:** % of magic links that result in a completed submission
- **Free trial to paid:** % of trials that convert to Active, Pro, or Agency
- **First transformation to fifth:** % of coaches who reach 5 transformations (predictor of retention)
- **Widget embed to impression:** % of coaches whose widget is actually installed and loading

### 14.4 Privacy-Respecting Analytics

- No third-party cookies
- Minimal fingerprinting
- Widget impression tracking MUST NOT track individual visitors across sites
- All analytics respect Do Not Track browser signal

---

## 15. Phased Delivery

Per Lance's preference, delivery is described in **phases** rather than time-bounded sprints. Each phase is defined by scope and exit criteria.

### 15.1 Phase 1 — MVP Launch

**Scope:**
- Coach sign-up, onboarding, workspace configuration
- Coach-driven transformation creation flow
- Hybrid mode (coach data + client testimonial via magic link)
- Client-driven mode (full client submission)
- Three photo modes (before/after, lifestyle, data-only)
- Fitness metric model (all six categories)
- AI testimonial processing (Anthropic / OpenAI / Gemini, per-task TBD) → structured narrative + quote extraction
- Two card templates (photo-focused + data-focused)
- Card generation in three formats (Instagram, Stories, LinkedIn) — downloadable
- Case study pages: hosted on SweatReceipts + iframe-embeddable on coach's domain
- Wall of Love: configurable, iframe-embeddable aggregated testimonial page
- Quote extraction and display in dashboard
- Gallery widget: Web Component + iframe options
- Subscription management: Free, Active ($15/mo with 2 transformations included + $15 overage), Pro ($79/mo unlimited), Agency ($149/mo white-label + team)
- Annual billing option with ~20% discount
- Subscription-aware degradation of hosted assets (active/trial/grace → full content; cancelled/paused → placeholder)
- Deactivation UX (impact screen, downgrade/pause alternatives, honest cancellation)
- Email notifications (signup, testimonial received, trial ending, overage charged)
- Transformation approval workflow

**Explicitly deferred to Phase 2+:**
- Social media captions (AI-generated)
- Video script generation
- PDF case study export
- AI voice testimonial collection
- Pause subscription feature (Phase 2 if not MVP)
- Results portfolio aggregator page
- Content calendar view
- White-label deep customization
- CSV import/export
- Advanced analytics dashboard
- Team member seats (Agency tier ships with basic single-seat Agency; multi-seat in Phase 2)

**Exit criteria:**
- All MUST requirements in Sections 8–11 implemented
- End-to-end flows (9.1–9.10) functional, including deactivation flow
- Hosted assets (case study, wall of love, gallery) all iframe-embeddable on coach's domain
- Subscription-aware degradation verified for all hosted asset types
- Payments processing successfully for at least one real customer (annual and monthly billing both tested)
- Overage billing working for Active tier
- Deployed to production domain sweatreceipts.com
- Basic documentation/help center with at minimum: getting started, FAQ, embed instructions for major platforms, privacy policy, terms of service

### 15.2 Phase 2 — Asset Library Expansion

**Scope:**
- Social media captions (Instagram, LinkedIn, Facebook) — AI-generated
- Video script / talking points generator
- AI voice testimonial collection via Retell.ai or similar
- Pause subscription feature (alternative to cancellation)
- Additional card templates (expand from 2 to 5+)
- Extended widget customization (colors, layout, metrics displayed)
- Extended Wall of Love customization (filtering, advanced layouts)
- "Transformation Tuesday" scheduler (queue cards for future publication reminders)
- Basic analytics dashboard for coaches (widget impressions, card downloads, case study views, wall of love views)
- Client approval review flow (client can see AI-processed version before publishing)
- Email reminder system for pending testimonials
- CSV export of transformation data
- Multi-seat support for Agency tier

**Exit criteria:**
- Social captions, video scripts, and AI voice features available to Pro tier
- Pause subscription feature live
- Coach analytics dashboard live with at least 5 metrics
- At least 2 new card templates added

### 15.3 Phase 3 — Portfolio, PDFs, & Advanced Features

**Scope:**
- Public "Results Portfolio" aggregator page (sweatreceipts.com/coach/[slug])
- PDF case study export (coach-branded)
- Content calendar view (scheduling UI for all assets)
- CSV bulk import of historical transformation data
- Agency tier features: white-label (custom domain), team member seats
- AI monthly transformation report
- Advanced permission management
- Integrations (optional, demand-driven): Zapier, Trainerize webhook, TrueCoach
- Client-initiated data removal workflow

### 15.4 Phase 4+ — Expansion

Post-Phase 3 considerations (priorities TBD based on customer feedback):

- Expansion to adjacent coaching niches (life coaches, business coaches) — likely via a "metric pack" architecture
- International expansion (UK, Australia, EU)
- Mobile native apps (iOS/Android) for coaches
- Direct social media publishing (Instagram, LinkedIn APIs)
- API for third-party developers
- Affiliate program infrastructure

---

## 16. Success Metrics

### 16.1 North Star Metric

**Monthly Active Coaches with at least one transformation created in the last 30 days.**

This metric captures both acquisition (new coaches using the product) and retention (coaches continuing to find value). A coach who signs up and never creates a transformation is not a success; a coach who creates regularly is.

### 16.2 Leading Indicators

- **Activation rate:** % of sign-ups who create at least one transformation
  - Target: 50%+
- **Testimonial completion rate:** % of magic links sent that result in completed submissions
  - Target: 50%+
- **Time to first card:** Median time from sign-up to first downloaded card
  - Target: < 24 hours
- **Assets per transformation:** Average number of assets generated per published transformation
  - Target: 4+ in MVP (card formats + case study + quotes); 7+ in Phase 2

### 16.3 Business Metrics

- **MRR:** Monthly Recurring Revenue
- **ARR:** Annual Recurring Revenue (MRR × 12)
- **Paid conversion rate:** % of free trials that convert to paid
  - Target: 25%+
- **Tier mix:** % of paid customers on each tier
  - Target: healthy distribution with Active as the retention floor and Pro as the revenue driver
  - Hypothesis: ~40% Active, ~50% Pro, ~10% Agency once mature
- **Churn rate:** % of paid customers who cancel per month
  - Target: < 5% monthly for first 6 months; trending below 3% as library grows
- **LTV:CAC:** Lifetime value to customer acquisition cost ratio
  - Target: > 3:1

### 16.4 Retention Metrics

Given the retention-architecture focus of this product, these metrics warrant specific attention:

**Subscription state metrics:**
- **Monthly churn rate** by tier (Free, Active, Pro, Agency)
- **Annual subscriber share:** % of paid customers on annual billing
- **Pause-instead-of-cancel rate:** % of cancellation initiations that resolve as pauses (Phase 2 metric)
- **Downgrade rate:** Pro → Active and Agency → Pro moves (indicator of price sensitivity without full churn)
- **Resubscription rate during grace period:** % of cancelled coaches who resubscribe within the 90-day grace window

**Hosted asset engagement (the retention mechanism):**
- **Embed installation rate:** % of paid coaches whose hosted assets (case study, wall of love, gallery) are being loaded on external domains — proxy for real installation
- **Unique referring domains per coach:** Distribution of how many of a coach's pages actually embed SweatReceipts content (higher = more retention dependency)
- **Hosted asset load volume:** Total iframe/widget loads per month per coach (engagement indicator)
- **Wall of love views:** Because this tends to be the coach's primary conversion page, tracking unique views is important

**Usage-based indicators (tied to pricing model):**
- **Transformations per coach per month:** Distribution; identify Active-tier coaches creating enough volume to warrant Pro upgrade
- **Overage charges per Active customer:** Average $15 overage charges billed per month — revenue indicator AND churn risk signal (too many overages = upgrade friction)
- **Active → Pro upgrade rate:** % of Active subscribers who upgrade within 3/6/12 months
- **Cold Active subscribers:** Active customers with zero transformations for 2+ months (churn risk flag)

**Leading retention indicators:**
- **Time to first embed:** Days from signup to first iframe install on external domain
- **Time to first transformation:** Should correlate with time to first embed
- **Correlation between transformation count and churn:** Hypothesis — coaches with 10+ transformations churn at < 2%
- **Correlation between embed count and churn:** Hypothesis — coaches with 3+ embeds on their domain churn at < 1.5%
- **30/60/90-day retention:** Cohort retention curves by acquisition channel and tier

### 16.5 Product Health Metrics

- **Card generation success rate:** Target > 99.5%
- **AI processing success rate:** Target > 99%
- **Widget load success rate:** Target > 99%
- **Error rate on public endpoints:** Target < 0.5%

### 16.6 Qualitative Metrics

- NPS from paying coaches (surveyed quarterly)
- Case studies and testimonials from SweatReceipts users (dog-food the product)
- Support ticket themes and frequency

---

## 17. Launch Strategy

### 17.1 Pre-Launch (Customer Development)

Leverage Lance's position at Precision Nutrition to conduct pre-launch customer discovery:

1. Interview 10–20 PN-certified coaches (with internal stakeholder approval)
2. Show mockups and early prototypes; gather feedback on:
   - Product concept fit
   - Pricing sensitivity
   - Missing features that would be deal-breakers
   - Language and terminology that resonates
3. Identify 3–5 coaches willing to be beta customers

### 17.2 Alpha Release

- Closed alpha with hand-picked coaches from PN network
- Free access in exchange for detailed feedback
- Iterate on highest-friction points
- Gather quotes and initial case studies for marketing

### 17.3 Beta Release

- Open beta with a simple landing page waitlist
- Invite admits in batches of 20–50 to manage support load
- Paid beta (full pricing) to validate willingness to pay
- Public beta begins before feature complete; iteration continues

### 17.4 Public Launch

**Primary distribution channel — Precision Nutrition partnership:**
- Proposal to PN leadership for formal partnership (pricing TBD)
- Options include:
  - PN recommends SweatReceipts to all certified coaches (lightweight endorsement)
  - PN becomes an equity partner or revenue share partner (deeper structural relationship)
  - SweatReceipts integrates into PN's coaching tools ecosystem
- Negotiation will depend on PN's strategic interest
- [OQ-03] Which partnership structure does PN leadership find most attractive?

**Secondary distribution channel — fitness YouTube partnerships:**
- Target anchor partners: Jonathan Goodman (PTDC / Online Trainer Academy), Jill Coleman (JillFit), Two-Brain Business (Chris Cooper)
- Partnership structure: 30–40% recurring revenue share for anchor partners
- Pitch: "Not a sponsorship — a real business partnership"
- Modeled on TweetHunter / JK Molina case

**Tertiary distribution — direct outreach and content:**
- LinkedIn posts from Lance's personal account (fitness coaching industry leverage)
- Guest appearances on fitness business podcasts
- SEO-optimized content on sweatreceipts.com/blog (coaches searching for "how to get client testimonials," "transformation marketing," etc.)
- Instagram presence demonstrating the product in action

### 17.5 Launch Metrics

- **Pre-launch:** 100+ waitlist signups, 5+ alpha coaches, 3+ qualitative interviews
- **Beta (Phase 1 exit):** 25 paying customers, ≥ 3 published case studies about SweatReceipts usage
- **6 months post-launch:** 100 paying customers, $5K+ MRR, 1 anchor YouTube partnership signed, PN partnership formalized or discontinued

### 17.6 Marketing Assets Required for Launch

- Landing page (sweatreceipts.com) with value proposition, demo video, pricing, testimonials, waitlist signup
- Product demo video (90–120 seconds, screencast walkthrough)
- 3–5 sample transformation cards (generated by the product itself — dog food)
- Case study page demonstrating the product on Lance's own content or a beta coach's content
- 10 short-form social posts introducing the product
- One long-form Twitter/LinkedIn thread announcing launch
- Email announcement template for PN network (if partnership confirmed)

---

## 18. Risks & Mitigations

| # | Risk | Likelihood | Impact | Mitigation |
|---|------|-----------|--------|------------|
| R1 | Precision Nutrition partnership does not materialize | Medium | High | Build independently as if no partnership existed. Partnership is an accelerant, not a foundation. YouTube anchor partners and organic growth must work independently. |
| R2 | Coaches find the workflow too slow or clunky | Medium | High | Prioritize Speed Principle in design. Conduct usability testing before and during alpha. Measure time-to-first-card obsessively. |
| R3 | AI-processed testimonials feel unnatural or lose the client's voice | Medium | Medium | Prompt engineering is critical; iterate heavily. Preserve verbatim quotes. Provide a "raw testimonial" view for coaches who want unprocessed text. |
| R4 | Trainerize or TrueCoach adds a "showcase" feature natively | Medium | Medium | Their core product is elsewhere; their feature would be generic. Move fast, build fitness-specific depth. Consider integrating with them rather than competing (Phase 3). |
| R5 | Generic testimonial tools (Senja) add fitness-specific features | Low | Medium | They serve SaaS/e-commerce; fitness is a niche pivot for them. Our depth (body comp, strength, before/after, AI voice, aggregate gallery) is hard to bolt on. |
| R6 | Before/after photos create privacy or legal issues | Medium | High | Clear permission framework in client submission flow. Mandatory permission checkboxes. Privacy policy explicitly covers photo handling. Client can request removal via coach. |
| R7 | Coaches don't trust AI-generated content | Low | Medium | Transparency UI (clearly labeled AI content). "See original" option. Coach always reviews before publishing. |
| R8 | Clients don't complete testimonial submissions | High | Medium | Structured prompts (not open-ended). Mobile-optimized UI. Reminder emails. AI voice option in Phase 2 to reduce friction. |
| R9 | Payment processor (Lemon Squeezy / Stripe) disputes or fraud | Low | Low | Standard SaaS protections; both processors handle this well. |
| R10 | AI costs exceed revenue | Low | Low | Sonnet 4.6 is cost-effective. Per-transformation cost estimated at <$0.10. Not a constraint at current pricing. |
| R11 | Solo developer burns out or faces blocker | Medium | High | Maintain a lean MVP. Cut aggressively. Use managed services (Supabase, Vercel, Clerk / Supabase Auth) to minimize DevOps burden. Document as you go. |
| R12 | Competitive response from a well-funded entrant | Low | High | Speed to market. Niche depth. Community relationships (PN, anchor partners). Asset library compounds defensibility over time. |
| R13 | "Got what I came for" churn — coaches batch-create assets for existing clients then cancel | High | High | Core retention architecture addresses this: (1) Hosted assets (case study pages, wall of love, gallery widget) embedded on coach's domain break if they cancel — cancellation is actively costly. (2) Low $15/mo Active tier removes the "why am I paying this?" friction during dormant months. (3) Per-card overage pricing captures burst revenue without requiring Pro upgrade. (4) Deactivation UX shows concrete impact and offers pause/downgrade alternatives. See Section 8.13 for full detail. |
| R14 | Coaches refuse to embed iframes on their site (security concerns, platform restrictions) | Low | Medium | Iframe embedding is standard on Squarespace, Wix, Webflow, WordPress. Provide clear instructions for each major platform. Offer direct-link alternatives (share sweatreceipts.com URL) for coaches who can't embed. Web Component option also available. |
| R15 | Subscription-aware degradation breaks coach sites in visible, embarrassing ways | Medium | Medium | Graceful placeholder content (not blank, not broken) when subscription is inactive. 90-day grace period after cancellation before placeholders appear. Clear email warnings 7 and 3 days before grace period ends. Easy one-click resubscription. |

---

## 19. Out of Scope

Explicitly out of scope for Phase 1 (and in many cases, Phases 2 and 3):

- Direct social media publishing (Instagram, LinkedIn API integrations)
- Coaching platform integrations (Trainerize, TrueCoach, My PT Hub APIs)
- Zapier / Make / n8n integrations
- Mobile native apps (iOS / Android)
- Real-time collaboration on a transformation (multiple coaches editing simultaneously)
- Client progress tracking over time (this is a coaching platform's job)
- Nutrition meal planning, workout programming, or any ongoing coaching delivery
- Automated before/after photo alignment, cropping, or enhancement
- Body composition estimation from photos (AI-driven body analysis)
- Legal consent document generation
- Automated HIPAA compliance (health data is out of scope for MVP; metrics are fitness-specific, not medical)
- Affiliate program infrastructure (Phase 3+)
- API for third-party developers (Phase 4+)
- Multiple languages / localization (English-only for launch)
- Multiple currencies (USD/CAD; billing in USD for simplicity)
- Advertising / advertising revenue model
- Marketplace or coach directory features within SweatReceipts
- Client-to-coach discovery/matching

---

## 20. Open Questions

Each question is tagged for tracking. These should be resolved before or during the relevant phase of implementation.

**[OQ-01] Payment processor choice: Lemon Squeezy or Stripe?**
Lemon Squeezy handles global tax compliance (Merchant of Record) which simplifies solo operations significantly. Stripe has better ecosystem support and is more widely known. Recommendation: Lemon Squeezy for MVP; revisit if it doesn't meet needs.

**[OQ-02] Client-initiated data removal workflow**
For MVP, client removal requests go through the coach manually. Should we build a formal client-initiated workflow in Phase 2 or defer to Phase 3+? Legally, GDPR and CCPA both allow users to go through the data controller (coach), but direct client control improves trust.

**[OQ-03] Precision Nutrition partnership structure**
What partnership form does PN leadership find most attractive? Endorsement? Revenue share? Equity? Integration? This is a conversation Lance needs to have with the PN CEO and with John Berardi.

**[OQ-04] Pricing validation**
The proposed pricing structure ($15 Active with 2 included + $15/card overage, $79 Pro unlimited, $149 Agency, plus aggressive annual discounts) is strategically motivated but unvalidated. Pre-launch interviews through the PN coach directory should include:
- Reaction to the tiered pricing model
- Perceived value of hosted assets vs. downloadable cards
- Sensitivity to per-card overage charges (friction? fair?)
- Willingness to commit to annual billing
- Price points that feel "too cheap" or "too expensive"

Specific numbers ($15, $79, $149, overage amounts) should be treated as hypotheses to validate, not commitments.

**[OQ-05] Card template designs**
The PRD specifies "two templates at launch" but exact visual design is TBD. Needs a design pass (professional designer or Lance himself). Existing mockups (mockup-asset-transformation-cards.jsx) are strong starting points.

**[OQ-06] Brand voice and messaging**
SweatReceipts the name is playful and fitness-culture-native. Does the product voice match that tone? More serious and professional? Needs a brand voice document before landing page copy is written.

**[OQ-07] Default widget layout**
Should the widget default to a grid (showcasing many transformations) or a featured single transformation? User testing with coaches will resolve.

**[OQ-08] Case study page structure — AI-written vs. template-filled?**
Current plan: AI generates structured narrative from raw testimonial + metrics. Alternative: template-based page with coach-configurable sections. AI approach is more magical but risks inauthenticity. Template approach is more controllable but more work for the coach. Needs prototype testing.

**[OQ-09] Magic link security model**
Current plan: tokenized URLs, 14-day expiration, one-time use (consumed on first successful submission). Should we add email verification (type in email before accessing the form) for additional security? Adds friction; probably not for MVP.

**[OQ-10] Free tier generosity**
Currently specified: 3 transformations lifetime on Free tier. Too restrictive (coaches can't meaningfully try the product)? Too generous (reduces urgency to upgrade)? Needs A/B testing post-launch.

**[OQ-11] What constitutes a "good" generated quote?**
The AI quote extraction quality will determine how much coaches trust the product. Need an evaluation framework: human rating of AI-generated quotes against the raw testimonial. Possibly an internal benchmark dataset before launch.

**[OQ-12] Coach-to-coach referrals (affiliate program)**
Not in Phase 1. When should this be added? Phase 2 or Phase 3? Depends on organic growth rate and coach word-of-mouth observed post-launch.

**[OQ-13] Handling transformations with no testimonial**
If a coach uses coach-driven mode and never requests a testimonial, the case study page will be missing the testimonial section. Do we (a) hide the section, (b) show a placeholder, (c) hide the case study page entirely? Recommendation: hide the section but still publish the page.

**[OQ-14] AI model abstraction specifics**
The architecture MUST support model experiments. What's the right abstraction — a config file mapping task types to models? A feature flag system? LangChain or direct API calls? Recommendation: direct API calls with a simple config file for MVP; move to a more sophisticated system only if multiple teams or heavy experimentation requires it.

**[OQ-15] Customer support model**
Email support only for MVP? Live chat in Phase 2? Self-serve help center from day one? What's Lance's bandwidth as a solo founder?

**[OQ-16] Pause subscription — MVP or Phase 2?**
The retention architecture benefits significantly from a pause option in the deactivation flow. Building it requires billing integration work (pausing rather than cancelling in Stripe/Lemon Squeezy). Is the retention impact worth including in MVP, or is "downgrade to Active" sufficient as the primary alternative to cancellation at launch?

**[OQ-17] Iframe vs Web Component for Wall of Love**
Wall of Love is specified as iframe-embedded because it's a full-page aggregate. But a Web Component with Shadow DOM would offer better SEO for the coach (the content would be indexed within the coach's page) and smoother style integration. Is iframe the right default, or should Web Component be offered as a primary option?

**[OQ-18] Grace period duration**
90 days of grace period (hosted assets continue serving after cancellation) is generous — supports resubscription without visible site breakage. But it also delays the retention mechanism. Should this be shorter (30 days)? Longer (6 months)? Configurable per tier?

**[OQ-19] Overage billing model — charge immediately or monthly?**
When an Active-tier coach creates their 3rd transformation (first overage), do we:
(a) Charge $15 immediately to their card on file, with clear consent UX
(b) Accumulate overages and charge at end of billing period
Option (a) is transparent but creates friction. Option (b) is smoother but could create "surprise bill" issues. Recommendation: Option (b) with a clear in-product meter showing current-period overage accumulation. Needs validation.

**[OQ-20] Free tier scope**
Current spec: 1 transformation lifetime, SweatReceipts-branded hosted URLs only, no coach-domain embedding. Is this restrictive enough to drive upgrades without being useless? Should Free tier allow iframe embedding (even with SweatReceipts branding visible)? Needs A/B testing post-launch.

---

## 21. Glossary

**Anchor Partner** — A YouTube or media creator with whom SweatReceipts has a deep revenue-share partnership (typically 30–40% recurring). Modeled on the TweetHunter / JK Molina relationship.

**Asset** — Any marketing output generated from a transformation: transformation card, case study page, extracted quote, widget entry. Phase 2+ expands this to include social captions, video scripts, PDFs.

**Asset Library** — The collection of all assets generated across a coach's transformations. The core product concept.

**Case Study Page** — A public web page on sweatreceipts.com/coach/[slug]/[transformation-slug] that presents a single transformation in depth.

**Client** — A person being coached. Entity owned by a single coach. Not a SweatReceipts user in the sense of having an account; interacts only via magic links.

**Client-Driven Mode** — Collection mode where the client submits all data (metrics, photos, testimonial) via a self-service form.

**Coach** — The primary SweatReceipts user. Pays a subscription, owns a workspace, creates transformations.

**Coach-Driven Mode** — Collection mode where the coach enters all data directly. Fastest path to a card. Primary and default flow.

**Hybrid Mode** — Collection mode where the coach enters metrics and photos (coach-driven) then requests a testimonial from the client via magic link.

**Magic Link** — A tokenized URL sent via email that grants a client one-time access to a submission form without requiring an account.

**Metric** — A single measurable data point (weight, body fat, deadlift) with a before value, an after value, and optional unit.

**Photo Mode** — One of three layouts for transformation cards: before/after, lifestyle (single photo), or data-only (no photos).

**Transformation** — The central entity in SweatReceipts. Represents a client's before/after journey with metrics, photos, and optionally a testimonial. Each transformation produces multiple assets.

**Testimonial** — Client-submitted narrative about their experience. Processed by AI into a structured case study narrative and extracted standalone quotes.

**Widget** — The embeddable transformation gallery that coaches install on their own websites. Updates automatically as new transformations are added.

**Workspace** — A coach's account space in SweatReceipts. Includes branding, clients, transformations, and subscription.

---

**End of PRD**
