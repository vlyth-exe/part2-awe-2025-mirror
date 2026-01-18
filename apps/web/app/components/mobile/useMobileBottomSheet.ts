"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// Constants for touch gesture behavior
export const MOBILE_BREAKPOINT = 640;
export const DRAG_THRESHOLD = 150;
export const BACKDROP_FADE_DISTANCE = 300;

/**
 * Return type for useMobileBottomSheet hook
 */
export interface UseMobileBottomSheetReturn {
    /** Whether current screen is mobile */
    isMobile: boolean;
    /** Starting Y position of touch gesture */
    touchStart: number;
    /** Current Y position of touch gesture */
    touchCurrent: number;
    /** Whether user is currently dragging the sheet */
    isDragging: boolean;
    /** Height of virtual keyboard (when open) */
    keyboardHeight: number;
    /** Ref to the sheet DOM element */
    sheetRef: React.RefObject<HTMLDivElement | null>;
    /** Handler for touch start */
    handleTouchStart: (e: React.TouchEvent) => void;
    /** Handler for touch move */
    handleTouchMove: (e: React.TouchEvent) => void;
    /** Handler for touch end - returns true if sheet should close */
    handleTouchEnd: () => boolean;
}

/**
 * Configuration options for the bottomsheet
 */
export interface UseMobileBottomSheetOptions {
    /** Custom mobile breakpoint in pixels (default: 640) */
    mobileBreakpoint?: number;
    /** Custom drag threshold in pixels (default: 150) */
    dragThreshold?: number;
    /** Custom backdrop fade distance in pixels (default: 300) */
    backdropFadeDistance?: number;
    /** Whether to enable keyboard awareness (default: true) */
    enableKeyboardAwareness?: boolean;
    /** Whether to enable drag-to-dismiss (default: true) */
    enableDragToDismiss?: boolean;
    /** Whether to prevent body scroll when open (default: true) */
    preventBodyScroll?: boolean;
}

/**
 * Reusable hook for managing mobile bottomsheet state and behavior
 * Handles mobile detection, keyboard awareness, and touch gesture support
 *
 * @param isOpen - Whether the sheet is currently open
 * @param options - Optional configuration for the bottomsheet behavior
 * @returns Mobile state, touch handlers, and keyboard height
 *
 * @example
 * // Basic usage
 * const { touchStart, touchCurrent, isDragging, keyboardHeight, sheetRef,
 *         handleTouchStart, handleTouchMove, handleTouchEnd } = useMobileBottomSheet(isOpen);
 *
 * // Use the returned values to control your bottom sheet UI
 * const translateY = Math.max(0, touchCurrent - touchStart);
 * const opacity = 1 - Math.min(1, translateY / BACKDROP_FADE_DISTANCE);
 *
 */
export function useMobileBottomSheet(
    isOpen: boolean,
    options: UseMobileBottomSheetOptions = {},
): UseMobileBottomSheetReturn {
    const {
        mobileBreakpoint = MOBILE_BREAKPOINT,
        dragThreshold = DRAG_THRESHOLD,
        enableKeyboardAwareness = true,
        enableDragToDismiss = true,
        preventBodyScroll = true,
    } = options;

    const [isMobile, setIsMobile] = useState(false);
    const [touchStart, setTouchStart] = useState(0);
    const [touchCurrent, setTouchCurrent] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    const sheetRef = useRef<HTMLDivElement>(null);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < mobileBreakpoint);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, [mobileBreakpoint]);

    // Prevent body scroll when sheet is open (mobile only)
    useEffect(() => {
        if (!isMobile || !preventBodyScroll) return;

        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen, isMobile, preventBodyScroll]);

    // Track keyboard height to adjust sheet position
    useEffect(() => {
        if (!isOpen || !isMobile || !enableKeyboardAwareness) return;

        const handleViewportResize = () => {
            const viewport = window.visualViewport;
            if (!viewport) return;

            // Calculate difference between available space and window height
            const keyboardOpenHeight = window.innerHeight - viewport.height;
            setKeyboardHeight(keyboardOpenHeight > 0 ? keyboardOpenHeight : 0);
        };

        // Visual Viewport API is more reliable for keyboard detection
        const viewport = window.visualViewport;
        if (viewport) {
            viewport.addEventListener("resize", handleViewportResize);
        }

        // Fallback: listen to window resize for visual changes
        window.addEventListener("resize", handleViewportResize);
        window.addEventListener("focusin", handleViewportResize);
        window.addEventListener("focusout", handleViewportResize);

        handleViewportResize();

        return () => {
            if (viewport) {
                viewport.removeEventListener("resize", handleViewportResize);
            }
            window.removeEventListener("resize", handleViewportResize);
            window.removeEventListener("focusin", handleViewportResize);
            window.removeEventListener("focusout", handleViewportResize);
        };
    }, [isOpen, isMobile, enableKeyboardAwareness]);

    // Touch gesture handlers for drag-to-dismiss
    const handleTouchStart = useCallback(
        (e: React.TouchEvent) => {
            if (!enableDragToDismiss) return;
            setTouchStart(e.touches[0].clientY);
            setTouchCurrent(e.touches[0].clientY);
            setIsDragging(true);
        },
        [enableDragToDismiss],
    );

    const handleTouchMove = useCallback(
        (e: React.TouchEvent) => {
            if (!isDragging || !enableDragToDismiss) return;
            e.preventDefault();
            const currentY = e.touches[0].clientY;
            setTouchCurrent(currentY);

            // Only allow dragging downward
            if (currentY < touchStart) {
                setTouchCurrent(touchStart);
            }
        },
        [isDragging, touchStart, enableDragToDismiss],
    );

    const handleTouchEnd = useCallback(() => {
        if (!isDragging || !enableDragToDismiss) return false;
        setIsDragging(false);

        const dragDistance = touchCurrent - touchStart;

        // Dismiss if dragged past threshold
        if (dragDistance > dragThreshold) {
            // Reset position before closing
            setTouchStart(0);
            setTouchCurrent(0);
            return true; // Indicate dismiss
        }

        // Reset position
        setTouchStart(0);
        setTouchCurrent(0);
        return false; // Indicate no dismiss
    }, [
        isDragging,
        touchStart,
        touchCurrent,
        dragThreshold,
        enableDragToDismiss,
    ]);

    return {
        isMobile,
        touchStart,
        touchCurrent,
        isDragging,
        keyboardHeight,
        sheetRef,
        handleTouchStart,
        handleTouchMove,
        handleTouchEnd,
    };
}

/**
 * Utility function to calculate transform and opacity values
 * based on touch gesture state
 *
 * @param touchStart - Starting Y position of touch gesture
 * @param touchCurrent - Current Y position of touch gesture
 * @param backdropFadeDistance - Distance over which backdrop fades (default: 300)
 * @returns Object with translateY and opacity values
 */
export function calculateSheetTransform(
    touchStart: number,
    touchCurrent: number,
    backdropFadeDistance: number = BACKDROP_FADE_DISTANCE,
): {
    translateY: number;
    opacity: number;
} {
    const translateY = Math.max(0, touchCurrent - touchStart);
    const opacity = 1 - Math.min(1, translateY / backdropFadeDistance);
    return { translateY, opacity };
}
