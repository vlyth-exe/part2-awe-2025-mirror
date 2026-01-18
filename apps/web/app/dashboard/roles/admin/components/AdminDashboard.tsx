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
import { Layers, Users, BarChart3, Activity } from "lucide-react";
import OverviewPage from "./OverviewPage";
import ModulesPage from "./ModulesPage";
import UsersPage from "./UsersPage";
import StatisticsPage from "./StatisticsPage";

interface AdminDashboardProps {
    user: User;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
    const [currentSection, setCurrentSection] = useState("overview");

    const adminSidebarGroups: SidebarGroup[] = [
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
            section: "Management",
            items: [
                {
                    id: "modules",
                    label: "Modules",
                    icon: Layers,
                },
                {
                    id: "users",
                    label: "Users",
                    icon: Users,
                },
            ],
        },
        {
            section: "Analytics",
            items: [
                {
                    id: "stats",
                    label: "Statistics",
                    icon: BarChart3,
                },
            ],
        },
    ];

    return (
        <SidebarProvider>
            <DashboardSidebar
                user={user}
                currentSection={currentSection}
                onSectionChange={setCurrentSection}
                title="Admin Console"
                groups={adminSidebarGroups}
                userBadge={{
                    text: "Admin",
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
                        <OverviewPage onSectionChange={setCurrentSection} />
                    )}
                    {currentSection === "modules" && <ModulesPage />}
                    {currentSection === "users" && <UsersPage />}
                    {currentSection === "stats" && <StatisticsPage />}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
