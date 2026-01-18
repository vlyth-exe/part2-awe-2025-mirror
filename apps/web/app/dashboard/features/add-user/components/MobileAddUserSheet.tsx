"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useMagicLink } from "@/hooks/useMagicLink";
import { USER_ROLE_LABELS, type UserRoleType } from "../constants/userRoles";
import {
    useAddUserSheet,
    BACKDROP_FADE_DISTANCE,
} from "../hooks/useAddUserSheet";

/**
 * Props for mobile add user sheet component
 */
export interface MobileAddUserSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** Callback to refresh the users list after adding a user */
    onUserAdded: () => void;
}

/**
 * Mobile bottom sheet component for adding users via magic link
 * Includes touch gesture support for drag-to-dismiss and keyboard awareness
 */
export function MobileAddUserSheet({
    isOpen,
    onClose,
    onUserAdded,
}: MobileAddUserSheetProps) {
    const [email, setEmail] = useState("");
    const [selectedRole, setSelectedRole] = useState<UserRoleType | null>(null);

    const { generate, loading, error, successMessage, generatedLink, reset } =
        useMagicLink();

    const {
        touchStart,
        touchCurrent,
        isDragging,
        keyboardHeight,
        sheetRef,
        handleTouchStart,
        handleTouchMove,
        handleTouchEnd,
    } = useAddUserSheet(isOpen);

    if (!isOpen) return null;

    const handleClose = () => {
        reset();
        setEmail("");
        setSelectedRole(null);
        onClose();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            return;
        }

        // Map role string to role ID
        // These IDs come from the database (UserRoleSeeder): admin=1, teacher=2, student=3, old_student=4
        const roleMapping: Record<UserRoleType, number> = {
            student: 3,
            teacher: 2,
            admin: 1,
            old_student: 4,
            none: 0,
        };

        const userRoleId = selectedRole ? roleMapping[selectedRole] : undefined;

        await generate(email, userRoleId);

        // Refresh the users list after successful link generation
        // The sheet will stay open so the admin can copy and send the link
        if (generatedLink || successMessage) {
            onUserAdded();
        }
    };

    const isFormValid = email.length > 0 && !loading;

    const translateY = Math.max(0, touchCurrent - touchStart);
    const opacity = 1 - Math.min(1, translateY / BACKDROP_FADE_DISTANCE);

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 sm:hidden"
                onClick={onClose}
                onTouchMove={(e) => e.preventDefault()}
                style={{ opacity }}
            />

            {/* Bottom Sheet */}
            <div
                ref={sheetRef}
                className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white dark:bg-slate-900 rounded-t-2xl shadow-2xl"
                style={{
                    transform: `translateY(${translateY}px)`,
                    transition:
                        isDragging || keyboardHeight > 0
                            ? "none"
                            : "transform 0.3s ease-out",
                    marginBottom:
                        keyboardHeight > 0 ? `${keyboardHeight}px` : "0px",
                }}
            >
                {/* Handle bar - only this area handles drag gestures */}
                <div
                    className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={() => {
                        const shouldClose = handleTouchEnd();
                        if (shouldClose) {
                            handleClose();
                        }
                    }}
                >
                    <div className="w-12 h-1.5 bg-muted rounded-full" />
                </div>

                {/* Header */}
                <div className="px-4 pb-3 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold">Add New User</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Generate a magic link to invite a new user
                    </p>
                </div>

                {/* Content */}
                <div className="px-4 py-4 max-h-[70vh] overflow-y-auto space-y-4">
                    {/* Success Alert */}
                    {successMessage && !generatedLink && (
                        <Alert className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
                            <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0" />
                            <AlertDescription className="text-green-800 dark:text-green-200">
                                {successMessage}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Error Alert */}
                    {error && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    {/* Generated Link Display */}
                    {generatedLink && (
                        <Alert className="bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800">
                            <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                            <AlertDescription className="space-y-4">
                                <div>
                                    <p className="text-blue-800 dark:text-blue-200 font-medium">
                                        Magic link generated successfully!
                                    </p>
                                    <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                                        Send this link to the user so they can
                                        set their password and complete
                                        registration.
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <div className="bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-800 rounded-md p-3 overflow-hidden">
                                        <code className="text-xs text-blue-800 dark:text-blue-200 break-all font-mono block">
                                            {generatedLink}
                                        </code>
                                    </div>
                                    <a
                                        href={`mailto:${email}?subject=Complete%20Your%20Account%20Setup&body=Hi%2C%0A%0APlease%20use%20the%20magic%20link%20below%20to%20set%20your%20password%20and%20complete%20your%20account%20setup%3A%0A%0A${encodeURIComponent(generatedLink)}%0A%0AThis%20link%20will%20expire%20in%2024%20hours.%0A%0AThanks!`}
                                        className="inline-flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 hover:underline font-medium"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                        Email link to {email}
                                    </a>
                                </div>
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Form */}
                    {!generatedLink && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Input */}
                            <div className="space-y-3">
                                <Label htmlFor="mobile-email">
                                    Email Address{" "}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="mobile-email"
                                    type="email"
                                    placeholder="user@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                    required
                                    autoComplete="off"
                                />
                                <p className="text-xs text-muted-foreground">
                                    This will be used to send the magic link
                                </p>
                            </div>

                            {/* Role Selection */}
                            <div className="space-y-3">
                                <Label htmlFor="mobile-role">
                                    User Role (Optional)
                                </Label>
                                <div className="grid grid-cols-2 gap-3">
                                    {Object.entries(USER_ROLE_LABELS)
                                        .filter(
                                            ([role]) =>
                                                role === "student" ||
                                                role === "teacher",
                                        )
                                        .map(([role, label]) => (
                                            <Button
                                                key={role}
                                                type="button"
                                                variant={
                                                    selectedRole === role
                                                        ? "default"
                                                        : "outline"
                                                }
                                                size="sm"
                                                onClick={() =>
                                                    setSelectedRole(
                                                        role as UserRoleType,
                                                    )
                                                }
                                                disabled={loading}
                                                className="w-full justify-start"
                                            >
                                                {label}
                                            </Button>
                                        ))}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Default: Student
                                </p>
                            </div>

                            {/* Selected Role Display */}
                            {selectedRole && (
                                <Alert className="bg-slate-50 border-slate-200 dark:bg-slate-900/20 dark:border-slate-800">
                                    <AlertDescription className="text-slate-700 dark:text-slate-300">
                                        Role: {USER_ROLE_LABELS[selectedRole]}
                                    </AlertDescription>
                                </Alert>
                            )}
                        </form>
                    )}
                </div>

                {/* Footer */}
                <div className="px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-700">
                    {!generatedLink ? (
                        <div className="space-y-2">
                            <Button
                                type="button"
                                onClick={handleSubmit}
                                disabled={!isFormValid}
                                className="w-full"
                                size="lg"
                            >
                                {loading ? "Generating..." : "Generate Link"}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleClose}
                                disabled={loading}
                                className="w-full"
                            >
                                Cancel
                            </Button>
                        </div>
                    ) : (
                        <Button
                            onClick={handleClose}
                            className="w-full"
                            size="lg"
                        >
                            Done
                        </Button>
                    )}
                </div>
            </div>
        </>
    );
}
