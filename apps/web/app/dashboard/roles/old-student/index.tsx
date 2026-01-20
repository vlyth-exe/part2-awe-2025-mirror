"use client";

import { User } from "@/lib/auth";
import { OldStudentDashboard } from "./components";

export { OldStudentDashboard };

export default function OldStudentDashboardRole({ user }: { user: User }) {
    return <OldStudentDashboard user={user} />;
}
