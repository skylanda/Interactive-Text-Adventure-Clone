import { getGlobalStatistics } from "@/lib/functions/statistics/get-global-statistics-data";
import { GlobalStatistics } from "@/lib/functions/statistics/types";
import { useEffect, useState } from "react";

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

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!stats) {
    return <div>No statistics found</div>;
  }

  if (stats) {
    console.log(stats);

    return (
      <div>
        <h2>Global Stats</h2>
        <p>Total Time Played: {stats.totalSessionsPlayed}</p>
        <p>Total Sessions Played: {stats.averageSessionDuration.hours}</p>
      </div>
    );
  }
}
