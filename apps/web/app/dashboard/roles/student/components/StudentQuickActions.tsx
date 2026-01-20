import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Layers, History } from "lucide-react";

interface StudentQuickActionsProps {
    /** Optional handler to change the current dashboard section */
    onSectionChange?: (
        section: "overview" | "current" | "available" | "completed",
    ) => void;
}

export default function StudentQuickActions({
    onSectionChange,
}: StudentQuickActionsProps) {
    const actions = [
        {
            id: "available",
            label: "Browse Modules",
            description: "Explore available modules to enroll in",
            icon: PlusCircle,
            color: "text-primary bg-primary/10 dark:text-primary dark:bg-primary/10",
        },
        {
            id: "current",
            label: "My Modules",
            description: "View your current enrolled modules",
            icon: Layers,
            color: "text-primary bg-primary/10 dark:text-primary dark:bg-primary/10",
        },
        {
            id: "completed",
            label: "History",
            description: "Review completed modules and grades",
            icon: History,
            color: "text-primary bg-primary/10 dark:text-primary dark:bg-primary/10",
        },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {actions.map((action) => {
                        const Icon = action.icon;
                        return (
                            <Button
                                key={action.id}
                                variant="ghost"
                                className="w-full justify-start h-auto py-4 px-4 hover:bg-accent whitespace-normal"
                                onClick={() =>
                                    onSectionChange?.(
                                        action.id as
                                            | "overview"
                                            | "current"
                                            | "available"
                                            | "completed",
                                    )
                                }
                            >
                                <div
                                    className={`mr-4 rounded-full p-2 shrink-0 ${action.color}`}
                                >
                                    <Icon className="h-5 w-5" />
                                </div>
                                <div className="text-left flex-1 min-w-0">
                                    <div className="font-semibold break-words">
                                        {action.label}
                                    </div>
                                    <div className="text-sm text-muted-foreground break-words">
                                        {action.description}
                                    </div>
                                </div>
                            </Button>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
