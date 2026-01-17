"use client";

import { useState, useEffect, useCallback } from "react";
import { MOBILE_PAGE_SIZE } from "../constants";

/**
 * Custom hook for managing responsive behavior in Recent Activity component
 * Handles mobile detection, filter sheet state, and pagination
 *
 * @returns Object containing responsive state and handlers
 */
export function useResponsiveActivity(
    activitiesCardRef: React.RefObject<HTMLDivElement | null>,
) {
    const [isMobile, setIsMobile] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [mobileItemsToShow, setMobileItemsToShow] =
        useState(MOBILE_PAGE_SIZE);

    /**
     * Check if current viewport is mobile size
     */
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 640);
        };

        // Initial check
        checkMobile();

        // Listen for resize events
        window.addEventListener("resize", checkMobile);

        // Cleanup on unmount
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    /**
     * Scroll to top of activities card and reset pagination
     */
    const scrollToTop = useCallback(() => {
        // Reset pagination to initial state
        setMobileItemsToShow(MOBILE_PAGE_SIZE);

        // Scroll to the activities card
        if (activitiesCardRef.current) {
            activitiesCardRef.current.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    }, [activitiesCardRef]);

    return {
        isMobile,
        showMobileFilters,
        setShowMobileFilters,
        mobileItemsToShow,
        setMobileItemsToShow,
        scrollToTop,
        MOBILE_PAGE_SIZE,
    };
}
