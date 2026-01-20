"use client";

import { User } from "@/lib/auth";
import TeacherDashboard from "./components/TeacherDashboard";
import OverviewPage from "./components/OverviewPage";
import ModulesPage from "./components/ModulesPage";
import StudentsPage from "./components/StudentsPage";

export { TeacherDashboard, OverviewPage, ModulesPage, StudentsPage };

export default function TeacherDashboardRole({ user }: { user: User }) {
    return <TeacherDashboard user={user} />;
}
