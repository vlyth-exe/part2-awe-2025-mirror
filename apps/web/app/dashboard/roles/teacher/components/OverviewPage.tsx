import OverviewStatsCards from "./OverviewStatsCards";
import TeacherRecentActivity from "./TeacherRecentActivity";
import TeacherQuickActions from "./TeacherQuickActions";

interface OverviewPageProps {
    /** The teacher's user ID */
    teacherId: number;
    /** Optional handler to change the current dashboard section */
    onSectionChange?: (section: "overview" | "modules" | "students") => void;
}

export default function OverviewPage({
    teacherId,
    onSectionChange,
}: OverviewPageProps) {
    return (
        <div className="m-3">
            <OverviewStatsCards teacherId={teacherId} />
            <div className="mt-3 grid gap-4 md:grid-cols-2">
                <TeacherQuickActions onSectionChange={onSectionChange} />
                <TeacherRecentActivity teacherId={teacherId} />
            </div>
        </div>
    );
}
