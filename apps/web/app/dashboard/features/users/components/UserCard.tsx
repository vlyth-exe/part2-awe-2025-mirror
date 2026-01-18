"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Mail,
    Shield,
    User,
    Calendar,
    GraduationCap,
    UserRoundCheck,
} from "lucide-react";
import type { UserCardProps } from "../types/user";
import { USER_ROLE_LABELS, USER_STATUS_LABELS } from "../constants/userTypes";
import type { UserRoleType } from "../constants/userTypes";

/**
 * User Card Component
 * Displays a single user with their details and information
 */
export default function UserCard({ user }: UserCardProps) {
    const userRole = (user.role || "none") as UserRoleType;
    const userStatus = user.role ? "active" : "inactive";

    const getRoleIcon = () => {
        switch (userRole) {
            case "admin":
                return <Shield className="h-4 w-4" />;
            case "teacher":
                return <GraduationCap className="h-4 w-4" />;
            case "student":
                return <User className="h-4 w-4" />;
            case "old_student":
                return <UserRoundCheck className="h-4 w-4" />;
            default:
                return <User className="h-4 w-4 text-muted-foreground" />;
        }
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className="text-xl mb-1">
                            {user.name || "Unknown User"}
                        </CardTitle>
                        <CardDescription className="text-xs">
                            ID: {user.id}
                        </CardDescription>
                    </div>
                    <Badge
                        variant={user.role ? "default" : "secondary"}
                        className="flex items-center gap-1"
                    >
                        {getRoleIcon()}
                        <span>{USER_ROLE_LABELS[userRole]}</span>
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                            <p className="text-muted-foreground text-xs">
                                Email
                            </p>
                            <p className="font-medium truncate">
                                {user.email || "No email"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                            <p className="text-muted-foreground text-xs">
                                Account Status
                            </p>
                            <p
                                className={`font-medium ${
                                    user.role
                                        ? "text-green-600 dark:text-green-400"
                                        : "text-slate-500"
                                }`}
                            >
                                {USER_STATUS_LABELS[userStatus]}
                            </p>
                        </div>
                    </div>

                    {user.created_at && (
                        <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                            <div className="flex-1">
                                <p className="text-muted-foreground text-xs">
                                    Created
                                </p>
                                <p className="font-medium">
                                    {new Date(
                                        user.created_at,
                                    ).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="pt-3 border-t">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="text-center p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <p className="text-muted-foreground">Role ID</p>
                            <p className="font-semibold text-base mt-1">
                                {user.role_id || "N/A"}
                            </p>
                        </div>
                        <div className="text-center p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <p className="text-muted-foreground">Status</p>
                            <p
                                className={`font-semibold text-base mt-1 ${
                                    user.role
                                        ? "text-green-600 dark:text-green-400"
                                        : "text-slate-500"
                                }`}
                            >
                                {user.role ? "Active" : "Inactive"}
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
