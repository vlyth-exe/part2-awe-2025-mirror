"use client";

import { useState } from "react";
import { User } from "@/lib/auth";
import {
    DashboardSidebar,
    SidebarGroup,
} from "../components/ui/DashboardSidebar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Database, Users, BarChart3, Activity } from "lucide-react";
import OverviewPage from "./OverviewPage";

interface AdminDashboardProps {
    user: User;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
    const [currentSection, setCurrentSection] = useState("overview");

    const sidebarGroups: SidebarGroup[] = [
        {
            section: "System Overview",
            items: [
                { id: "overview", label: "Dashboard", icon: Activity },
                { id: "analytics", label: "Analytics", icon: BarChart3 },
            ],
        },
        {
            section: "Content Management",
            items: [{ id: "modules", label: "Modules", icon: Database }],
        },
        {
            section: "User Management",
            items: [{ id: "users", label: "All Users", icon: Users }],
        },
    ];

    const renderContent = () => {
        switch (currentSection) {
            case "overview":
                return <OverviewPage />;

            case "modules":
                return "Modules Page";

            case "users":
                return "Users Page";

            case "analytics":
                return "Analytics Page";
            default:
        }
    };

    return (
        <SidebarProvider>
            <DashboardSidebar
                user={user}
                currentSection={currentSection}
                onSectionChange={setCurrentSection}
                title="Admin Console"
                groups={sidebarGroups}
                userBadge={{ text: "Admin" }}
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
                    {renderContent()}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
