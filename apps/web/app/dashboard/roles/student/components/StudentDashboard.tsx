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
import OverviewPage from "./OverviewPage";
import CurrentModulesPage from "./CurrentModulesPage";
import AvailableModulesPage from "./AvailableModulesPage";
import CompletedModulesPage from "./CompletedModulesPage";

interface StudentDashboardProps {
    user: User;
}

export default function StudentDashboard({ user }: StudentDashboardProps) {
    const [currentSection, setCurrentSection] = useState<
        "overview" | "current" | "available" | "completed"
    >("overview");

    const studentSidebarGroups: SidebarGroup[] = [
        {
            section: "Overview",
            items: [
                {
                    id: "overview",
                    label: "Dashboard",
                    icon: Activity,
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
                },
                {
                    id: "completed",
                    label: "Completed History",
                    icon: History,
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
                },
            ],
        },
    ];

    return (
        <SidebarProvider>
            <DashboardSidebar
                user={user}
                currentSection={currentSection}
                onSectionChange={(section: string) =>
                    setCurrentSection(
                        section as
                            | "overview"
                            | "current"
                            | "available"
                            | "completed",
                    )
                }
                title="Student Dashboard"
                groups={studentSidebarGroups}
                userBadge={{
                    text: "Student",
                }}
            />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <h2 className="text-lg font-semibold">
                        {currentSection === "overview" && "Dashboard"}
                        {currentSection === "current" && "Current Modules"}
                        {currentSection === "available" && "Available Modules"}
                        {currentSection === "completed" && "Completed History"}
                    </h2>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    {currentSection === "overview" && (
                        <OverviewPage
                            studentId={user.id}
                            onSectionChange={(section: string) =>
                                setCurrentSection(
                                    section as
                                        | "overview"
                                        | "current"
                                        | "available"
                                        | "completed",
                                )
                            }
                        />
                    )}
                    {currentSection === "current" && (
                        <CurrentModulesPage
                            studentId={user.id}
                            onSectionChange={(section: string) =>
                                setCurrentSection(
                                    section as
                                        | "overview"
                                        | "current"
                                        | "available"
                                        | "completed",
                                )
                            }
                        />
                    )}
                    {currentSection === "available" && (
                        <AvailableModulesPage studentId={user.id} />
                    )}
                    {currentSection === "completed" && (
                        <CompletedModulesPage studentId={user.id} />
                    )}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
