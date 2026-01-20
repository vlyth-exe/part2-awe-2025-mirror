"use client";

import React from "react";
import QuickActionsCard from "@/dashboard/features/quick-actions/components/QuickActionsCard";
import { Layers, Users } from "lucide-react";

interface TeacherQuickActionsProps {
    /** Optional handler to change the current dashboard section */
    onSectionChange?: (section: "overview" | "modules" | "students") => void;
    /** Optional handler to refresh data */
    onRefresh?: () => void;
}

/**
 * TeacherQuickActions Component
 *
 * Provides quick action buttons for teacher-specific tasks:
 * - Navigate to modules page
 * - Navigate to students page
 *
 * @example
 * function OverviewPage() {
 *   return (
 *     <div className="grid gap-4 md:grid-cols-2">
 *       <TeacherQuickActions onSectionChange={handleSectionChange} />
 *       <TeacherRecentActivity teacherId={teacherId} />
 *     </div>
 *   );
 * }
 */
export default function TeacherQuickActions({
    onSectionChange,
}: TeacherQuickActionsProps) {
    const teacherActions = [
        {
            id: "view-modules",
            label: "My Modules",
            description: "View and manage your assigned modules",
            icon: Layers,
            onClick: () => {
                if (onSectionChange) {
                    onSectionChange("modules");
                }
            },
        },
        {
            id: "view-students",
            label: "Students",
            description: "View students enrolled in your modules",
            icon: Users,
            onClick: () => {
                if (onSectionChange) {
                    onSectionChange("students");
                }
            },
        },
    ];

    return (
        <QuickActionsCard
            title="Quick Actions"
            description="Frequently used teacher tasks"
            actions={teacherActions}
            columns={1}
        />
    );
}
