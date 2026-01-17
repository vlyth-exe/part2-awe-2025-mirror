"use client";

import { useAuth } from "@/hooks/useAuth";
import { AdminDashboard } from "../roles/admin";
//import { TeacherDashboard } from "../roles/teacher";
//import { StudentDashboard } from "../roles/student";
//import OldStudentDashboard from "../roles/oldStudent";
import DashboardSkeleton from "./ui/DashboardSkeleton";

export default function RoleDashboard() {
    const { user, loading, error } = useAuth();

    if (loading) {
        return <DashboardSkeleton />;
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
                    <h2 className="text-red-900 font-semibold mb-2">
                        Authentication Error
                    </h2>
                    <p className="text-red-800">{error}</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md">
                    <h2 className="text-yellow-900 font-semibold mb-2">
                        Not Authenticated
                    </h2>
                    <p className="text-yellow-800">
                        Please log in to access your dashboard.
                    </p>
                </div>
            </div>
        );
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
            return (
                <div className="flex justify-center items-center h-screen">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 max-w-md">
                        <h2 className="text-gray-900 font-semibold mb-2">
                            Unknown Role
                        </h2>
                        <p className="text-gray-800">
                            Your role ({user.role}) is not recognized. Please
                            contact an administrator.
                        </p>
                    </div>
                </div>
            );
    }
}
