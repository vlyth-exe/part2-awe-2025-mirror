"use client";

import { useState } from "react";
import { toggleModuleAvailability } from "@/lib/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, AlertCircle, Loader2, Layers, Plus } from "lucide-react";
import { useModules } from "../hooks/useModules";
import ModuleCard from "./ModuleCard";
import { MobileCreateSheet } from "./MobileCreateSheet";
import DesktopCreateSheet from "./DesktopCreateSheet";

/**
 * Modules Page Component
 * Main page component for modules management
 * Handles overall state, module fetching, and responsive sheet display
 */
export default function ModulesPage() {
    const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
    const [isDesktopSheetOpen, setIsDesktopSheetOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [togglingModuleId, setTogglingModuleId] = useState<number | null>(
        null,
    );

    const { modules, loading, error: modulesError, refetch } = useModules();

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

    return (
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

            {/* Header with Create Button */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Modules Management</h2>

                {/* Desktop Sheet */}
                <div className="hidden sm:flex">
                    <DesktopCreateSheet
                        isOpen={isDesktopSheetOpen}
                        onOpenChange={setIsDesktopSheetOpen}
                        onSuccess={handleModuleCreated}
                    />
                </div>

                {/* Mobile trigger button - separate from desktop sheet */}
                <Button
                    onClick={() => setIsMobileSheetOpen(true)}
                    className="sm:hidden"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Create Module
                </Button>
            </div>

            {/* Mobile Sheet - renders separately from header */}
            <MobileCreateSheet
                isOpen={isMobileSheetOpen}
                onClose={() => setIsMobileSheetOpen(false)}
                onSuccess={handleModuleCreated}
            />

            {/* Modules Grid or Loading/Empty State */}
            {loading ? (
                <Card>
                    <CardContent className="flex items-center justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </CardContent>
                </Card>
            ) : modules.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <Layers className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="text-muted-foreground text-lg">
                            No modules found
                        </p>
                        <p className="text-muted-foreground text-sm">
                            Create your first module to get started
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {modules.map((module) => (
                        <ModuleCard
                            key={module.id}
                            module={module}
                            onToggleAvailability={handleToggleAvailability}
                            isToggling={togglingModuleId === module.id}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
