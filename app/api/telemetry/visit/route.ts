import { NextRequest, NextResponse } from "next/server";
import { getVisitorStats, recordVisit } from "@/lib/server/visitor-counter";

export async function GET() {
  const stats = getVisitorStats();
  return NextResponse.json(stats);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const userAgent = req.headers.get("user-agent") || "";
    const isMobile =
      body.isMobile ?? /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent);
    const isNewVisitor = Boolean(body.isNewVisitor);

    const stats = recordVisit(isMobile, isNewVisitor);
    return NextResponse.json(stats);
  } catch {
    return NextResponse.json(getVisitorStats());
  }
}
