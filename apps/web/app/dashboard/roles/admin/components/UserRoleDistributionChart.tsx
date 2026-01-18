"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Users } from "lucide-react";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";

interface UserRoleDistributionProps {
    userRoleDistribution: {
        name: string;
        role: string;
        count: number;
        color: string;
    }[];
}

export default function UserRoleDistributionChart({
    userRoleDistribution,
}: UserRoleDistributionProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    User Role Distribution
                </CardTitle>
                <CardDescription>Breakdown of users by role</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={{
                        students: {
                            label: "Students",
                            color: "#3b82f6",
                        },
                        teachers: {
                            label: "Teachers",
                            color: "#10b981",
                        },
                        admins: {
                            label: "Admins",
                            color: "#f59e0b",
                        },
                        old_students: {
                            label: "Old Students",
                            color: "#64748b",
                        },
                        none: {
                            label: "No Role",
                            color: "#94a3b8",
                        },
                    }}
                    className="h-[300px] md:min-h-[250px] md:max-h-[350px] aspect-auto! md:aspect-video"
                >
                    <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                        <Pie
                            data={userRoleDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="count"
                            name="name"
                        >
                            {userRoleDistribution.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                            ))}
                        </Pie>
                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    nameKey="role"
                                    indicator="line"
                                />
                            }
                        />
                        <ChartLegend
                            content={
                                <ChartLegendContent className="flex-wrap sm:flex-nowrap" />
                            }
                        />
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
