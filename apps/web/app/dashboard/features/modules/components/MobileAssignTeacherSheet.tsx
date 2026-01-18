"use client";

import { useState, useEffect } from "react";
import { BACKDROP_FADE_DISTANCE } from "../constants/moduleConstants";
import { useModuleCreateSheet } from "../hooks/useModuleCreateSheet";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import {
    Loader2,
    GraduationCap,
    CheckCircle,
    AlertCircle,
    X,
    Plus,
    Search,
} from "lucide-react";
import { assignTeacher, removeTeacher, getAllUsers } from "@/lib/auth";
import type { Module, User } from "@/lib/auth";
import { cn } from "@/lib/utils";

interface MobileAssignTeacherSheetProps {
    isOpen: boolean;
    onClose: () => void;
    module: Module;
    onSuccess: () => void;
}

export function MobileAssignTeacherSheet({
    isOpen,
    onClose,
    module,
    onSuccess,
}: MobileAssignTeacherSheetProps) {
    const {
        touchStart,
        touchCurrent,
        isDragging,
        keyboardHeight,
        sheetRef,
        handleTouchStart,
        handleTouchMove,
        handleTouchEnd,
    } = useModuleCreateSheet(isOpen);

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
            await fetchTeachers();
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
            await fetchTeachers();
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

    if (!isOpen) return null;

    const translateY = Math.max(0, touchCurrent - touchStart);
    const opacity = 1 - Math.min(1, translateY / BACKDROP_FADE_DISTANCE);

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 sm:hidden"
                onClick={onClose}
                onTouchMove={(e) => e.preventDefault()}
                style={{ opacity }}
            />

            {/* Bottom Sheet */}
            <div
                ref={sheetRef}
                className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white dark:bg-slate-900 rounded-t-2xl shadow-2xl max-h-[90vh] flex flex-col"
                style={{
                    transform: `translateY(${translateY}px)`,
                    transition:
                        isDragging || keyboardHeight > 0
                            ? "none"
                            : "transform 0.3s ease-out",
                    marginBottom:
                        keyboardHeight > 0 ? `${keyboardHeight}px` : "0px",
                }}
            >
                {/* Handle bar - only this area handles drag gestures */}
                <div
                    className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={() => {
                        const shouldClose = handleTouchEnd();
                        if (shouldClose) {
                            onClose();
                        }
                    }}
                >
                    <div className="w-12 h-1.5 bg-muted rounded-full" />
                </div>

                {/* Header */}
                <div className="px-4 pb-3 border-b">
                    <h3 className="text-lg font-semibold mb-1">
                        Manage Teachers
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Assign or remove teachers for {module.module}
                    </p>
                </div>

                {/* Content */}
                <div
                    className="px-4 pt-4 pb-4 overflow-y-auto overscroll-contain -webkit-overflow-scrolling: touch"
                    style={{ maxHeight: "calc(90vh - 140px)" }}
                >
                    {/* Success Alert */}
                    {successMessage && (
                        <Alert className="border-green-500/50 bg-green-500/10 mb-4 animate-in fade-in-50 slide-in-from-top-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertDescription className="text-green-800">
                                {successMessage}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Error Alert */}
                    {error && (
                        <Alert className="border-red-500/50 bg-red-500/10 mb-4 animate-in fade-in-50 slide-in-from-top-2">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-800">
                                {error}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Tabs */}
                    <div className="flex gap-2 border-b mb-4 sticky top-0 bg-white dark:bg-slate-900 z-10 -mx-4 px-4">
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
            </div>
        </>
    );
}
