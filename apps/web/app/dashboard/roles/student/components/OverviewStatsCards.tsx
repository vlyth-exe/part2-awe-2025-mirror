import {
    Card,
    CardHeader,
    CardDescription,
    CardContent,
    CardTitle,
} from "@/components/ui/card";
import { useStudentOverviewStatsCards } from "../hooks/useStudentOverviewStatsCards";

interface OverviewStatsCardsProps {
    studentId: number;
}

export default function OverviewStatsCards({
    studentId,
}: OverviewStatsCardsProps) {
    const { cards, loading, error } = useStudentOverviewStatsCards(studentId);

    if (loading) {
        return (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Card
                        key={i}
                        className="relative overflow-hidden flex items-center justify-center h-32"
                    >
                        <div className="animate-pulse w-full h-full bg-muted/10" />
                    </Card>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <Card className="col-span-full">
                <CardContent className="flex items-center justify-center h-32 text-destructive">
                    <p>Failed to load statistics: {error}</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                    <Card key={index} className="relative overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardDescription>
                                {card.description}
                            </CardDescription>
                            <CardTitle className="text-4xl font-bold tabular-nums @[250px]/card:text-5xl">
                                {card.value}
                            </CardTitle>
                        </CardHeader>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-50">
                            <Icon className="size-32 text-primary" />
                        </div>
                    </Card>
                );
            })}
        </div>
    );
}
