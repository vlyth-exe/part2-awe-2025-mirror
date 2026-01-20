import OverviewStatsCards from "./OverviewStatsCards";
import StudentQuickActions from "./StudentQuickActions";
import StudentRecentActivity from "./StudentRecentActivity";

interface OverviewPageProps {
    /** The student's user ID */
    studentId: number;
    /** Optional handler to change the current dashboard section */
    onSectionChange?: (
        section: "overview" | "current" | "available" | "completed",
    ) => void;
}

export default function OverviewPage({
    studentId,
    onSectionChange,
}: OverviewPageProps) {
    return (
        <div className="m-3">
            <OverviewStatsCards studentId={studentId} />
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                <StudentQuickActions onSectionChange={onSectionChange} />
                <StudentRecentActivity studentId={studentId} />
            </div>
        </div>
    );
}
