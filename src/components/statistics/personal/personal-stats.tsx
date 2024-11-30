import { useEffect, useState } from "react";
import { getUserStatistics } from "@/lib/functions/statistics/get-user-statistics-data";
import { UserStatistics } from "@/lib/functions/statistics/types";
import StatCards from "./stat-cards";
import SessionsStats from "./sessions-stats";

// TODO: Replace with actual user ID from authentication when implemented

export default function PersonalStats() {
  const [stats, setStats] = useState<UserStatistics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getUserStatistics("e72M3YCTdCSklyATZq39ZBEVR5t1");
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch user statistics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          Personal Statistics
        </h2>
        <p className="text-muted-foreground">
          Your gaming performance and progress
        </p>
      </div>
      <StatCards stats={stats} isLoading={isLoading} />

      <div>
        <p className="text-2xl">Your sessions</p>
      </div>
      <SessionsStats sessions={stats?.sessions} isLoading={isLoading} />
    </div>
  );
}
