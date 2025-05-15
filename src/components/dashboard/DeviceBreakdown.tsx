
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { AnalyticsData } from "@/hooks/useAnalytics";

interface DeviceBreakdownProps {
  data: AnalyticsData;
}

export function DeviceBreakdown({ data }: DeviceBreakdownProps) {
  const deviceData = [
    { name: "Desktop", value: data.deviceInfo.desktop },
    { name: "Mobile", value: data.deviceInfo.mobile },
    { name: "Tablet", value: data.deviceInfo.tablet },
  ];

  const COLORS = ["#9b87f5", "#7E69AB", "#6E59A5"];

  const chartConfig = {
    device: {
      label: "Device",
      theme: {
        light: "#8B5CF6",
        dark: "#9b87f5"
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Device Breakdown</CardTitle>
        <CardDescription>
          Distribution of visitors by device type
        </CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-md">
                        <div className="grid gap-0.5">
                          {payload.map((item, i) => (
                            <div key={`item-${i}`} className="flex items-center gap-1 text-xs">
                              <div
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: item.color }}
                              />
                              <span>{item.name}: </span>
                              <span className="font-medium">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => 
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
