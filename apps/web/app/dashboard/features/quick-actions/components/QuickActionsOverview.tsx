"use client";

import React, { useCallback, useState, useEffect } from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";

import QuickActionsCard from "./QuickActionsCard";
import { useQuickActionsIntegration } from "../hooks/useQuickActionsIntegration";
import AddUserSheet from "@/dashboard/features/add-user/components/AddUserSheet";
import { MobileAddUserSheet } from "@/dashboard/features/add-user/components";
import { MobileCreateSheet } from "@/dashboard/features/modules/components/MobileCreateSheet";
import CreateModuleForm from "@/dashboard/roles/admin/components/CreateModuleForm";

interface QuickActionsOverviewProps {
    /** Optional callback when a user is added */
    onUserAdded?: () => void;
    /** Optional callback when a module is created */
    onModuleCreated?: () => void;
    /** Optional handler to change to current dashboard section */
    onSectionChange?: (
        section: "overview" | "modules" | "users" | "stats",
    ) => void;
}

/**
 * QuickActionsOverview Component
 *
 * Integrated quick actions card for admin dashboard overview page.
 * Manages connection between quick action buttons and their corresponding
 * sheets/dialogs for creating modules, adding users, and navigation.
 *
 * @example
 * function OverviewPage() {
 *   return (
 *     <div className="grid gap-4 md:grid-cols-2">
 *       <QuickActionsOverview onModuleCreated={refreshData} />
 *       <RecentActivityCard />
 *     </div>
 *   );
 * }
 */
export default function QuickActionsOverview({
    onUserAdded,
    onModuleCreated,
    onSectionChange,
}: QuickActionsOverviewProps) {
    console.log("🔄 QuickActionsOverview - Rendering");

    // Detect if we're on mobile
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640);
        };

        // Initial check
        checkMobile();

        // Listen for resize events
        window.addEventListener("resize", checkMobile);

        // Cleanup on unmount
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Handler for section navigation actions
    const handleSectionNavigate = useCallback(
        (path: string) => {
            console.log(
                "🔀 QuickActionsOverview - Handle navigation to:",
                path,
            );
            // Map URL paths to section IDs
            const sectionMap: Record<
                string,
                "overview" | "modules" | "users" | "stats"
            > = {
                "/dashboard/overview": "overview",
                "/dashboard/modules": "modules",
                "/dashboard/users": "users",
                "/dashboard/stats": "stats",
            };

            const section = sectionMap[path];
            if (section && onSectionChange) {
                console.log("✓ Changing section to:", section);
                onSectionChange(section);
            }
        },
        [onSectionChange],
    );

    // Handler when add user action completes
    const handleUserAdded = useCallback(() => {
        if (onUserAdded) {
            onUserAdded();
        }
    }, [onUserAdded]);

    // Handler when create module action completes
    const handleModuleCreated = useCallback(() => {
        if (onModuleCreated) {
            onModuleCreated();
        }
    }, [onModuleCreated]);

    // Get integrated actions and state
    const { integratedActions, openSheet, handlers } =
        useQuickActionsIntegration({
            onNavigate: handleSectionNavigate,
            onAddUser: handleUserAdded,
            onCreateModule: handleModuleCreated,
        });

    return (
        <>
            <QuickActionsCard
                title="Quick Actions"
                description="Frequently used admin tasks"
                actions={integratedActions}
                columns={1}
            />

            {/* Add User Sheet - Mobile Bottom Sheet */}
            {isMobile && (
                <MobileAddUserSheet
                    isOpen={openSheet === "add-user"}
                    onClose={() => {
                        console.log("✕ Mobile Add User Sheet closed");
                        handlers.closeSheet();
                    }}
                    onUserAdded={() => {
                        console.log(
                            "✓ User added on mobile, completing action",
                        );
                        handlers.handleActionComplete("add-user");
                    }}
                />
            )}

            {/* Add User Sheet - Desktop Side Sheet */}
            {!isMobile && (
                <AddUserSheet
                    isOpen={openSheet === "add-user"}
                    onClose={() => {
                        console.log("✕ Desktop Add User Sheet closed");
                        handlers.closeSheet();
                    }}
                    onUserAdded={() => {
                        console.log(
                            "✓ User added on desktop, completing action",
                        );
                        handlers.handleActionComplete("add-user");
                    }}
                />
            )}

            {/* Create Module Sheet - Mobile Bottom Sheet */}
            {isMobile && (
                <MobileCreateSheet
                    isOpen={openSheet === "create-module"}
                    onClose={() => {
                        console.log("✕ Mobile Create Module Sheet closed");
                        handlers.closeSheet();
                    }}
                    onSuccess={() => {
                        console.log(
                            "✓ Module created on mobile, completing action",
                        );
                        handlers.handleActionComplete("create-module");
                    }}
                />
            )}

            {/* Create Module Sheet - Desktop Side Sheet */}
            {!isMobile && (
                <Sheet
                    open={openSheet === "create-module"}
                    onOpenChange={(open) => {
                        console.log(
                            "📂 Desktop Create Module Sheet state changed:",
                            open,
                        );
                        if (!open) {
                            handlers.closeSheet();
                        }
                    }}
                >
                    <SheetContent side="right" className="w-full sm:max-w-md">
                        <SheetHeader>
                            <SheetTitle>Create New Module</SheetTitle>
                            <SheetDescription>
                                Create a new module and set its availability for
                                enrollment.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="px-4 pb-4">
                            <CreateModuleForm
                                onSuccess={() => {
                                    console.log(
                                        "✓ Module created on desktop, completing action",
                                    );
                                    handlers.handleActionComplete(
                                        "create-module",
                                    );
                                }}
                                onCancel={() => {
                                    console.log("✕ Module creation cancelled");
                                    handlers.closeSheet();
                                }}
                            />
                        </div>
                    </SheetContent>
                </Sheet>
            )}
        </>
    );
}
