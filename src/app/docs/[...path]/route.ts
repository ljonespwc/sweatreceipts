import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path: requestedPath } = await context.params;

  if (requestedPath.join("/") !== "go-to-market-planning.html") {
    return new NextResponse("Not found", { status: 404 });
  }

  const html = await readFile(
    path.join(process.cwd(), "docs", "go-to-market-planning.html"),
    "utf8",
  );

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
