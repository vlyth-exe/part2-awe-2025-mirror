"use client";

import { useState, useEffect } from "react";
import { toggleModuleAvailability, deleteModule } from "@/lib/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle, Layers, Plus, Filter } from "lucide-react";
import { useModules } from "../../../features/modules/hooks/useModules";
import { useModuleFilters } from "../../../features/modules/hooks/useModuleFilters";
import ModuleCard from "../../../features/modules/components/ModuleCard";
import { MobileCreateSheet } from "../../../features/modules/components/MobileCreateSheet";
import DesktopCreateSheet from "../../../features/modules/components/DesktopCreateSheet";
import { ModuleSearch } from "../../../features/modules/components/ModuleSearch";
import { ModuleFilters } from "../../../features/modules/components/ModuleFilters";
import { ModuleMobileFilterSheet } from "../../../features/modules/components/ModuleMobileFilterSheet";
import {
    AssignTeacherSheet,
    MobileAssignTeacherSheet,
    ViewStudentsSheet,
    MobileViewStudentsSheet,
} from "../../../features/modules/components";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";

/**
 * Modules Page Component
 * Main page component for modules management
 * Handles overall state, module fetching, filtering, and responsive sheet display
 */
export default function ModulesPage() {
    const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
    const [isDesktopSheetOpen, setIsDesktopSheetOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [togglingModuleId, setTogglingModuleId] = useState<number | null>(
        null,
    );
    const [deletingModuleId, setDeletingModuleId] = useState<number | null>(
        null,
    );
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [visibleCount, setVisibleCount] = useState(10);
    const [isTeacherSheetOpen, setIsTeacherSheetOpen] = useState(false);
    const [selectedModule, setSelectedModule] = useState<
        (typeof modules)[0] | null
    >(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isStudentsSheetOpen, setIsStudentsSheetOpen] = useState(false);
    const [selectedModuleForStudents, setSelectedModuleForStudents] = useState<
        (typeof modules)[0] | null
    >(null);

    const { modules, loading, error: modulesError, refetch } = useModules();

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
        filteredModules,
        hasActiveFilters,
        handleToggleStatus,
        handleToggleEnrollmentLevel,
        clearFilters,
    } = useModuleFilters(modules);

    const handleModuleCreated = async () => {
        await refetch();
        setSuccessMessage("Module created successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
    };

    const handleToggleAvailability = async (moduleId: number) => {
        setTogglingModuleId(moduleId);
        try {
            await toggleModuleAvailability(moduleId);
            await refetch();
            setSuccessMessage("Module availability updated successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to toggle module availability",
            );
        } finally {
            setTogglingModuleId(null);
        }
    };

    const handleManageTeachers = (moduleId: number) => {
        const selectedModuleData = modules.find((m) => m.id === moduleId);
        if (selectedModuleData) {
            setSelectedModule(selectedModuleData);
            setIsTeacherSheetOpen(true);
        }
    };

    const handleTeacherAssignmentSuccess = async () => {
        await refetch();
    };

    const handleManageStudents = (moduleId: number) => {
        const selectedModuleData = modules.find((m) => m.id === moduleId);
        if (selectedModuleData) {
            setSelectedModuleForStudents(selectedModuleData);
            setIsStudentsSheetOpen(true);
        }
    };

    const handleStudentRemovalSuccess = async () => {
        await refetch();
    };

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 10);
    };

    const handleDeleteModule = async (moduleId: number) => {
        setDeletingModuleId(moduleId);
        try {
            await deleteModule(moduleId);
            await refetch();
            setSuccessMessage("Module deleted successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete module",
            );
        } finally {
            setDeletingModuleId(null);
        }
    };

    const totalFilters =
        selectedStatuses.length + selectedEnrollmentLevels.length;

    return (
        <div>
            <div className="m-3 space-y-6">
                {/* Success Alert */}
                {successMessage && (
                    <Alert className="mb-4" variant="default">
                        <CheckCircle className="h-4 w-4" />
                        <AlertDescription>{successMessage}</AlertDescription>
                    </Alert>
                )}

                {/* Error Alert */}
                {error && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {/* Error from fetch */}
                {modulesError && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{modulesError}</AlertDescription>
                    </Alert>
                )}

                {/* Header with Search, Filters, and Create Button */}
                <div className="space-y-4">
                    {/* Title and Module Count */}
                    <div className="flex flex-row items-center justify-between gap-2">
                        <h2 className="text-2xl font-semibold">Modules</h2>
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                                {filteredModules.length} of {modules.length}
                            </span>
                        </div>
                    </div>

                    {/* Search and Filters - stacked on mobile, row on desktop */}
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

                        {/* Desktop Create Button */}
                        <div className="hidden sm:flex">
                            <DesktopCreateSheet
                                isOpen={isDesktopSheetOpen}
                                onOpenChange={setIsDesktopSheetOpen}
                                onSuccess={handleModuleCreated}
                            />
                        </div>

                        {/* Mobile Create Button */}
                        <Button
                            onClick={() => setIsMobileSheetOpen(true)}
                            className="sm:hidden"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Create Module
                        </Button>
                    </div>
                </div>

                {/* Mobile Sheet - renders separately from header */}
                <MobileCreateSheet
                    isOpen={isMobileSheetOpen}
                    onClose={() => setIsMobileSheetOpen(false)}
                    onSuccess={handleModuleCreated}
                />

                {/* Modules Grid or Loading/Empty State */}
                {loading ? (
                    <ContentOnlySkeleton />
                ) : filteredModules.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Layers className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground text-lg">
                                {hasActiveFilters
                                    ? "No modules match your filters"
                                    : "No modules found"}
                            </p>
                            <p className="text-muted-foreground text-sm">
                                {hasActiveFilters
                                    ? "Try adjusting your search or filters"
                                    : "Create your first module to get started"}
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {filteredModules
                                .slice(0, visibleCount)
                                .map((module) => (
                                    <ModuleCard
                                        key={module.id}
                                        module={module}
                                        onToggleAvailability={
                                            handleToggleAvailability
                                        }
                                        isToggling={
                                            togglingModuleId === module.id
                                        }
                                        onDelete={handleDeleteModule}
                                        isDeleting={
                                            deletingModuleId === module.id
                                        }
                                        onManageTeachers={handleManageTeachers}
                                        onViewStudents={handleManageStudents}
                                    />
                                ))}
                        </div>

                        {/* Load More Button */}
                        {filteredModules.length > visibleCount && (
                            <div className="flex justify-center pt-4">
                                <Button
                                    onClick={handleLoadMore}
                                    variant="outline"
                                    className="w-full sm:w-auto"
                                >
                                    Load More
                                </Button>
                            </div>
                        )}
                    </>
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

            {/* Assign Teacher Sheet */}
            {selectedModule && (
                <>
                    {/* Mobile Bottom Sheet */}
                    <MobileAssignTeacherSheet
                        isOpen={isTeacherSheetOpen && isMobile}
                        onClose={() => setIsTeacherSheetOpen(false)}
                        module={selectedModule}
                        onSuccess={handleTeacherAssignmentSuccess}
                    />

                    {/* Desktop Side Sheet */}
                    <AssignTeacherSheet
                        isOpen={isTeacherSheetOpen && !isMobile}
                        onOpenChange={setIsTeacherSheetOpen}
                        module={selectedModule}
                        onSuccess={handleTeacherAssignmentSuccess}
                    />
                </>
            )}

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
