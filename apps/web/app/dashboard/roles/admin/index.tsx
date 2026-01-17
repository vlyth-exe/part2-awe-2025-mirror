'use client';

import { User } from "@/lib/auth";
import AdminDashboard from "./components/AdminDashboard";
import CreateModuleForm from "./components/CreateModuleForm";
import OverviewPage from "./components/OverviewPage";

export { AdminDashboard, CreateModuleForm, OverviewPage };

export default function AdminDashboardRole({ user }: { user: User }) {
    return <AdminDashboard user={user} />;
}
