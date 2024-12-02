"use client";

import Statistics from "@/components/statistics/Statistics";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function StatisticsPage() {
  return (
    <ProtectedRoute>
      <Statistics />
    </ProtectedRoute>
  );
}
