"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    CheckCircle,
    AlertCircle,
    Users,
    Filter,
    UserPlus,
} from "lucide-react";
import { ContentOnlySkeleton } from "../../../components/ui/DashboardSkeleton";
import { deleteUser } from "@/lib/auth";
import type { User as UserType } from "@/lib/auth";
import { useAuth } from "@/hooks/useAuth";
import { useUsers } from "../../../features/users/hooks/useUsers";
import { useUserFilters } from "../../../features/users/hooks/useUserFilters";
import UserTable from "../../../features/users/components/UserTable";
import UserMobileList from "../../../features/users/components/UserMobileList";
import { UserSearch } from "../../../features/users/components/UserSearch";
import { UserFilters } from "../../../features/users/components/UserFilters";
import { UserMobileFilterSheet } from "../../../features/users/components/UserMobileFilterSheet";
import { AddUserSheet, MobileAddUserSheet } from "../../../features/add-user";
import {
    ChangeUserRoleSheet,
    MobileChangeUserRoleSheet,
} from "../../../features/change-user-role";

/**
 * Users Page Component
 * Main page component for users management
 * Handles overall state, user fetching, filtering, and responsive sheet display
 */
export default function UsersPage() {
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
    const [isDesktopSheetOpen, setIsDesktopSheetOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [deletingUserId, setDeletingUserId] = useState<number | null>(null);
    const [visibleCount, setVisibleCount] = useState(10);
    const [changingRoleUser, setChangingRoleUser] = useState<UserType | null>(
        null,
    );
    const [isMobileRoleSheetOpen, setIsMobileRoleSheetOpen] = useState(false);
    const [isDesktopRoleSheetOpen, setIsDesktopRoleSheetOpen] = useState(false);

    const { user: currentUser } = useAuth();

    const { users, loading, error: usersError, refetch } = useUsers();

    const {
        searchQuery,
        setSearchQuery,
        selectedRoles,
        selectedStatuses,
        filteredUsers,
        hasActiveFilters,
        handleToggleRole,
        handleToggleStatus,
        clearFilters,
    } = useUserFilters(users);

    const totalFilters = selectedRoles.length + selectedStatuses.length;

    const handleDeleteUser = async (userId: number) => {
        setDeletingUserId(userId);
        try {
            await deleteUser(userId);
            await refetch();
            setSuccessMessage("User deleted successfully!");
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete user",
            );
        } finally {
            setDeletingUserId(null);
        }
    };

    const handleChangeRole = (user: UserType) => {
        setChangingRoleUser(user);
        // Only open the appropriate sheet based on screen size
        const isMobile = window.innerWidth < 640; // sm breakpoint is 640px
        if (isMobile) {
            setIsMobileRoleSheetOpen(true);
        } else {
            setIsDesktopRoleSheetOpen(true);
        }
    };

    const handleCloseRoleSheets = () => {
        setChangingRoleUser(null);
        setIsMobileRoleSheetOpen(false);
        setIsDesktopRoleSheetOpen(false);
    };

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 10);
    };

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
                {usersError && (
                    <Alert className="mb-4" variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{usersError}</AlertDescription>
                    </Alert>
                )}

                {/* Header with Search and Filters */}
                <div className="space-y-4">
                    {/* Title and User Count */}
                    <div className="flex flex-row items-center justify-between gap-2">
                        <h2 className="text-2xl font-semibold">Users</h2>
                        <span className="text-xs text-slate-500 whitespace-nowrap">
                            {filteredUsers.length} of {users.length}
                        </span>
                    </div>

                    {/* Search and Filters - stacked on mobile, row on desktop */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        {/* Search Bar */}
                        <UserSearch
                            value={searchQuery}
                            onChange={setSearchQuery}
                            onClear={() => setSearchQuery("")}
                        />

                        {/* Filter Controls - Bottom sheet on mobile, dropdown on desktop */}
                        <div className="hidden sm:block">
                            <UserFilters
                                selectedRoles={selectedRoles}
                                selectedStatuses={selectedStatuses}
                                onToggleRole={handleToggleRole}
                                onToggleStatus={handleToggleStatus}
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

                        {/* Mobile Add User Button */}
                        <Button
                            onClick={() => setIsMobileSheetOpen(true)}
                            className="sm:hidden"
                        >
                            <UserPlus className="h-4 w-4 mr-2" />
                            Add User
                        </Button>

                        {/* Desktop Add User Button */}
                        <Button
                            onClick={() => setIsDesktopSheetOpen(true)}
                            className="hidden sm:flex"
                        >
                            <UserPlus className="h-4 w-4 mr-2" />
                            Add User
                        </Button>
                    </div>
                </div>

                {/* Users Table or Loading/Empty State */}
                {loading ? (
                    <ContentOnlySkeleton />
                ) : filteredUsers.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Users className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground text-lg">
                                {hasActiveFilters
                                    ? "No users match your filters"
                                    : "No users found"}
                            </p>
                            <p className="text-muted-foreground text-sm">
                                {hasActiveFilters
                                    ? "Try adjusting your search or filters"
                                    : "Wait for users to register"}
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        {/* Mobile Cards View */}
                        <UserMobileList
                            users={filteredUsers.slice(0, visibleCount)}
                            onDeleteUser={handleDeleteUser}
                            deletingUserId={deletingUserId}
                            onChangeRole={handleChangeRole}
                            currentUserId={currentUser?.id ?? null}
                        />

                        {/* Desktop Table View */}
                        <div className="hidden sm:block">
                            <UserTable
                                users={filteredUsers.slice(0, visibleCount)}
                                onDeleteUser={handleDeleteUser}
                                deletingUserId={deletingUserId}
                                onChangeRole={handleChangeRole}
                                currentUserId={currentUser?.id ?? null}
                            />
                        </div>

                        {/* Load More Button */}
                        {filteredUsers.length > visibleCount && (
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
            <UserMobileFilterSheet
                isOpen={showMobileFilters}
                onClose={() => setShowMobileFilters(false)}
                selectedRoles={selectedRoles}
                selectedStatuses={selectedStatuses}
                onToggleRole={handleToggleRole}
                onToggleStatus={handleToggleStatus}
                onClear={clearFilters}
            />

            {/* Add User Sheet - Mobile Bottom Sheet */}
            <MobileAddUserSheet
                isOpen={isMobileSheetOpen}
                onClose={() => setIsMobileSheetOpen(false)}
                onUserAdded={refetch}
            />

            {/* Add User Sheet - Desktop */}
            <div className="hidden sm:block">
                <AddUserSheet
                    isOpen={isDesktopSheetOpen}
                    onClose={() => setIsDesktopSheetOpen(false)}
                    onUserAdded={refetch}
                />
            </div>

            {/* Change User Role Sheet - Mobile Bottom Sheet */}
            <div className="sm:hidden">
                {changingRoleUser && (
                    <MobileChangeUserRoleSheet
                        isOpen={isMobileRoleSheetOpen}
                        onClose={handleCloseRoleSheets}
                        user={changingRoleUser}
                        onSuccess={refetch}
                    />
                )}
            </div>

            {/* Change User Role Sheet - Desktop */}
            <div className="hidden sm:block">
                {changingRoleUser && (
                    <ChangeUserRoleSheet
                        isOpen={isDesktopRoleSheetOpen}
                        onOpenChange={setIsDesktopRoleSheetOpen}
                        user={changingRoleUser}
                        onSuccess={refetch}
                    />
                )}
            </div>
        </div>
    );
}
