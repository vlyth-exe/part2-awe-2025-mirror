"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { BookOpen } from "lucide-react";

interface MonthlyCompletion {
    month: string;
    count: number;
}

interface CompletionHeatmapProps {
    monthlyCompletions: MonthlyCompletion[];
}

export default function CompletionHeatmap({
    monthlyCompletions,
}: CompletionHeatmapProps) {
    const getHeatmapColor = (
        count: number,
        maxCount: number,
    ): { className: string; style?: { backgroundColor: string } } => {
        if (count === 0)
            return {
                className: "",
                style: { backgroundColor: "rgba(229, 231, 235, 0.2)" },
            }; // Subtle gray background
        // Use logarithmic scaling with a higher minimum effective max for more subtle colors at low counts
        const effectiveMax = Math.max(0, maxCount);
        const intensity = Math.min(
            1,
            Math.max(0, Math.log(count + 1) / Math.log(effectiveMax + 1)),
        );
        const opacity = Math.round(15 + intensity * 85); // 15% to 100% opacity
        return {
            className: "",
            style: { backgroundColor: `rgba(34, 197, 94, ${opacity / 100})` }, // green-500 RGB
        };
    };

    const maxCompletionsPerMonth = Math.max(
        1,
        ...monthlyCompletions.map((m) => m.count),
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Overall Completions Heatmap
                </CardTitle>
                <CardDescription>
                    Total module completions over the last 12 months
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center gap-4">
                    {/* Row 1: First 6 months */}
                    <div className="flex gap-1 sm:gap-2">
                        {monthlyCompletions.slice(0, 6).map((month) => {
                            const colorStyle = getHeatmapColor(
                                month.count,
                                maxCompletionsPerMonth,
                            );
                            return (
                                <div
                                    key={month.month}
                                    className="flex flex-col items-center"
                                >
                                    <div className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">
                                        {month.month}
                                    </div>
                                    <div
                                        className={cn(
                                            "w-8 h-8 sm:w-12 sm:h-12 rounded-sm cursor-pointer transition-all hover:scale-110 flex items-center justify-center",
                                            colorStyle.className,
                                        )}
                                        style={colorStyle.style}
                                        title={`${month.count} completions in ${month.month}`}
                                    >
                                        {month.count > 0 && (
                                            <span className="text-[10px] sm:text-sm font-bold text-white">
                                                {month.count}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Row 2: Last 6 months */}
                    <div className="flex gap-1 sm:gap-2">
                        {monthlyCompletions.slice(6).map((month) => {
                            const colorStyle = getHeatmapColor(
                                month.count,
                                maxCompletionsPerMonth,
                            );
                            return (
                                <div
                                    key={month.month}
                                    className="flex flex-col items-center"
                                >
                                    <div className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">
                                        {month.month}
                                    </div>
                                    <div
                                        className={cn(
                                            "w-8 h-8 sm:w-12 sm:h-12 rounded-sm cursor-pointer transition-all hover:scale-110 flex items-center justify-center",
                                            colorStyle.className,
                                        )}
                                        style={colorStyle.style}
                                        title={`${month.count} completions in ${month.month}`}
                                    >
                                        {month.count > 0 && (
                                            <span className="text-[10px] sm:text-sm font-bold text-white">
                                                {month.count}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center justify-center gap-1 sm:gap-2 text-[10px] sm:text-xs">
                        <span className="text-muted-foreground">Less</span>
                        <div className="flex gap-0.5 sm:gap-1">
                            {[0, 0.1, 0.35, 0.6, 0.9].map((intensity) => {
                                const colorStyle = getHeatmapColor(
                                    intensity,
                                    1,
                                );
                                return (
                                    <div
                                        key={intensity}
                                        className={cn(
                                            "w-4 h-4 sm:w-6 sm:h-6 rounded-sm",
                                            colorStyle.className,
                                        )}
                                        style={colorStyle.style}
                                    />
                                );
                            })}
                        </div>
                        <span className="text-muted-foreground">More</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
