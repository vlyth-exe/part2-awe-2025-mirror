"use client";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CreateModuleForm from "../../../roles/admin/components/CreateModuleForm";
import type { DesktopCreateSheetProps } from "../types/module";

/**
 * Desktop side sheet component for creating modules
 * Wraps the Sheet component from shadcn/ui for desktop use
 */
export default function DesktopCreateSheet({
    isOpen,
    onOpenChange,
    onSuccess,
}: DesktopCreateSheetProps) {
    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Module
                </Button>
            </SheetTrigger>
            <SheetContent side="right">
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
                            onSuccess();
                            onOpenChange(false);
                        }}
                        onCancel={() => onOpenChange(false)}
                    />
                </div>
            </SheetContent>
        </Sheet>
    );
}
