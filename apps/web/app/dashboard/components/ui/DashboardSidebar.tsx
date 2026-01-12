"use client";

import { User } from "@/lib/auth";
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
    SidebarRail,
} from "@/components/ui/sidebar";
import { LogOut, ChevronDown } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

export interface SidebarItem {
    id: string;
    label: string;
    icon: React.ElementType;
    badge?: string;
    disabled?: boolean;
}

export interface SidebarGroup {
    section: string;
    items: SidebarItem[];
}

export interface DashboardSidebarProps {
    user: User;
    currentSection: string;
    onSectionChange: (section: string) => void;
    title: string;
    groups: SidebarGroup[];
    userBadge?: {
        text: string;
        icon?: React.ElementType;
    };
}

export function DashboardSidebar({
    user,
    currentSection,
    onSectionChange,
    title,
    groups,
    userBadge,
}: DashboardSidebarProps) {
    const router = useRouter();

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarGroup>
                    <SidebarGroupLabel className={`truncate text-lg`}>
                        {title}
                    </SidebarGroupLabel>
                </SidebarGroup>
            </SidebarHeader>

            <SidebarContent>
                {groups.map((group) => (
                    <SidebarGroup key={group.section}>
                        <>
                            <SidebarGroupLabel>
                                {group.section}
                            </SidebarGroupLabel>
                        </>
                        <SidebarMenu>
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <SidebarMenuItem key={item.id}>
                                        <SidebarMenuButton
                                            onClick={() =>
                                                !item.disabled &&
                                                onSectionChange(item.id)
                                            }
                                            isActive={
                                                currentSection === item.id
                                            }
                                            tooltip={item.label}
                                            disabled={item.disabled}
                                            className={`data-[active=true]:text-primary`}
                                        >
                                            <Icon />
                                            <span>{item.label}</span>
                                            {item.badge && (
                                                <Badge variant="secondary">
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroup>
                ))}
            </SidebarContent>

            <SidebarFooter>
                <Separator />
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                asChild
                                className="group/dash-user-dropdown"
                            >
                                <SidebarMenuButton size="lg">
                                    <div
                                        className={`flex aspect-square size-8 items-center justify-center rounded-lg bg-linear-to-br from-primary to-secondary font-bold shadow-md`}
                                    >
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="grid flex-1 text-left text-sm leading-tight">
                                        <span
                                            className={`truncate font-semibold`}
                                        >
                                            {user.name}
                                        </span>
                                    </div>
                                    {userBadge && (
                                        <Badge variant="default">
                                            {userBadge.text}
                                        </Badge>
                                    )}
                                    <ChevronDown className="transition-transform group-data-[state=closed]/dash-user-dropdown:rotate-180" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                                side="bottom"
                                align="end"
                                sideOffset={4}
                            >
                                <DropdownMenuLabel>
                                    <div className="flex gap-2 text-left text-sm">
                                        <div
                                            className={`flex aspect-square size-8 items-center justify-center rounded-lg bg-linear-to-br from-primary to-secondary font-bold shadow-md`}
                                        >
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="grid flex-1 text-left text-sm leading-tight">
                                            <span className="truncate font-semibold">
                                                {user.name}
                                            </span>
                                            <span className="truncate text-xs text-muted-foreground">
                                                {user.email}
                                            </span>
                                        </div>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() => router.push("/auth/logout")}
                                >
                                    <LogOut />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
