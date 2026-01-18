"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Filter, ChevronDown, X } from "lucide-react";
import { USER_STATUS_LABELS, USER_ROLE_LABELS } from "../constants/userTypes";
import type { UserRoleType, UserStatusType } from "../constants/userTypes";

/**
 * Props for desktop filters component
 */
export interface UserFiltersProps {
    selectedRoles: UserRoleType[];
    selectedStatuses: UserStatusType[];
    onToggleRole: (role: UserRoleType) => void;
    onToggleStatus: (status: UserStatusType) => void;
    onClear: () => void;
    hasActiveFilters: boolean;
}

/**
 * Desktop dropdown menu for filtering users
 * Shows checkboxes for user role and account status
 * Includes clear filters option
 */
export function UserFilters({
    selectedRoles,
    selectedStatuses,
    onToggleRole,
    onToggleStatus,
    onClear,
    hasActiveFilters,
}: UserFiltersProps) {
    const totalFilters = selectedRoles.length + selectedStatuses.length;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className={
                        hasActiveFilters
                            ? "bg-primary/10 border-primary/20 w-auto justify-between"
                            : "w-full sm:w-auto justify-between"
                    }
                >
                    <div className="flex items-center">
                        <Filter className="h-4 w-4 mr-2 shrink-0" />
                        <span className="truncate">Filter</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge
                            variant={hasActiveFilters ? "default" : "secondary"}
                            className={
                                hasActiveFilters
                                    ? "h-5 px-1.5 text-xs shrink-0"
                                    : "h-5 px-1.5 text-xs opacity-50 shrink-0"
                            }
                        >
                            {totalFilters}
                        </Badge>
                        <ChevronDown className="h-4 w-4 shrink-0" />
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>User Role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(USER_ROLE_LABELS).map(([role, label]) => (
                    <DropdownMenuCheckboxItem
                        key={role}
                        checked={selectedRoles.includes(role as UserRoleType)}
                        onSelect={(e) => e.preventDefault()}
                        onCheckedChange={() => {
                            onToggleRole(role as UserRoleType);
                        }}
                    >
                        {label}
                    </DropdownMenuCheckboxItem>
                ))}

                <DropdownMenuLabel className="mt-2">Account Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(USER_STATUS_LABELS).map(([status, label]) => (
                    <DropdownMenuCheckboxItem
                        key={status}
                        checked={selectedStatuses.includes(status as UserStatusType)}
                        onSelect={(e) => e.preventDefault()}
                        onCheckedChange={() => {
                            onToggleStatus(status as UserStatusType);
                        }}
                    >
                        {label}
                    </DropdownMenuCheckboxItem>
                ))}

                {hasActiveFilters && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={onClear}
                            className="text-slate-600"
                        >
                            <X className="h-4 w-4 mr-2" />
                            Clear all filters
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
