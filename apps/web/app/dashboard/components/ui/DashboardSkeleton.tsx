"use client";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

/**
 * ContentOnlySkeleton - A skeleton loader for the content area only
 * Use this when you already have a sidebar and just need to show loading state for content
 */
export function ContentOnlySkeleton() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between">
                <div className="space-y-2">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="h-9 w-24" />
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-6 border rounded-lg">
                        <div className="flex justify-between">
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-8 w-16" />
                            </div>
                            <Skeleton className="h-8 w-8 rounded-full" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Card */}
            <div className="p-6 border rounded-lg space-y-4">
                <Skeleton className="h-6 w-32" />
                <div className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="flex justify-between p-3 border rounded"
                    >
                        <div className="space-y-2">
                            <Skeleton className="h-5 w-32" />
                            <Skeleton className="h-4 w-16" />
                        </div>
                        <Skeleton className="h-8 w-16" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function DashboardSkeleton() {
    return (
        <SidebarProvider>
            <Sidebar collapsible="icon">
                <SidebarHeader>
                    <Skeleton className="h-7 w-32" />
                </SidebarHeader>

                <SidebarContent>
                    {[1, 2, 3].map((group) => (
                        <SidebarGroup key={group}>
                            <SidebarGroupLabel>
                                <Skeleton className="h-4 w-24 mb-2" />
                            </SidebarGroupLabel>
                            <SidebarMenu>
                                {[1, 2].map((item) => (
                                    <SidebarMenuSkeleton key={item} showIcon />
                                ))}
                            </SidebarMenu>
                        </SidebarGroup>
                    ))}
                </SidebarContent>

                <SidebarFooter>
                    <Separator />
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg" disabled>
                                <Skeleton className="h-8 w-8" />
                                <div className="flex-1 space-y-1">
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-3 w-20" />
                                </div>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>

            <SidebarInset>
                <header className="flex h-16 items-center gap-2 border-b px-4">
                    <Skeleton className="h-8 w-8" />
                    <Separator orientation="vertical" className="h-4" />
                    <Skeleton className="h-6 w-24" />
                </header>
                <div className="flex-1 p-4">
                    <div className="space-y-6">
                        {/* Header */}
                        <div className="flex justify-between">
                            <div className="space-y-2">
                                <Skeleton className="h-8 w-48" />
                                <Skeleton className="h-4 w-32" />
                            </div>
                            <Skeleton className="h-9 w-24" />
                        </div>

                        {/* Stats Cards */}
                        <div className="grid gap-4 md:grid-cols-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="p-6 border rounded-lg">
                                    <div className="flex justify-between">
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-20" />
                                            <Skeleton className="h-8 w-16" />
                                        </div>
                                        <Skeleton className="h-8 w-8 rounded-full" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Content Card */}
                        <div className="p-6 border rounded-lg space-y-4">
                            <Skeleton className="h-6 w-32" />
                            <div className="space-y-2">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                            {[1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className="flex justify-between p-3 border rounded"
                                >
                                    <div className="space-y-2">
                                        <Skeleton className="h-5 w-32" />
                                        <Skeleton className="h-4 w-16" />
                                    </div>
                                    <Skeleton className="h-8 w-16" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}

export default DashboardSkeleton;
