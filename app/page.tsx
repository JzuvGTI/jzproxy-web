import { featureCategories } from "@/data/features";
import { newsItems } from "@/data/news";
import { siteConfig } from "@/data/site";
import { LandingShell } from "@/components/landing-shell";
import { HeroSection } from "@/components/hero-section";
import { StatsStrip } from "@/components/stats-strip";
import { FeatureTabs } from "@/components/feature-tabs";
import { ScreenshotGallery } from "@/components/screenshot-gallery";
import { PaymentGrid } from "@/components/payment-grid";
import { DiscordPanel } from "@/components/discord-panel";
import { SiteFooter } from "@/components/site-footer";
import { getAllowedUserCount } from "@/lib/server/allow-users";
import { getDiscordStats } from "@/lib/server/discord-stats";

export default async function HomePage() {
  const [allowedUsers, discordStats] = await Promise.all([
    getAllowedUserCount(),
    getDiscordStats(),
  ]);

  return (
    <LandingShell newsItems={newsItems}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 pb-28 pt-4 sm:gap-20 sm:px-6 lg:gap-24 lg:pb-16 lg:px-8">
        <HeroSection />
        <StatsStrip
          allowedCount={allowedUsers.count}
          discordStats={discordStats}
        />
        <FeatureTabs categories={featureCategories} />
        <ScreenshotGallery />
        <PaymentGrid />
        <DiscordPanel
          initialStats={discordStats}
          fallbackInviteUrl={siteConfig.discordInviteUrl}
          fallbackWidgetUrl={siteConfig.discordWidgetUrl}
        />
      </div>
      <SiteFooter />
    </LandingShell>
  );
}
