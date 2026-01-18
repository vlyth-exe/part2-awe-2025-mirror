"use client";

import { useState, useEffect } from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import {
    Loader2,
    GraduationCap,
    CheckCircle,
    AlertCircle,
    X,
    Plus,
    UserPlus,
    Search,
} from "lucide-react";
import { assignTeacher, removeTeacher, getAllUsers } from "@/lib/auth";
import type { Module, User } from "@/lib/auth";
import { cn } from "@/lib/utils";

interface AssignTeacherSheetProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    module: Module;
    onSuccess: () => void;
}

export default function AssignTeacherSheet({
    isOpen,
    onOpenChange,
    module,
    onSuccess,
}: AssignTeacherSheetProps) {
    const [teachers, setTeachers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [assigningTeacherId, setAssigningTeacherId] = useState<number | null>(
        null,
    );
    const [removingTeacherId, setRemovingTeacherId] = useState<number | null>(
        null,
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState<"assigned" | "available">(
        "assigned",
    );
    const [moduleTeachers, setModuleTeachers] = useState<User[]>(
        module.teachers || [],
    );

    const fetchTeachers = async () => {
        try {
            setLoading(true);
            setError(null);
            const allUsers = await getAllUsers();
            const teacherUsers = allUsers.filter(
                (user) => user.role === "teacher",
            );
            setTeachers(teacherUsers);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to fetch teachers",
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchTeachers();
        }
    }, [isOpen]);

    useEffect(() => {
        setModuleTeachers(module.teachers || []);
    }, [module.teachers]);

    const isTeacherAssigned = (teacherId: number) => {
        return moduleTeachers?.some((teacher) => teacher.id === teacherId);
    };

    // Computed value for available teachers count
    const availableTeachersCount = teachers.filter(
        (t) => !isTeacherAssigned(t.id),
    ).length;

    const handleAssignTeacher = async (teacherId: number) => {
        setAssigningTeacherId(teacherId);
        const teacher = teachers.find((t) => t.id === teacherId);

        // Optimistic update - add teacher to list immediately
        if (teacher) {
            setModuleTeachers((prev) => [...prev, teacher]);
        }

        try {
            await assignTeacher(module.id, teacherId);
            setSuccessMessage("Teacher assigned successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
            onSuccess();
            await fetchTeachers(); // Refresh teachers to get latest state from server
        } catch (err) {
            // Rollback on error
            if (teacher) {
                setModuleTeachers((prev) =>
                    prev.filter((t) => t.id !== teacherId),
                );
            }
            setError(
                err instanceof Error ? err.message : "Failed to assign teacher",
            );
        } finally {
            setAssigningTeacherId(null);
        }
    };

    const handleRemoveTeacher = async (teacherId: number) => {
        setRemovingTeacherId(teacherId);

        // Optimistic update - remove teacher from list immediately
        const removedTeacher = moduleTeachers.find((t) => t.id === teacherId);
        setModuleTeachers((prev) => prev.filter((t) => t.id !== teacherId));

        try {
            await removeTeacher(module.id, teacherId);
            setSuccessMessage("Teacher removed successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
            onSuccess();
            await fetchTeachers(); // Refresh teachers to get latest state from server
        } catch (err) {
            // Rollback on error
            if (removedTeacher) {
                setModuleTeachers((prev) => [...prev, removedTeacher]);
            }
            setError(
                err instanceof Error ? err.message : "Failed to remove teacher",
            );
        } finally {
            setRemovingTeacherId(null);
        }
    };

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                        <UserPlus className="h-5 w-5" />
                        Manage Teachers
                    </SheetTitle>
                    <SheetDescription>
                        Assign or remove teachers for{" "}
                        <span className="font-semibold">{module.module}</span>
                    </SheetDescription>
                </SheetHeader>

                <div className="mt-6 px-4 space-y-4">
                    {/* Success Alert */}
                    {successMessage && (
                        <Alert className="border-green-500/50 bg-green-500/10 animate-in fade-in-50 slide-in-from-top-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertDescription className="text-green-800">
                                {successMessage}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Error Alert */}
                    {error && (
                        <Alert className="border-red-500/50 bg-red-500/10 animate-in fade-in-50 slide-in-from-top-2">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-800">
                                {error}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Tabs */}
                    <div className="flex gap-2 border-b">
                        <button
                            onClick={() => setActiveTab("assigned")}
                            className={cn(
                                "flex-1 pb-3 text-sm font-medium transition-colors border-b-2",
                                activeTab === "assigned"
                                    ? "border-primary text-primary"
                                    : "border-transparent text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <GraduationCap className="h-4 w-4" />
                                Assigned ({moduleTeachers?.length || 0})
                            </div>
                        </button>
                        <button
                            onClick={() => setActiveTab("available")}
                            className={cn(
                                "flex-1 pb-3 text-sm font-medium transition-colors border-b-2",
                                activeTab === "available"
                                    ? "border-primary text-primary"
                                    : "border-transparent text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <Plus className="h-4 w-4" />
                                Available ({availableTeachersCount})
                            </div>
                        </button>
                    </div>

                    {/* Currently Assigned Teachers Tab */}
                    {activeTab === "assigned" && (
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                                <GraduationCap className="h-4 w-4 text-muted-foreground" />
                                Currently Assigned Teachers
                            </h3>
                            {moduleTeachers && moduleTeachers.length > 0 ? (
                                <div className="space-y-2">
                                    {moduleTeachers.map((teacher) => (
                                        <Card
                                            key={teacher.id}
                                            className="border-primary/20 bg-primary/5 animate-in fade-in slide-in-from-bottom duration-200"
                                        >
                                            <CardContent className="p-3">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <p className="font-medium text-sm">
                                                            {teacher.name}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {teacher.email}
                                                        </p>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleRemoveTeacher(
                                                                teacher.id,
                                                            )
                                                        }
                                                        disabled={
                                                            removingTeacherId ===
                                                            teacher.id
                                                        }
                                                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                    >
                                                        {removingTeacherId ===
                                                        teacher.id ? (
                                                            <Loader2 className="h-4 w-4 animate-spin" />
                                                        ) : (
                                                            <X className="h-4 w-4" />
                                                        )}
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <Card className="border-dashed">
                                    <CardContent className="p-6 text-center">
                                        <GraduationCap className="h-8 w-8 text-muted-foreground mx-auto mb-2 opacity-50" />
                                        <p className="text-sm text-muted-foreground">
                                            No teachers assigned yet
                                        </p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    )}

                    {/* Available Teachers Tab */}
                    {activeTab === "available" && (
                        <div className="space-y-3">
                            {/* Search Input */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    placeholder="Search teachers by name or email..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="pl-10 text-sm"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        aria-label="Clear search"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                            {loading ? (
                                <Card>
                                    <CardContent className="flex items-center justify-center py-8">
                                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                                    </CardContent>
                                </Card>
                            ) : teachers
                                  .filter(
                                      (teacher) =>
                                          !isTeacherAssigned(teacher.id),
                                  )
                                  .filter(
                                      (teacher) =>
                                          !searchQuery ||
                                          teacher.name
                                              .toLowerCase()
                                              .includes(
                                                  searchQuery.toLowerCase(),
                                              ) ||
                                          teacher.email
                                              .toLowerCase()
                                              .includes(
                                                  searchQuery.toLowerCase(),
                                              ),
                                  ).length === 0 ? (
                                <Card className="border-dashed">
                                    <CardContent className="p-6 text-center">
                                        <GraduationCap className="h-8 w-8 text-muted-foreground mx-auto mb-2 opacity-50" />
                                        <p className="text-sm text-muted-foreground">
                                            {searchQuery
                                                ? "No teachers match your search"
                                                : "No additional teachers available"}
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="space-y-2">
                                    {teachers
                                        .filter(
                                            (teacher) =>
                                                !isTeacherAssigned(teacher.id),
                                        )
                                        .filter(
                                            (teacher) =>
                                                !searchQuery ||
                                                teacher.name
                                                    .toLowerCase()
                                                    .includes(
                                                        searchQuery.toLowerCase(),
                                                    ) ||
                                                teacher.email
                                                    .toLowerCase()
                                                    .includes(
                                                        searchQuery.toLowerCase(),
                                                    ),
                                        )
                                        .map((teacher) => (
                                            <Card
                                                key={teacher.id}
                                                className="animate-in fade-in slide-in-from-bottom duration-200"
                                            >
                                                <CardContent className="p-3">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex-1">
                                                            <p className="font-medium text-sm">
                                                                {teacher.name}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {teacher.email}
                                                            </p>
                                                        </div>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleAssignTeacher(
                                                                    teacher.id,
                                                                )
                                                            }
                                                            disabled={
                                                                assigningTeacherId ===
                                                                teacher.id
                                                            }
                                                            className={cn(
                                                                "h-8 text-xs",
                                                                assigningTeacherId ===
                                                                    teacher.id &&
                                                                    "opacity-50",
                                                            )}
                                                        >
                                                            {assigningTeacherId ===
                                                            teacher.id ? (
                                                                <>
                                                                    <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
                                                                    Adding...
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Plus className="mr-1.5 h-3 w-3" />
                                                                    Assign
                                                                </>
                                                            )}
                                                        </Button>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
