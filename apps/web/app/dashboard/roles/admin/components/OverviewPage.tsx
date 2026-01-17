import OverviewStatsCards from "./OverviewStatsCards";
import OverviewRecentActivity from "@/dashboard/features/recent-activity";

export default function OverviewPage() {
    return (
        <div className="m-3">
            <OverviewStatsCards />
            <div className="grid gap-4 md:grid-cols-2">
                <OverviewRecentActivity />
            </div>
        </div>
    );
}
