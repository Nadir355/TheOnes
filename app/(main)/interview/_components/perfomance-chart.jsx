"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";
import { format, isValid } from "date-fns";

export default function PerformanceChart({ assessments = [] }) {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (Array.isArray(assessments) && assessments.length > 0) {
      const formattedData = assessments
        .filter(a => a?.createdAt != null && a?.quizScore != null)
        .map((a, idx) => {
          const d = new Date(a.createdAt);
          return {
            index: idx + 1, // give each attempt a sequential number for spacing
            dateLabel: isValid(d) ? format(d, "MMM dd, yyyy HH:mm") : "Unknown",
            score: Number(a.quizScore) || 0,
          };
        });

      setChartData(formattedData);
    } else {
      setChartData([]);
    }
  }, [assessments]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="gradient-title text-3xl md:text-4xl">
          Performance Trend
        </CardTitle>
        <CardDescription>Your quiz scores over time</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="index"
                  domain={[1, chartData.length]}
                  tickFormatter={(index) => `Attempt ${index}`}
                />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload?.length) {
                      const { score, dateLabel } = payload[0].payload;
                      return (
                        <div className="bg-background border rounded-lg p-2 shadow-md">
                          <p className="text-sm font-medium">Score: {score}%</p>
                          <p className="text-xs text-muted-foreground">{dateLabel}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-10">
            No performance data available yet.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
