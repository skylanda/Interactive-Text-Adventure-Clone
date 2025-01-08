"use client";

import Statistics from "@/components/statistics/statistics";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function StatisticsPage() {
  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8">
        <Statistics />
      </main>
    </ProtectedRoute>
  );
}
