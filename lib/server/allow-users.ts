const ALLOW_LIST_URL =
  "https://raw.githubusercontent.com/JzuvGTI/userid-proxy/refs/heads/main/allow.lua";

export async function getAllowedUserCount() {
  try {
    const response = await fetch(ALLOW_LIST_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch allow list: ${response.status}`);
    }

    const source = await response.text();
    const matches = source.match(/\d+/g) ?? [];

    return {
      count: matches.length,
      sourceUrl: ALLOW_LIST_URL,
      status: "ok" as const,
    };
  } catch {
    return {
      count: null,
      sourceUrl: ALLOW_LIST_URL,
      status: "error" as const,
    };
  }
}
