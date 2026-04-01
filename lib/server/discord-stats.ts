import type { DiscordStatsResponse } from "@/data/types";

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

function readNumber(value: JsonValue | undefined): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value.replace(/[^\d.-]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function readString(value: JsonValue | undefined): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function extractMemberCount(payload: JsonValue): number | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return null;
  }

  const data = payload as Record<string, JsonValue>;
  const candidates = [
    data.memberCount,
    data.members,
    data.member_count,
    data.approximate_member_count,
    data.totalMembers,
    data.count,
    typeof data.guild === "object" && data.guild && !Array.isArray(data.guild)
      ? (data.guild as Record<string, JsonValue>).memberCount
      : undefined,
  ];

  for (const candidate of candidates) {
    const numberValue = readNumber(candidate);

    if (numberValue !== null) {
      return numberValue;
    }
  }

  return null;
}

function extractInviteUrl(payload: JsonValue): string | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return null;
  }

  const data = payload as Record<string, JsonValue>;
  const candidates = [
    data.inviteUrl,
    data.invite_url,
    data.invite,
    data.instant_invite,
    data.discordInvite,
    typeof data.guild === "object" && data.guild && !Array.isArray(data.guild)
      ? (data.guild as Record<string, JsonValue>).inviteUrl
      : undefined,
  ];

  for (const candidate of candidates) {
    const stringValue = readString(candidate);

    if (stringValue !== null) {
      return stringValue;
    }
  }

  return null;
}

export async function getDiscordStats(): Promise<DiscordStatsResponse> {
  const endpoint = process.env.DISCORD_MEMBER_API_URL;
  const fallbackInviteUrl = process.env.DISCORD_INVITE_URL ?? null;

  if (!endpoint) {
    return {
      memberCount: null,
      inviteUrl: fallbackInviteUrl,
      status: "pending",
    };
  }

  try {
    const response = await fetch(endpoint, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Discord stats: ${response.status}`);
    }

    const payload = (await response.json()) as JsonValue;
    const memberCount = extractMemberCount(payload);
    const inviteUrl = fallbackInviteUrl ?? extractInviteUrl(payload);

    return {
      memberCount,
      inviteUrl,
      status: memberCount === null ? "pending" : "ok",
    };
  } catch {
    return {
      memberCount: null,
      inviteUrl: fallbackInviteUrl,
      status: "error",
    };
  }
}
