"use client";

import { Users, Search, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Props for StudentsEmptyState component
 */
interface StudentsEmptyStateProps {
    /** Whether the empty state is due to active filters */
    hasFilters?: boolean;
    /** Whether currently loading data */
    loading?: boolean;
}

/**
 * StudentsEmptyState Component
 *
 * Displays a friendly empty state when no students are found.
 * Shows different messages based on whether filters are active or not.
 *
 * @example
 * // No students at all
 * <StudentsEmptyState />
 *
 * // No results after filtering
 * <StudentsEmptyState hasFilters={true} />
 */
export default function StudentsEmptyState({
    hasFilters = false,
    loading = false,
}: StudentsEmptyStateProps) {
    if (loading) {
        return null; // Do not show empty state while loading
    }

    if (hasFilters) {
        return (
            <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 px-6">
                    <div className="rounded-full bg-muted p-4 mb-4">
                        <Search className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                        No students found
                    </h3>
                    <p className="text-muted-foreground text-center text-sm max-w-md">
                        We were unable to find any students matching your
                        current filters. Try adjusting your search or clearing
                        some filters to see more results.
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 px-6">
                <div className="rounded-full bg-muted p-4 mb-4">
                    <Users className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                    No students enrolled
                </h3>
                <p className="text-muted-foreground text-center text-sm max-w-md mb-4">
                    No students have enrolled in any of your modules yet. When
                    they do, students will appear here and you will be able to
                    view their progress and assign grades.
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>Go to the Modules page to manage your modules</span>
                </div>
            </CardContent>
        </Card>
    );
}
