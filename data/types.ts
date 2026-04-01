export type NewsItem = {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
  tag: string;
};

export type FeatureItem = {
  command: string;
  description: string;
};

export type FeatureCategory = {
  id: string;
  label: string;
  items: FeatureItem[];
};

export type PaymentMethod = {
  id: string;
  name: string;
  logoSrc: string;
  status: "ready" | "unavailable";
};

export type DiscordStatsResponse = {
  memberCount: number | null;
  inviteUrl: string | null;
  status: "ok" | "pending" | "error";
};
