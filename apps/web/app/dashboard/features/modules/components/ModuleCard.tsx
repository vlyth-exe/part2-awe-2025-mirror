"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    Users,
    GraduationCap,
    Loader2,
    Power,
    PowerOff,
    Trash2,
    AlertTriangle,
    UserPlus,
} from "lucide-react";
import type { ModuleCardProps } from "../types/module";

/**
 * Module Card Component
 * Displays a single module with its details and toggle availability action
 */
export default function ModuleCard({
    module,
    onToggleAvailability,
    isToggling,
    onDelete,
    isDeleting,
    onManageTeachers,
    onViewStudents,
}: ModuleCardProps) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className="text-xl mb-1">
                            {module.module}
                        </CardTitle>
                        <CardDescription className="text-xs">
                            ID: {module.id}
                        </CardDescription>
                    </div>
                    <Badge variant={module.active ? "default" : "secondary"}>
                        {module.active ? "Active" : "Inactive"}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-muted-foreground">Students</p>
                            <p className="font-semibold">
                                {module.students?.length || 0}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-muted-foreground">Teachers</p>
                            <p className="font-semibold">
                                {module.teachers?.length || 0}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button
                        variant={module.active ? "outline" : "default"}
                        size="sm"
                        className="flex-1"
                        onClick={() => onToggleAvailability(module.id)}
                        disabled={isToggling}
                    >
                        {isToggling ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Updating...
                            </>
                        ) : module.active ? (
                            <>
                                <PowerOff className="mr-2 h-4 w-4" />
                                Make Unavailable
                            </>
                        ) : (
                            <>
                                <Power className="mr-2 h-4 w-4" />
                                Make Available
                            </>
                        )}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="px-3"
                        onClick={() =>
                            onManageTeachers && onManageTeachers(module.id)
                        }
                    >
                        <UserPlus className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="px-3"
                        onClick={() =>
                            onViewStudents && onViewStudents(module.id)
                        }
                    >
                        <Users className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="px-3 text-slate-500 hover:text-destructive hover:bg-destructive/10"
                                disabled={isDeleting}
                                aria-label="Delete module"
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
                                            Delete Module
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Are you sure you want to delete{" "}
                                            <span className="font-semibold text-foreground">
                                                {module.module}
                                            </span>
                                            ? This action cannot be undone and
                                            will permanently remove this module
                                            and all its associated data.
                                        </AlertDialogDescription>
                                    </div>
                                </div>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={() =>
                                        onDelete && onDelete(module.id)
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
                                        "Delete Module"
                                    )}
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardContent>
        </Card>
    );
}
