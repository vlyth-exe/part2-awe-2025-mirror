"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// Constants for touch gesture behavior
const MOBILE_BREAKPOINT = 640;
const DRAG_THRESHOLD = 150;
const BACKDROP_FADE_DISTANCE = 300;

/**
 * Return type for useAddUserSheet hook
 */
interface UseAddUserSheetReturn {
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
 * Hook for managing mobile add user sheet state and behavior
 * Handles mobile detection, keyboard awareness, and touch gesture support
 *
 * @param isOpen - Whether the sheet is currently open
 * @returns Mobile state, touch handlers, and keyboard height
 */
export function useAddUserSheet(isOpen: boolean): UseAddUserSheetReturn {
    const [isMobile, setIsMobile] = useState(false);
    const [touchStart, setTouchStart] = useState(0);
    const [touchCurrent, setTouchCurrent] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    const sheetRef = useRef<HTMLDivElement>(null);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Prevent body scroll when sheet is open (mobile only)
    useEffect(() => {
        if (!isMobile) return;

        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen, isMobile]);

    // Track keyboard height to adjust sheet position
    useEffect(() => {
        if (!isOpen || !isMobile) return;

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
    }, [isOpen, isMobile]);

    // Touch gesture handlers for drag-to-dismiss
    const handleTouchStart = useCallback((e: React.TouchEvent) => {
        setTouchStart(e.touches[0].clientY);
        setTouchCurrent(e.touches[0].clientY);
        setIsDragging(true);
    }, []);

    const handleTouchMove = useCallback(
        (e: React.TouchEvent) => {
            if (!isDragging) return;
            e.preventDefault();
            const currentY = e.touches[0].clientY;
            setTouchCurrent(currentY);

            // Only allow dragging downward
            if (currentY < touchStart) {
                setTouchCurrent(touchStart);
            }
        },
        [isDragging, touchStart],
    );

    const handleTouchEnd = useCallback(() => {
        if (!isDragging) return false;
        setIsDragging(false);

        const dragDistance = touchCurrent - touchStart;

        // Dismiss if dragged past threshold
        if (dragDistance > DRAG_THRESHOLD) {
            // Reset position before closing
            setTouchStart(0);
            setTouchCurrent(0);
            return true; // Indicate dismiss
        }

        // Reset position
        setTouchStart(0);
        setTouchCurrent(0);
        return false; // Indicate no dismiss
    }, [isDragging, touchStart, touchCurrent]);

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

export { MOBILE_BREAKPOINT, DRAG_THRESHOLD, BACKDROP_FADE_DISTANCE };
