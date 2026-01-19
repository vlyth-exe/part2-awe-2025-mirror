"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { AdminDashboard } from "../roles/admin";
//import { TeacherDashboard } from "../roles/teacher";
//import { StudentDashboard } from "../roles/student";
//import OldStudentDashboard from "../roles/oldStudent";
import DashboardSkeleton from "./ui/DashboardSkeleton";

export default function RoleDashboard() {
    const { user, loading, error } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (error) {
            router.push("/error/unauthorized");
        } else if (!loading && !user) {
            router.push("/error/unauthorized");
        }
    }, [error, user, loading, router]);

    if (loading) {
        return <DashboardSkeleton />;
    }

    if (error || !user) {
        return null; // Redirecting via useEffect
    }

    // Route to appropriate dashboard based on role
    switch (user.role) {
        case "admin":
            return <AdminDashboard user={user} />;
        case "teacher":
            return; //<TeacherDashboard user={user} />;
        case "student":
            return; //<StudentDashboard user={user} />;
        case "old_student":
            return; //<OldStudentDashboard user={user} />;
        default:
            router.push("/error/unauthorized");
            return null;
    }
}
