"use client";

import { useState, useEffect } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Layers, Filter } from "lucide-react";
import { useTeacherModules } from "../hooks/useTeacherModules";
import { useModuleFilters } from "../../../../dashboard/features/modules/hooks/useModuleFilters";
import TeacherModuleCard from "./TeacherModuleCard";
import { ModuleSearch } from "../../../../dashboard/features/modules/components/ModuleSearch";
import { ModuleFilters } from "../../../../dashboard/features/modules/components/ModuleFilters";
import { ModuleMobileFilterSheet } from "../../../../dashboard/features/modules/components/ModuleMobileFilterSheet";
import {
    ViewStudentsSheet,
    MobileViewStudentsSheet,
} from "../../../../dashboard/features/modules/components";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";

/**
 * Teacher Modules Page Component
 * Shows modules assigned to the teacher with ability to view and manage students
 */
export default function ModulesPage({ teacherId }: { teacherId: number }) {
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [isStudentsSheetOpen, setIsStudentsSheetOpen] = useState(false);
    const [selectedModuleForStudents, setSelectedModuleForStudents] = useState<
        (typeof teacherModules)[0] | null
    >(null);
    const [isMobile, setIsMobile] = useState(false);

    const {
        teacherModules,
        loading,
        error: modulesError,
        refetch,
    } = useTeacherModules(teacherId);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const {
        searchQuery,
        setSearchQuery,
        selectedStatuses,
        selectedEnrollmentLevels,
        filteredModules: filteredTeacherModules,
        hasActiveFilters,
        handleToggleStatus,
        handleToggleEnrollmentLevel,
        clearFilters,
    } = useModuleFilters(teacherModules);

    const handleManageStudents = (moduleId: number) => {
        const selectedModuleData = teacherModules.find(
            (m) => m.id === moduleId,
        );
        if (selectedModuleData) {
            setSelectedModuleForStudents(selectedModuleData);
            setIsStudentsSheetOpen(true);
        }
    };

    const handleStudentRemovalSuccess = async () => {
        await refetch();
    };

    const totalFilters =
        selectedStatuses.length + selectedEnrollmentLevels.length;

    return (
        <div>
            <div className="m-3 space-y-6">
                {/* Error from fetch */}
                {modulesError && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{modulesError}</AlertDescription>
                    </Alert>
                )}

                {/* Header with Search and Filters */}
                <div className="space-y-4">
                    {/* Title and Module Count */}
                    <div className="flex flex-row items-center justify-between gap-2">
                        <h2 className="text-2xl font-semibold">My Modules</h2>
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                                {filteredTeacherModules.length} of{" "}
                                {teacherModules.length}
                            </span>
                        </div>
                    </div>

                    {/* Search and Filters */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        {/* Search Bar */}
                        <ModuleSearch
                            value={searchQuery}
                            onChange={setSearchQuery}
                            onClear={() => setSearchQuery("")}
                        />

                        {/* Filter Controls - Bottom sheet on mobile, dropdown on desktop */}
                        <div className="hidden sm:block">
                            <ModuleFilters
                                selectedStatuses={selectedStatuses}
                                selectedEnrollmentLevels={
                                    selectedEnrollmentLevels
                                }
                                onToggleStatus={handleToggleStatus}
                                onToggleEnrollmentLevel={
                                    handleToggleEnrollmentLevel
                                }
                                onClear={clearFilters}
                                hasActiveFilters={hasActiveFilters}
                            />
                        </div>

                        {/* Mobile Filter Button */}
                        <Button
                            variant="outline"
                            size="default"
                            onClick={() => setShowMobileFilters(true)}
                            className={`sm:hidden ${
                                totalFilters > 0
                                    ? "bg-primary/10 border-primary/20"
                                    : ""
                            }`}
                        >
                            <Filter className="h-4 w-4 mr-2 shrink-0" />
                            <span className="truncate">Filter</span>
                            <Badge
                                variant={
                                    totalFilters > 0 ? "default" : "secondary"
                                }
                                className={`${
                                    totalFilters > 0
                                        ? "ml-2 h-5 px-1.5 text-xs shrink-0"
                                        : "ml-2 h-5 px-1.5 text-xs opacity-50 shrink-0"
                                }`}
                            >
                                {totalFilters}
                            </Badge>
                        </Button>
                    </div>
                </div>

                {/* Modules Grid or Loading/Empty State */}
                {loading ? (
                    <ContentOnlySkeleton />
                ) : filteredTeacherModules.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Layers className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground text-lg">
                                {hasActiveFilters
                                    ? "No modules match your filters"
                                    : "No modules assigned"}
                            </p>
                            <p className="text-muted-foreground text-sm">
                                {hasActiveFilters
                                    ? "Try adjusting your search or filters"
                                    : "Modules assigned by administrators will appear here"}
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredTeacherModules.map((module) => (
                            <TeacherModuleCard
                                key={module.id}
                                module={module}
                                onViewStudents={handleManageStudents}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Mobile Bottom Sheet for Filters */}
            <ModuleMobileFilterSheet
                isOpen={showMobileFilters}
                onClose={() => setShowMobileFilters(false)}
                selectedStatuses={selectedStatuses}
                selectedEnrollmentLevels={selectedEnrollmentLevels}
                onToggleStatus={handleToggleStatus}
                onToggleEnrollmentLevel={handleToggleEnrollmentLevel}
                onClear={clearFilters}
            />

            {/* View Students Sheet */}
            {selectedModuleForStudents && (
                <>
                    {/* Mobile Bottom Sheet */}
                    <MobileViewStudentsSheet
                        isOpen={isStudentsSheetOpen && isMobile}
                        onClose={() => setIsStudentsSheetOpen(false)}
                        module={selectedModuleForStudents}
                        onSuccess={handleStudentRemovalSuccess}
                    />

                    {/* Desktop Side Sheet */}
                    <ViewStudentsSheet
                        isOpen={isStudentsSheetOpen && !isMobile}
                        onOpenChange={setIsStudentsSheetOpen}
                        module={selectedModuleForStudents}
                        onSuccess={handleStudentRemovalSuccess}
                    />
                </>
            )}
        </div>
    );
}
