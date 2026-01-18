"use client";

import React from "react";
import { X, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    useMobileBottomSheet,
    calculateSheetTransform,
    BACKDROP_FADE_DISTANCE,
} from "./useMobileBottomSheet";

/**
 * Props for the MobileBottomSheet component
 */
export interface MobileBottomSheetProps {
    /** Whether the sheet is currently open */
    isOpen: boolean;
    /** Callback when sheet should close */
    onClose: () => void;
    /** Title displayed in the sheet header */
    title?: string;
    /** Optional description displayed below the title */
    description?: string;
    /** Main content of the sheet */
    children?: React.ReactNode;
    /** Custom header content (overrides title/description) */
    header?: React.ReactNode;
    /** Custom footer content */
    footer?: React.ReactNode;
    /** Whether to show the drag handle bar at the top (default: true) */
    showHandleBar?: boolean;
    /** Maximum height of the content area (default: "60vh") */
    maxHeight?: string;
    /** Whether the backdrop should be clickable to close (default: true) */
    closeOnBackdropClick?: boolean;
    /** Custom className for the sheet container */
    className?: string;
    /** Custom className for the content area */
    contentClassName?: string;
    /** Custom className for the header */
    headerClassName?: string;
    /** Custom className for the footer */
    footerClassName?: string;
    /** Whether to enable keyboard awareness (default: true) */
    enableKeyboardAwareness?: boolean;
    /** Whether to enable drag-to-dismiss (default: true) */
    enableDragToDismiss?: boolean;
}

/**
 * Reusable mobile bottom sheet component
 * Provides a consistent interface for all mobile bottom sheets in the dashboard
 * with built-in touch gesture support, keyboard awareness, and backdrop handling
 *
 * @example Basic usage
 * ```tsx
 * <MobileBottomSheet
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="My Sheet"
 * >
 *   <p>Sheet content goes here</p>
 * </MobileBottomSheet>
 * ```
 *
 * @example With custom header and footer
 * ```tsx
 * <MobileBottomSheet
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   header={<div>Custom Header</div>}
 *   footer={<button onClick={handleSave}>Save</button>}
 * >
 *   <p>Sheet content</p>
 * </MobileBottomSheet>
 * ```
 *
 * @example Filter sheet variant
 * ```tsx
 * <MobileBottomSheet
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Filter Items"
 *   footer={<Button onClick={onClose} className="w-full">Done</Button>}
 * >
 *   {filterOptions.map(option => (
 *     <label key={option.id}>
 *       <input type="checkbox" />
 *       {option.label}
 *     </label>
 *   ))}
 * </MobileBottomSheet>
 * ```
 */
