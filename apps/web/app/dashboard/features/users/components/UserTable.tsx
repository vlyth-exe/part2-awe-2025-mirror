"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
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
    GraduationCap,
    UserRoundCheck,
    Trash2,
    AlertTriangle,
    Loader2,
    UserPen,
} from "lucide-react";
import type { User as UserType } from "@/lib/auth";
import { USER_ROLE_LABELS } from "../constants/userTypes";
import type { UserRoleType } from "../constants/userTypes";

interface UserTableProps {
    users: UserType[];
    onDeleteUser?: (userId: number) => void;
    deletingUserId?: number | null;
    onChangeRole?: (user: UserType) => void;
    currentUserId?: number | null;
}

/**
 * User Table Component
 * Displays users in a responsive table format with their details
 */
export default function UserTable({
    users,
    onDeleteUser,
    deletingUserId,
    onChangeRole,
    currentUserId,
}: UserTableProps) {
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
        <div className="rounded-md border bg-white dark:bg-slate-900">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="hidden md:table-cell">
                            Created
                        </TableHead>
                        <TableHead className="w-[70px]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => {
                        const userRole = (user.role || "none") as UserRoleType;
                        const isDeleting = deletingUserId === user.id;
                        const canDelete = user.role !== "admin";

                        return (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium text-xs">
                                    {user.id}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                            <User className="h-4 w-4 text-slate-500" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-medium text-sm">
                                                {user.name || "Unknown User"}
                                            </span>
                                            <span className="text-xs text-muted-foreground sm:hidden">
                                                {user.email || "No email"}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    {user.email ? (
                                        <a
                                            href={`mailto:${user.email}`}
                                            className="flex items-center gap-2 text-sm text-primary hover:underline"
                                        >
                                            <Mail className="h-3 w-3 shrink-0" />
                                            <span className="truncate max-w-[200px]">
                                                {user.email}
                                            </span>
                                        </a>
                                    ) : (
                                        <div className="flex items-center gap-2 text-sm">
                                            <Mail className="h-3 w-3 text-muted-foreground" />
                                            <span className="truncate max-w-[200px]">
                                                No email
                                            </span>
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant={
                                            user.role ? "default" : "secondary"
                                        }
                                        className="flex items-center gap-1 text-xs"
                                    >
                                        {getRoleIcon(userRole)}
                                        {USER_ROLE_LABELS[userRole]}
                                    </Badge>
                                </TableCell>
                                <TableCell className="hidden md:table-cell text-xs text-muted-foreground">
                                    {user.created_at ? (
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(
                                                user.created_at,
                                            ).toLocaleDateString()}
                                        </div>
                                    ) : (
                                        "N/A"
                                    )}
                                </TableCell>
                                <TableCell>
                                    {canDelete ? (
                                        <div className="flex items-center gap-1">
                                            {onChangeRole &&
                                                currentUserId !== user.id && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 w-8 p-0 text-slate-500 hover:text-primary hover:bg-primary/10"
                                                        onClick={() =>
                                                            onChangeRole(user)
                                                        }
                                                        aria-label="Change user role"
                                                    >
                                                        <UserPen className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 w-8 p-0 text-slate-500 hover:text-destructive hover:bg-destructive/10"
                                                        disabled={isDeleting}
                                                        aria-label="Delete user"
                                                    >
                                                        {isDeleting ? (
                                                            <Loader2 className="h-4 w-4 animate-spin" />
                                                        ) : (
                                                            <Trash2 className="h-4 w-4" />
                                                        )}
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-3">
                                                            <div className="flex justify-center sm:block">
                                                                <div className="shrink-0 w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                                                                    <AlertTriangle className="h-6 w-6 text-destructive" />
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-col gap-2 text-center sm:text-left">
                                                                <AlertDialogTitle className="text-xl">
                                                                    Delete User
                                                                </AlertDialogTitle>
                                                                <AlertDialogDescription>
                                                                    Are you sure
                                                                    you want to
                                                                    delete{" "}
                                                                    <span className="font-semibold text-foreground">
                                                                        {user.name ||
                                                                            "this user"}
                                                                    </span>
                                                                    ? This
                                                                    action
                                                                    cannot be
                                                                    undone and
                                                                    will
                                                                    permanently
                                                                    remove this
                                                                    user account
                                                                    and all
                                                                    their data.
                                                                </AlertDialogDescription>
                                                            </div>
                                                        </div>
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
                                                                isDeleting
                                                            }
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
                                        </div>
                                    ) : (
                                        <span className="text-xs text-muted-foreground">
                                            N/A
                                        </span>
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
