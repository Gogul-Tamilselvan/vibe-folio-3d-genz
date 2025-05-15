
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { AnalyticsData } from "@/hooks/useAnalytics";

interface AnalyticsSummaryProps {
  data: AnalyticsData;
}

export function AnalyticsSummary({ data }: AnalyticsSummaryProps) {
  const pageViewData = Object.entries(data.pageViews.byPage).map(([name, value]) => ({ 
    name: name === "/" ? "Home" : name.replace(/^\//, "").replace(/-/g, " "),
    views: value 
  }));

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.visitors.total.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            {data.visitors.newUsers} new, {data.visitors.returningUsers} returning
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Page Views</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.pageViews.total.toLocaleString()}</div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg. Time on Site</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {Math.floor(data.timeOnSite.average / 60)}m {data.timeOnSite.average % 60}s
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