export function MobileBottomSheet({
    isOpen,
    onClose,
    title,
    description,
    children,
    header,
    footer,
    showHandleBar = true,
    maxHeight = "60vh",
    closeOnBackdropClick = true,
    className,
    contentClassName,
    headerClassName,
    footerClassName,
    enableKeyboardAwareness = true,
    enableDragToDismiss = true,
}: MobileBottomSheetProps) {
    const {
        touchStart,
        touchCurrent,
        isDragging,
        keyboardHeight,
        sheetRef,
        handleTouchStart,
        handleTouchMove,
        handleTouchEnd,
    } = useMobileBottomSheet(isOpen, {
        enableKeyboardAwareness,
        enableDragToDismiss,
    });

    if (!isOpen) return null;

    const { translateY, opacity } = calculateSheetTransform(
        touchStart,
        touchCurrent,
        BACKDROP_FADE_DISTANCE,
    );

    const handleBackdropClick = () => {
        if (closeOnBackdropClick) {
            onClose();
        }
    };

    const handleTouchEndWithClose = () => {
        const shouldClose = handleTouchEnd();
        if (shouldClose) {
            onClose();
        }
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 sm:hidden"
                onClick={handleBackdropClick}
                onTouchMove={(e) => e.preventDefault()}
                style={{ opacity }}
            />

            {/* Bottom Sheet */}
            <div
                ref={sheetRef}
                className={cn(
                    "fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white dark:bg-slate-900 rounded-t-2xl shadow-2xl",
                    className,
                )}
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
                {showHandleBar && (
                    <div
                        className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEndWithClose}
                    >
                        <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full" />
                    </div>
                )}

                {/* Header */}
                {(header || title) && (
                    <div className={cn("px-4 pb-3", headerClassName)}>
                        {header ? (
                            header
                        ) : (
                            <>
                                <h3 className="text-lg font-semibold">
                                    {title}
                                </h3>
                                {description && (
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                        {description}
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                )}

                {/* Content */}
                {children && (
                    <div
                        className={cn(
                            "px-4 py-4 overflow-y-auto",
                            contentClassName,
                        )}
                        style={{ maxHeight }}
                    >
                        {children}
                    </div>
                )}

                {/* Footer */}
                {footer && (
                    <div className={cn("px-4 pb-4 pt-2", footerClassName)}>
                        {footer}
                    </div>
                )}
            </div>
        </>
    );
}

/**
 * Props for MobileFilterBottomSheet component
 */
export interface MobileFilterBottomSheetProps extends Omit<
    MobileBottomSheetProps,
    "description" | "header" | "footer" | "children"
> {
    /** Currently selected filter count */
    selectedCount?: number;
    /** Callback to clear all filters */
    onClear?: () => void;
    /** Filter content */
    children: React.ReactNode;
}

/**
 * Specialized mobile bottom sheet for filter UIs
 * Includes built-in header with title and clear button, and footer with done button
 *
 * @example
 * ```tsx
 * <MobileFilterBottomSheet
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Filter Users"
 *   selectedCount={selectedFilters.length}
 *   onClear={handleClear}
 * >
 *   {filterOptions.map(option => (
 *     <label key={option.id}>
 *       <input type="checkbox" />
 *       {option.label}
 *     </label>
 *   ))}
 * </MobileFilterBottomSheet>
 * ```
 */
export function MobileFilterBottomSheet({
    isOpen,
    onClose,
    title = "Filter Items",
    selectedCount = 0,
    onClear,
    children,
    className,
    contentClassName,
    ...props
}: MobileFilterBottomSheetProps) {
    return (
        <MobileBottomSheet
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            header={
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    {selectedCount > 0 && onClear && (
                        <button
                            onClick={onClear}
                            className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                            <X className="mr-1 h-4 w-4" />
                            Clear
                        </button>
                    )}
                </div>
            }
            footer={
                <Button
                    onClick={onClose}
                    className="w-full px-4 py-3 h-11 text-base font-medium shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                >
                    <Check className="mr-2 h-4 w-4" />
                    Done
                </Button>
            }
            className={className}
            contentClassName={contentClassName}
            {...props}
        >
            {children}
        </MobileBottomSheet>
    );
}

/**
 * Props for MobileFormBottomSheet component
 */
export interface MobileFormBottomSheetProps extends Omit<
    MobileBottomSheetProps,
    "header" | "footer"
> {
    /** Callback when form is submitted successfully */
    onSubmit?: () => void;
    /** Whether the form is currently submitting */
    isSubmitting?: boolean;
    /** Text for the submit button */
    submitButtonText?: string;
    /** Text for the cancel button */
    cancelButtonText?: string;
    /** Whether to show the cancel button */
    showCancelButton?: boolean;
}

/**
 * Specialized mobile bottom sheet for form UIs
 * Includes built-in footer with submit and cancel buttons
 *
 * @example
 * ```tsx
 * <MobileFormBottomSheet
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Add New Item"
 *   onSubmit={handleSubmit}
 *   isSubmitting={isSubmitting}
 * >
 *   <form onSubmit={handleSubmit}>
 *     <input type="text" />
 *     <button type="submit">Submit</button>
 *   </form>
 * </MobileFormBottomSheet>
 * ```
 */
export function MobileFormBottomSheet({
    isOpen,
    onClose,
    title,
    description,
    children,
    onSubmit,
    isSubmitting = false,
    submitButtonText = "Submit",
    cancelButtonText = "Cancel",
    showCancelButton = true,
    className,
    contentClassName,
    footerClassName,
    ...props
}: MobileFormBottomSheetProps) {
    return (
        <MobileBottomSheet
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            description={description}
            footer={
                <div className="flex gap-2">
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 h-11 text-base font-medium shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                        onClick={(e) => {
                            e.preventDefault();
                            if (onSubmit) {
                                onSubmit();
                            }
                        }}
                    >
                        {isSubmitting ? (
                            "Submitting..."
                        ) : (
                            <>
                                <Sparkles className="mr-2 h-4 w-4" />
                                {submitButtonText}
                            </>
                        )}
                    </Button>
                    {showCancelButton && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="h-11 px-6 text-base font-medium transition-all duration-200 hover:bg-muted hover:translate-y-px active:translate-y-0"
                        >
                            <>
                                <X className="mr-2 h-4 w-4" />
                                {cancelButtonText}
                            </>
                        </Button>
                    )}
                </div>
            }
            className={className}
            contentClassName={contentClassName}
            footerClassName={footerClassName}
            {...props}
        >
            {children}
        </MobileBottomSheet>
    );
}
