"use client";

import { User } from "@/lib/auth";
import StudentDashboard from "./components/StudentDashboard";
import OverviewPage from "./components/OverviewPage";
import CurrentModulesPage from "./components/CurrentModulesPage";
import AvailableModulesPage from "./components/AvailableModulesPage";
import CompletedModulesPage from "./components/CompletedModulesPage";

export {
    StudentDashboard,
    OverviewPage,
    CurrentModulesPage,
    AvailableModulesPage,
    CompletedModulesPage,
};

export default function StudentDashboardRole({ user }: { user: User }) {
    return <StudentDashboard user={user} />;
}
