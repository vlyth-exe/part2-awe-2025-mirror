"use client";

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
    Mail,
    GraduationCap,
    UserRoundCheck,
    Trash2,
    AlertTriangle,
    Loader2,
    MoreVertical,
    UserPen,
} from "lucide-react";
import type { User as UserType } from "@/lib/auth";
import { USER_ROLE_LABELS } from "../constants/userTypes";
import type { UserRoleType } from "../constants/userTypes";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserMobileListProps {
    users: UserType[];
    onDeleteUser?: (userId: number) => void;
    deletingUserId?: number | null;
    onChangeRole?: (user: UserType) => void;
    currentUserId?: number | null;
}

/**
 * User Mobile List Component
 * Displays users in a compact list format optimized for mobile devices
 * Similar to mobile contacts/mail apps with swipe-style layout
 */
export default function UserMobileList({
    users,
    onDeleteUser,
    deletingUserId,
    onChangeRole,
    currentUserId,
}: UserMobileListProps) {
    const getRoleIcon = (role: UserRoleType) => {
        switch (role) {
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
        <div className="sm:hidden space-y-0">
            {users.map((user) => {
                const userRole = (user.role || "none") as UserRoleType;
                const isDeleting = deletingUserId === user.id;
                const canDelete = user.role !== "admin";

                return (
                    <div
                        key={user.id}
                        className="flex items-center gap-3 p-3 border-b last:border-b-0 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                        {/* User Avatar */}
                        <div className="shrink-0 h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                            {getRoleIcon(userRole)}
                        </div>

                        {/* User Info - Takes available space */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="font-semibold text-sm truncate">
                                    {user.name || "Unknown User"}
                                </p>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs font-medium text-primary">
                                    {USER_ROLE_LABELS[userRole]}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    •
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    ID: {user.id}
                                </span>
                            </div>
                            {user.email && (
                                <a
                                    href={`mailto:${user.email}`}
                                    className="text-xs text-primary hover:underline truncate mt-0.5 flex items-center gap-1.5"
                                >
                                    <Mail className="h-3 w-3 shrink-0" />
                                    {user.email}
                                </a>
                            )}
                        </div>

                        {/* Action Menu - Only for non-admin users */}
                        {canDelete ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-9 w-9 p-0 shrink-0"
                                    >
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    {onChangeRole &&
                                        currentUserId !== user.id && (
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    onChangeRole(user)
                                                }
                                            >
                                                <UserPen className="h-4 w-4 mr-2" />
                                                Change Role
                                            </DropdownMenuItem>
                                        )}
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <DropdownMenuItem
                                                onSelect={(e) =>
                                                    e.preventDefault()
                                                }
                                                className="text-destructive focus:text-destructive"
                                            >
                                                <Trash2 className="h-4 w-4 mr-2" />
                                                Delete User
                                            </DropdownMenuItem>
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
                                                    Are you sure you want to
                                                    delete{" "}
                                                    <span className="font-semibold text-foreground">
                                                        {user.name ||
                                                            "this user"}
                                                    </span>
                                                    ? This action cannot be
                                                    undone and will permanently
                                                    remove this user account.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>
                                                    Cancel
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={() =>
                                                        onDeleteUser &&
                                                        onDeleteUser(user.id)
                                                    }
                                                    disabled={isDeleting}
                                                    className="bg-destructive hover:bg-destructive/90"
                                                >
                                                    {isDeleting ? (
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
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="shrink-0 w-9 h-9" />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
