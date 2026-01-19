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
import { Badge } from "@/components/ui/badge";
import {
    Loader2,
    GraduationCap,
    CheckCircle,
    AlertCircle,
    Search,
    UserMinus,
} from "lucide-react";
import { removeStudent } from "@/lib/auth";
import type { Module, ModuleStudent } from "@/lib/auth";

interface ViewStudentsSheetProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    module: Module;
    onSuccess: () => void;
}

export default function ViewStudentsSheet({
    isOpen,
    onOpenChange,
    module,
    onSuccess,
}: ViewStudentsSheetProps) {
    const [loading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [removingStudentId, setRemovingStudentId] = useState<number | null>(
        null,
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [moduleStudents, setModuleStudents] = useState<ModuleStudent[]>(
        module.students || [],
    );

    useEffect(() => {
        setModuleStudents(module.students || []);
    }, [module.students]);

    const handleRemoveStudent = async (studentId: number) => {
        setRemovingStudentId(studentId);

        // Optimistic update - remove student from list immediately
        const removedStudent = moduleStudents.find((s) => s.id === studentId);
        setModuleStudents((prev) => prev.filter((s) => s.id !== studentId));

        try {
            await removeStudent(module.id, studentId);
            setSuccessMessage("Student removed successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
            onSuccess();
        } catch (err) {
            // Rollback on error
            if (removedStudent) {
                setModuleStudents((prev) => [...prev, removedStudent]);
            }
            setError(
                err instanceof Error ? err.message : "Failed to remove student",
            );
        } finally {
            setRemovingStudentId(null);
        }
    };

    const filteredStudents = moduleStudents.filter(
        (student) =>
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.email.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="w-full sm:max-w-md overflow-y-auto"
            >
                <SheetHeader>
                    <SheetTitle>Module Students</SheetTitle>
                    <SheetDescription>
                        View and manage students enrolled in{" "}
                        <span className="font-semibold text-foreground">
                            {module.module}
                        </span>
                    </SheetDescription>
                </SheetHeader>

                <div className="mt-6 px-4 space-y-4">
                    {/* Success Alert */}
                    {successMessage && (
                        <Alert className="mb-4" variant="default">
                            <CheckCircle className="h-4 w-4" />
                            <AlertDescription>
                                {successMessage}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Error Alert */}
                    {error && (
                        <Alert className="mb-4" variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search students..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>

                    {/* Students List */}
                    {loading ? (
                        <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : filteredStudents.length === 0 ? (
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center py-8">
                                <GraduationCap className="h-12 w-12 text-muted-foreground mb-4" />
                                <p className="text-muted-foreground text-center">
                                    {searchQuery
                                        ? "No students match your search"
                                        : "No students enrolled in this module"}
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-2">
                            {filteredStudents.map((student) => (
                                <Card key={student.id}>
                                    <CardContent className="p-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <GraduationCap className="h-4 w-4 text-muted-foreground shrink-0" />
                                                    <h4 className="font-semibold text-sm truncate">
                                                        {student.name}
                                                    </h4>
                                                </div>
                                                <p className="text-xs text-muted-foreground ml-6 truncate">
                                                    {student.email}
                                                </p>
                                                <div className="flex gap-2 mt-2 ml-6">
                                                    <Badge
                                                        variant="secondary"
                                                        className="text-xs"
                                                    >
                                                        {student.pivot.status}
                                                    </Badge>
                                                    {student.pivot
                                                        .enrolled_date && (
                                                        <span className="text-xs text-muted-foreground">
                                                            Enrolled:{" "}
                                                            {new Date(
                                                                student.pivot
                                                                    .enrolled_date,
                                                            ).toLocaleDateString()}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="px-2 py-1 h-8 text-slate-500 hover:text-destructive hover:bg-destructive/10 shrink-0"
                                                onClick={() =>
                                                    handleRemoveStudent(
                                                        student.id,
                                                    )
                                                }
                                                disabled={
                                                    removingStudentId ===
                                                    student.id
                                                }
                                                aria-label="Remove student"
                                            >
                                                {removingStudentId ===
                                                student.id ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    <UserMinus className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
