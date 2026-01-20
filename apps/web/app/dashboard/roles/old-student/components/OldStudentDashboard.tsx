"use client";

import { useState } from "react";
import { User } from "@/lib/auth";
import {
    DashboardSidebar,
    SidebarGroup,
} from "../../../components/ui/DashboardSidebar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Layers, PlusCircle, History, Activity } from "lucide-react";
import CompletedModulesPage from "./CompletedModulesPage";
import RestrictedOverviewPage from "./RestrictedOverviewPage";

interface OldStudentDashboardProps {
    user: User;
}

export default function OldStudentDashboard({
    user,
}: OldStudentDashboardProps) {
    const [currentSection, setCurrentSection] = useState<
        "overview" | "current" | "available" | "completed"
    >("completed");

    // Sidebar groups with restricted items greyed out
    const oldStudentSidebarGroups: SidebarGroup[] = [
        {
            section: "Overview",
            items: [
                {
                    id: "overview",
                    label: "Dashboard",
                    icon: Activity,
                    disabled: true, // Greyed out for old students
                },
            ],
        },
        {
            section: "My Learning",
            items: [
                {
                    id: "current",
                    label: "Current Modules",
                    icon: Layers,
                    disabled: true, // Greyed out - no current modules for old students
                },
                {
                    id: "completed",
                    label: "Completed History",
                    icon: History,
                    // This is the ONLY accessible section for old students
                },
            ],
        },
        {
            section: "Enrollment",
            items: [
                {
                    id: "available",
                    label: "Available Modules",
                    icon: PlusCircle,
                    disabled: true, // Greyed out - old students cannot enroll
                },
            ],
        },
    ];

    // Handle section change - only allow "completed" section
    const handleSectionChange = (section: string) => {
        // Old students can only access completed modules
        if (section === "completed") {
            setCurrentSection(section as typeof currentSection);
        } else {
            // Show a restricted view or remain on completed
            setCurrentSection("completed");
        }
    };

    return (
        <SidebarProvider>
            <DashboardSidebar
                user={user}
                currentSection={currentSection}
                onSectionChange={handleSectionChange}
                title="Student Dashboard"
                groups={oldStudentSidebarGroups}
                userBadge={{
                    text: "Alumni",
                }}
            />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <h2 className="text-lg font-semibold">
                        {currentSection === "overview" &&
                            "Dashboard (Restricted)"}
                        {currentSection === "current" &&
                            "Current Modules (Restricted)"}
                        {currentSection === "available" &&
                            "Available Modules (Restricted)"}
                        {currentSection === "completed" && "Completed History"}
                    </h2>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    {/* Only show completed modules - this is the only accessible view */}
                    {currentSection === "overview" && (
                        <RestrictedOverviewPage studentId={user.id} />
                    )}
                    {currentSection === "completed" && (
                        <CompletedModulesPage studentId={user.id} />
                    )}
                    {(currentSection === "current" ||
                        currentSection === "available") && (
                        <CompletedModulesPage studentId={user.id} />
                    )}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
