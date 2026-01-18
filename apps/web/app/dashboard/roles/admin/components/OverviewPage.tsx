import OverviewStatsCards from "./OverviewStatsCards";
import OverviewRecentActivity from "@/dashboard/features/recent-activity";
import { QuickActionsOverview } from "@/dashboard/features/quick-actions";

interface OverviewPageProps {
    /** Optional handler to change the current dashboard section */
    onSectionChange?: (
        section: "overview" | "modules" | "users" | "stats",
    ) => void;
}

export default function OverviewPage({ onSectionChange }: OverviewPageProps) {
    return (
        <div className="m-3">
            <OverviewStatsCards />
            <div className="mt-3 grid gap-4 md:grid-cols-2">
                <QuickActionsOverview onSectionChange={onSectionChange} />
                <OverviewRecentActivity />
            </div>
        </div>
    );
}
