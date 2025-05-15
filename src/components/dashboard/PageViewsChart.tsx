
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { AnalyticsData } from "@/hooks/useAnalytics";

interface PageViewsChartProps {
  data: AnalyticsData;
}

export function PageViewsChart({ data }: PageViewsChartProps) {
  const pageViewData = Object.entries(data.pageViews.byPage)
    .map(([name, value]) => ({ 
      name: name === "/" ? "Home" : name.replace(/^\//, "").replace(/-/g, " ").slice(0, 15),
      views: value 
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  const chartConfig = {
    views: {
      label: "Page Views",
      theme: {
        light: "#8B5CF6",
        dark: "#9b87f5"
      }
    }
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Page Views</CardTitle>
        <CardDescription>
          Distribution of views across different pages
        </CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ChartContainer
          config={chartConfig}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={pageViewData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 60,
              }}
              barSize={40}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={70}
                interval={0}
              />
              <YAxis />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-md">
                        <div className="grid gap-0.5">
                          <div className="text-xs font-medium">{label}</div>
                          {payload.map((item, i) => {
                            return (
                              <div key={`item-${i}`} className="flex items-center gap-1 text-xs">
                                <div
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: item.color }}
                                />
                                <span>Views: </span>
                                <span className="font-medium">{item.value}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="views" fill="var(--color-views)" name="views" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
