"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    Shield,
    User,
    Calendar,
    Mail,
    UserCircle,
    GraduationCap,
    UserRoundCheck,
    Trash2,
    AlertTriangle,
    Loader2,
} from "lucide-react";
import type { User as UserType } from "@/lib/auth";
import { USER_ROLE_LABELS } from "../constants/userTypes";
import type { UserRoleType } from "../constants/userTypes";

interface UserMobileCardsProps {
    users: UserType[];
    onDeleteUser?: (userId: number) => void;
    deletingUserId?: number | null;
}

/**
 * User Mobile Cards Component
 * Displays users in a card format optimized for mobile devices
 * Shows key information in a compact, readable layout
 */
export default function UserMobileCards({
    users,
    onDeleteUser,
    deletingUserId,
}: UserMobileCardsProps) {
    const getRoleIcon = (role: UserRoleType) => {
        switch (role) {
            case "admin":
                return <Shield className="h-3 w-3 mr-1" />;
            case "teacher":
                return <GraduationCap className="h-3 w-3 mr-1" />;
            case "student":
                return <User className="h-3 w-3 mr-1" />;
            case "old_student":
                return <UserRoundCheck className="h-3 w-3 mr-1" />;
            default:
                return <User className="h-3 w-3 mr-1 text-muted-foreground" />;
        }
    };

    return (
        <div className="sm:hidden space-y-3">
            {users.map((user) => {
                const userRole = (user.role || "none") as UserRoleType;

                return (
                    <Card key={user.id} className="overflow-hidden">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                {/* User Avatar */}
                                <div className="shrink-0 h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                    <UserCircle className="h-5 w-5 text-slate-500" />
                                </div>

                                {/* User Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm truncate">
                                                {user.name || "Unknown User"}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                ID: {user.id}
                                            </p>
                                        </div>
                                        <Badge
                                            variant={
                                                user.role
                                                    ? "default"
                                                    : "secondary"
                                            }
                                            className="shrink-0 flex items-center gap-1 text-xs"
                                        >
                                            {getRoleIcon(userRole)}
                                            {USER_ROLE_LABELS[userRole]}
                                        </Badge>
                                    </div>

                                    {/* Email */}
                                    {user.email && (
                                        <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                                            <Mail className="h-3 w-3 shrink-0" />
                                            <span className="truncate">
                                                {user.email}
                                            </span>
                                        </div>
                                    )}

                                    {/* Delete Button for non-admin users */}
                                    {user.role !== "admin" && (
                                        <div className="mt-3 pt-3 border-t">
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="w-full text-slate-500 hover:text-destructive hover:bg-destructive/10 h-8"
                                                        disabled={
                                                            deletingUserId ===
                                                            user.id
                                                        }
                                                    >
                                                        {deletingUserId ===
                                                        user.id ? (
                                                            <>
                                                                <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                                                                Deleting...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Trash2 className="mr-2 h-3 w-3" />
                                                                Delete User
                                                            </>
                                                        )}
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <div className="flex justify-center mb-2">
                                                            <div className="shrink-0 w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                                                                <AlertTriangle className="h-6 w-6 text-destructive" />
                                                            </div>
                                                        </div>
                                                        <AlertDialogTitle className="text-center">
                                                            Delete User
                                                        </AlertDialogTitle>
                                                        <AlertDialogDescription className="text-center">
                                                            Are you sure you
                                                            want to delete{" "}
                                                            <span className="font-semibold text-foreground">
                                                                {user.name ||
                                                                    "this user"}
                                                            </span>
                                                            ? This action cannot
                                                            be undone and will
                                                            permanently remove
                                                            this user account.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>
                                                            Cancel
                                                        </AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() =>
                                                                onDeleteUser &&
                                                                onDeleteUser(
                                                                    user.id,
                                                                )
                                                            }
                                                            disabled={
                                                                deletingUserId ===
                                                                user.id
                                                            }
                                                            className="bg-destructive hover:bg-destructive/90"
                                                        >
                                                            {deletingUserId ===
                                                            user.id ? (
                                                                <>
                                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                    Deleting...
                                                                </>
                                                            ) : (
                                                                "Delete User"
                                                            )}
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    )}

                                    {/* Created Date */}
                                    {user.created_at && (
                                        <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                                            <Calendar className="h-3 w-3 shrink-0" />
                                            <span>
                                                {new Date(
                                                    user.created_at,
                                                ).toLocaleDateString()}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
