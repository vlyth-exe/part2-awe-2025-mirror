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
    Users,
    GraduationCap,
    Loader2,
    Power,
    PowerOff,
} from "lucide-react";
import type { Module } from "@/lib/auth";
import type { ModuleCardProps } from "../types/module";

/**
 * Module Card Component
 * Displays a single module with its details and toggle availability action
 */
export default function ModuleCard({
    module,
    onToggleAvailability,
    isToggling,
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

                <Button
                    variant={module.active ? "outline" : "default"}
                    size="sm"
                    className="w-full"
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
            </CardContent>
        </Card>
    );
}
