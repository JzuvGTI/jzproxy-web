import fs from "node:fs";
import path from "node:path";

export type VisitorStats = {
  totalVisits: number;
  todayVisits: number;
  lastDate: string; // YYYY-MM-DD
  uniqueVisitors: number;
  devices: {
    mobile: number;
    desktop: number;
  };
};

const STATS_FILE = path.join(process.cwd(), "data", "visitor-stats.json");

const DEFAULT_STATS: VisitorStats = {
  totalVisits: 1420,
  todayVisits: 84,
  lastDate: new Date().toISOString().split("T")[0],
  uniqueVisitors: 980,
  devices: {
    mobile: 620,
    desktop: 800,
  },
};

export function getVisitorStats(): VisitorStats {
  try {
    if (!fs.existsSync(STATS_FILE)) {
      fs.writeFileSync(STATS_FILE, JSON.stringify(DEFAULT_STATS, null, 2), "utf8");
      return DEFAULT_STATS;
    }
    const raw = fs.readFileSync(STATS_FILE, "utf8");
    return JSON.parse(raw) as VisitorStats;
  } catch {
    return DEFAULT_STATS;
  }
}

export function recordVisit(isMobile: boolean, isNewVisitor: boolean): VisitorStats {
  try {
    const stats = getVisitorStats();
    const today = new Date().toISOString().split("T")[0];

    if (stats.lastDate !== today) {
      stats.lastDate = today;
      stats.todayVisits = 0;
    }

    stats.totalVisits += 1;
    stats.todayVisits += 1;

    if (isNewVisitor) {
      stats.uniqueVisitors += 1;
    }

    if (isMobile) {
      stats.devices.mobile += 1;
    } else {
      stats.devices.desktop += 1;
    }

    fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2), "utf8");
    return stats;
  } catch {
    return DEFAULT_STATS;
  }
}
