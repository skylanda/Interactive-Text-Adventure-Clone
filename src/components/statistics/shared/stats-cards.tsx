import {
  GlobalStatistics,
  UserStatistics,
} from "@/lib/functions/statistics/types";
import StatCardLayout from "../stat-card-layout";

interface StatsCardsProps {
  stats: (UserStatistics | GlobalStatistics) | null;
  isLoading: boolean;
}

export default function StatsCards({ stats, isLoading }: StatsCardsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <StatCardLayout title="Total Sessions Played" isLoading={isLoading}>
        {stats && (
          <p className="text-4xl font-bold">{stats.totalSessionsPlayed}</p>
        )}
      </StatCardLayout>

      <StatCardLayout title="Total Time Played" isLoading={isLoading}>
        {stats && (
          <p className="text-4xl font-bold">
            {stats.totalTimePlayed.hours}h {stats.totalTimePlayed.minutes}m
          </p>
        )}
      </StatCardLayout>

      <StatCardLayout title="Average Session Duration" isLoading={isLoading}>
        {stats && (
          <p className="text-4xl font-bold">
            {stats.averageSessionDuration.hours}h{" "}
            {stats.averageSessionDuration.minutes}m
          </p>
        )}
      </StatCardLayout>
    </div>
  );
}
