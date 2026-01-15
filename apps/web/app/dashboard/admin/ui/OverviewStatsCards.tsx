import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
} from "@/components/ui/card";
import { useOverviewStatsCards } from "../hooks/useOverviewStatsCards";

export default function OverviewStatsCards() {
    const { cards } = useOverviewStatsCards();

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                    <Card key={index} className="m-3 relative overflow-hidden">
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
