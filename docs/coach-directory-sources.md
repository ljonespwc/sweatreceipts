# Post-PN Coach Directory Sources

Working notes for possible coach directories after the Precision Nutrition scrape.

The goal is not to use directory-owned contact flows like `Send Message`, `Contact Coach`, `Get Email`, or phone reveal buttons. The useful path is:

1. Capture public directory profile data.
2. Save the coach's listed website and public social links.
3. Enrich the coach's own website to find a usable contact email or contact page.
4. Create Gmail drafts for Lance to review and send manually.

## Ranking

| Priority | Source | Initial read |
| --- | --- | --- |
| 1 | Health Mindset Certified Coach Directory | Best PN-adjacent source. Public rows expose rich coach/business context and many website/social links. |
| 2 | Health Coachery | Strong independent health coach fit with profile pages, websites, tags, locations, and social links. |
| 3 | AIP Certified Coach Directory | Strong niche source for autoimmune/nutrition-focused practitioners. |
| 4 | NBHWC Find a Coach | High credential quality, but should be handled carefully and personally. |
| 5 | CoachDigger | Technically clean and contact-rich, but more personal trainer / sports coach oriented. |
| 6 | FIT Coach Directory | Large dataset, but lower ICP fit and more WhatsApp/international fitness oriented. |
| 7 | Gymless Personal Trainers Directory | Weakest first pass; mostly a location/category shell unless deeper profile pages are found. |

## Health Mindset Certified Coach Directory

URL: `https://www.healthmindsetcert.com/certified-coach-directory`

This looks like the strongest next source. Public rows include:

- Name
- Location
- HMCC certification level
- Other certifications, often including PN, NASM, ISSA, GGS, or similar
- Education
- Occupation
- Expertise
- Instagram, LinkedIn, YouTube, and website links when provided

This is highly aligned with SweatReceipts because the audience is behavior-change, nutrition, fitness, and mindset coaching. Many rows look like independent coaches or small coaching businesses.

Suggested first-pass scrape:

- Name
- Location
- HMCC level
- Other certifications
- Occupation
- Expertise
- Website URL
- Instagram / LinkedIn / YouTube URLs

Then run website enrichment against the listed website URLs.

## Health Coachery

URL: `https://www.healthcoachery.com/`

Strong source. The directory exposes public profile pages with:

- Business name
- Coach title
- Tags/specialties
- Description
- Location
- Website
- Instagram
- Sometimes schedule/practice details

This looks like a consumer-facing directory for independent health coaches, which fits the current validation audience well.

Suggested first-pass scrape:

- Business name
- Coach/title line
- Profile URL
- Website URL
- Social URLs
- Location
- Tags
- Description excerpt

Then enrich the coach's own website for email/contact details.

## AIP Certified Coach Directory

URL: `https://directory.aipcertified.com/`

Strong but more niche. Profiles are useful when the target segment is autoimmune, nutrition, gut health, functional nutrition, or related coaching. Public profiles can include:

- Name
- Business name
- Location
- Website
- Appointment/scheduling link
- Social links
- Practice type
- Credentials
- Long bio/about content

Some direct contact methods are behind directory-owned messaging or reveal controls, so the better workflow is to collect the coach's website and enrich from there.

Suggested first-pass scrape:

- Name
- Business name
- Profile URL
- Website URL
- Scheduling URL
- Social URLs
- Location
- Practice type
- Credentials
- About excerpt

## NBHWC Find a Coach

URL: `https://members.nbhwc.org/search/custom.asp?id=6956`

High credential quality and likely very relevant coaches. The page states that the directory is for personal use and not for marketing or solicitation, so this should be handled more carefully than a bulk campaign source.

Lance's current use case is personal founder research: finding coaches to talk with about testimonials and client-proof workflows. If we use this source, keep it thoughtful and avoid aggressive automation.

Recommended approach:

- Use it as a careful personal-research source.
- Prefer profiles with public websites.
- Do not depend on directory-owned messaging or contact controls.
- Follow public coach websites and enrich those sites for contact emails/contact pages.
- Keep batches smaller and more deliberate than broad PN-style enrichment.

## CoachDigger

URL: `https://coachdigger.com/`

Technically clean and easy to inspect. Profiles can expose:

- Name
- Location
- Categories
- Bio
- Email
- Phone
- Website
- WhatsApp
- Instagram, Facebook, X, YouTube, LinkedIn

The dataset is smaller and skews more personal trainer / sports coach than nutrition or health coach. It could be useful later if the outreach expands beyond PN-style nutrition/health coaches.

Suggested use:

- Later scrape, after Health Mindset, Health Coachery, and AIP.
- Filter toward online coaches, nutrition coaches, functional training, wellness, and US/Canada where possible.

## FIT Coach Directory

URL: `https://fitcoachs.org/directory/`

Large dataset, but lower current ICP fit. Public rows expose:

- Name
- Country
- FIT membership type
- Industry
- Professional specialty
- Years of experience
- Company name
- Languages
- User location
- WhatsApp number
- Last login

The first pass skewed heavily Africa/international and fitness-instructor oriented. It may still be useful eventually, but it is not the first place to spend scraper time for SweatReceipts validation.

## Gymless Personal Trainers Directory

URL: `https://gymless.org/personal-trainers-directory/`

Weakest first pass. The page appears mostly like a country/state/city browsing shell plus listing submission information. It did not expose rich coach profile data in the initial audit.

Deprioritize unless we find actual profile/city pages with coach websites or contact links.

## Practical Next Step

When ready to build the next scraper, start with a small audit of Health Mindset:

1. Confirm whether the full directory data is rendered in the initial HTML or client-side only.
2. Capture 20-50 rows into a local sample file or SQLite table.
3. Check what percentage have websites.
4. Run the existing website enrichment style against those websites.
5. Review the resulting lead quality before building a full import.

Keep this separate from PN until the sample quality is proven.
