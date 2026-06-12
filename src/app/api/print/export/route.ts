import { NextResponse } from "next/server";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
import { cardThemes } from "@/components/mockups/transformation-card";
import {
  parseCardType,
  parseFormat,
  parsePayload,
} from "@/lib/receipt-printer/schema";
import { stashRenderJob } from "@/lib/receipt-printer/store";
import { allowRender, clientIp } from "@/lib/receipt-printer/ratelimit";

/* ============================================
   RECEIPT PRINTER — PNG export
   --------------------------------------------
   Stashes the render job, opens the bare
   /print/render/[token] page in headless
   Chromium at the exact card dimensions, and
   returns the screenshot. Real Chromium renders
   the same component tree as the live preview —
   glass blur, oklch, masks and all.
   ============================================ */

export const maxDuration = 60;

const DIMENSIONS = {
  square: { width: 1080, height: 1080 },
  story: { width: 1080, height: 1920 },
} as const;

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "card"
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const payload = parsePayload(body.payload);
  const card = parseCardType(body.card);
  const format = parseFormat(body.format);
  const theme =
    typeof body.theme === "string" &&
    cardThemes.some((t) => t.slug === body.theme)
      ? body.theme
      : null;

  if (!payload || !card || !format || !theme) {
    return NextResponse.json(
      { error: "Please fill in the required fields." },
      { status: 400 }
    );
  }

  if (!(await allowRender(clientIp(request)))) {
    return NextResponse.json(
      {
        error:
          "That's a lot of receipts for one day. Want unlimited cards without the watermark? Grab one of the first 100 spots.",
      },
      { status: 429 }
    );
  }

  const token = await stashRenderJob({ payload, card, format, theme });
  const origin = new URL(request.url).origin;
  const { width, height } = DIMENSIONS[format];

  let browser: Awaited<ReturnType<typeof puppeteer.launch>> | null = null;
  try {
    browser = await puppeteer.launch({
      args: chromium.args,
      // CHROMIUM_EXECUTABLE_PATH overrides the bundled binary for local dev.
      executablePath:
        process.env.CHROMIUM_EXECUTABLE_PATH ||
        (await chromium.executablePath()),
      headless: true,
    });

    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    // Forward the caller's cookies so the internal render navigation works
    // on protected Vercel preview deployments (carries _vercel_jwt).
    // Same-origin only; a no-op in production.
    const cookie = request.headers.get("cookie");
    if (cookie) {
      await page.setExtraHTTPHeaders({ cookie });
    }
    await page.goto(`${origin}/print/render/${token}`, {
      waitUntil: "networkidle0",
      timeout: 30_000,
    });
    // networkidle0 covers fetches; fonts and image decode finish after.
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.decode().catch(() => undefined)
        )
      );
    });

    const png = await page.screenshot({ type: "png" });
    const filename = `receipt-${slugify(payload.clientName)}-${card}-${format}-${theme}.png`;

    return new Response(Buffer.from(png), {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[receipt-printer] export failed:", err);
    return NextResponse.json(
      { error: "The printer jammed. Please try again." },
      { status: 500 }
    );
  } finally {
    await browser?.close().catch(() => undefined);
  }
}
