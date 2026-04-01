import { NextResponse } from "next/server";

import { getDiscordStats } from "@/lib/server/discord-stats";

export async function GET() {
  const stats = await getDiscordStats();

  return NextResponse.json(stats, {
    headers: {
      "Cache-Control": "s-maxage=300, stale-while-revalidate=300",
    },
  });
}
