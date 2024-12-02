import { getGlobalStatistics } from "@/lib/functions/statistics/get-global-statistics-data";
import { GlobalStatistics } from "@/lib/functions/statistics/types";
import { useEffect, useState } from "react";
import StatsCards from "../shared/stats-cards";
import CommandsUsageSummary from "../shared/commands-usage-summary";

export default function GlobalStats() {
  const [stats, setStats] = useState<GlobalStatistics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getGlobalStatistics();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch global statistics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Global Statistics</h2>
        <p className="text-xl">Overall gaming activity across all players</p>
      </div>

      <StatsCards stats={stats} isLoading={isLoading} />

      <div className="space-y-4">
        <div>
          <p className="text-xl">Global Choices Summary</p>
        </div>
        <CommandsUsageSummary
          commandUsageSummary={stats?.commandUsageSummary}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
