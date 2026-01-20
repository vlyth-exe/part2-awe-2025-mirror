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
import { Layers, Users, Activity } from "lucide-react";
import OverviewPage from "./OverviewPage";
import ModulesPage from "./ModulesPage";
import StudentsPage from "./StudentsPage";

interface TeacherDashboardProps {
    user: User;
}

export default function TeacherDashboard({ user }: TeacherDashboardProps) {
    const [currentSection, setCurrentSection] = useState<
        "overview" | "modules" | "students"
    >("overview");

    const teacherSidebarGroups: SidebarGroup[] = [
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
            section: "Teaching",
            items: [
                {
                    id: "modules",
                    label: "My Modules",
                    icon: Layers,
                },
                {
                    id: "students",
                    label: "Students",
                    icon: Users,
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
                        section as "overview" | "modules" | "students",
                    )
                }
                title="Teacher Dashboard"
                groups={teacherSidebarGroups}
                userBadge={{
                    text: "Teacher",
                }}
            />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <h2 className="text-lg font-semibold">
                        {currentSection.charAt(0).toUpperCase() +
                            currentSection.slice(1)}
                    </h2>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    {currentSection === "overview" && (
                        <OverviewPage
                            teacherId={user.id}
                            onSectionChange={(section: string) =>
                                setCurrentSection(
                                    section as
                                        | "overview"
                                        | "modules"
                                        | "students",
                                )
                            }
                        />
                    )}
                    {currentSection === "modules" && (
                        <ModulesPage teacherId={user.id} />
                    )}
                    {currentSection === "students" && (
                        <StudentsPage teacherId={user.id} />
                    )}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
