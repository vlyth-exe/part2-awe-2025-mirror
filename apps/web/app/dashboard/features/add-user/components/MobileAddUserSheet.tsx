"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useMagicLink } from "@/hooks/useMagicLink";
import { USER_ROLE_LABELS, type UserRoleType } from "../constants/userRoles";
import { MobileFormBottomSheet } from "@/components/mobile";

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
 * Uses MobileFormBottomSheet for consistent behavior with other mobile sheets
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

    const handleClose = () => {
        reset();
        setEmail("");
        setSelectedRole(null);
        onClose();
    };

    const handleSubmit = async () => {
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

    // Show "Done" button only after link is generated
    const showSubmitButton = !generatedLink;

    return (
        <MobileFormBottomSheet
            isOpen={isOpen}
            onClose={handleClose}
            title="Add New User"
            description="Generate a magic link to invite a new user"
            onSubmit={handleSubmit}
            isSubmitting={loading}
            submitButtonText={generatedLink ? "Done" : "Generate Link"}
            showCancelButton={showSubmitButton}
            cancelButtonText="Cancel"
            enableKeyboardAwareness
        >
            <div className="space-y-4">
                {/* Success Alert */}
                {successMessage && !generatedLink && (
                    <Alert className="bg-green-50 dark:bg-green-900/20">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0" />
                        <AlertDescription className="text-green-800 dark:text-green-200">
                            {successMessage}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Error Alert */}
                {error && (
                    <Alert variant="destructive" className="border-0">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {/* Generated Link Display */}
                {generatedLink && (
                    <Alert className="bg-blue-50 dark:bg-blue-900/20">
                        <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                        <AlertDescription className="space-y-4">
                            <div>
                                <p className="text-blue-800 dark:text-blue-200 font-medium">
                                    Magic link generated successfully!
                                </p>
                                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                                    Send this link to the user so they can set
                                    their password and complete registration.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="bg-white dark:bg-gray-800 rounded-md p-3 overflow-hidden">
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
                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="space-y-6"
                    >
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
                            <Alert className="bg-slate-50 dark:bg-slate-900/20">
                                <AlertDescription className="text-slate-700 dark:text-slate-300">
                                    Role: {USER_ROLE_LABELS[selectedRole]}
                                </AlertDescription>
                            </Alert>
                        )}
                    </form>
                )}
            </div>
        </MobileFormBottomSheet>
    );
}
