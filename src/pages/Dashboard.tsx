
import React from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { AnalyticsSummary } from "@/components/dashboard/AnalyticsSummary";
import { PageViewsChart } from "@/components/dashboard/PageViewsChart";
import { DeviceBreakdown } from "@/components/dashboard/DeviceBreakdown";
import { LayoutDashboard } from "lucide-react";

export default function Dashboard() {
  const { analyticsData, loading, error } = useAnalytics();

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <LayoutDashboard className="h-8 w-8" />
            Analytics Dashboard
          </h1>
        </div>
        
        {loading && (
          <div className="flex justify-center items-center h-96">
            <div className="animate-pulse text-lg">Loading analytics data...</div>
          </div>
        )}
        
        {error && (
          <div className="bg-destructive/10 text-destructive p-4 rounded-md">
            {error}. Please make sure Firebase is properly configured.
          </div>
        )}
        
        {!loading && !error && (
          <>
            <AnalyticsSummary data={analyticsData} />
            
            <div className="grid gap-4 md:grid-cols-3">
              <PageViewsChart data={analyticsData} />
              <DeviceBreakdown data={analyticsData} />
            </div>
          </>
        )}
        
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            Note: To fully use this dashboard, replace the placeholder Firebase configuration in 
            src/lib/firebase.ts with your actual Firebase project credentials.
          </p>
        </div>
      </div>
    </div>
  );
}
