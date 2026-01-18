"use client";

import React, { useState, useRef, useCallback } from "react";
import type { Activity } from "../hooks/useRecentActivity";
import type { VirtualListProps } from "../types/common";

/**
 * Virtualized list component for performance optimization
 * Only renders visible items to handle large datasets efficiently
 * Memoized for performance
 */
const RecentActivityVirtualList = React.memo(
    ({
        items,
        itemHeight,
        containerHeight,
        renderItem,
    }: VirtualListProps<Activity>) => {
        const [scrollTop, setScrollTop] = useState(0);
        const containerRef = useRef<HTMLDivElement>(null);

        const totalHeight = items.length * itemHeight;
        const viewportStart = Math.floor(scrollTop / itemHeight);
        const viewportEnd = Math.min(
            viewportStart + Math.ceil(containerHeight / itemHeight) + 1,
            items.length,
        );

        const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
            setScrollTop(e.currentTarget.scrollTop);
        }, []);

        return (
            <div className="space-y-2">
                <div
                    ref={containerRef}
                    className="overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300/50 hover:scrollbar-thumb-slate-300/80 scrollbar-track-transparent"
                    style={{ height: `${containerHeight}px` }}
                    onScroll={handleScroll}
                >
                    <div
                        style={{
                            height: `${totalHeight}px`,
                            position: "relative",
                        }}
                    >
                        {items
                            .slice(viewportStart, viewportEnd)
                            .map((item, index) => {
                                const actualIndex = viewportStart + index;
                                const style: React.CSSProperties = {
                                    position: "absolute",
                                    top: `${actualIndex * itemHeight}px`,
                                    left: 0,
                                    right: 0,
                                };

                                return renderItem(item, actualIndex, style);
                            })}
                    </div>
                </div>
            </div>
        );
    },
);

RecentActivityVirtualList.displayName = "RecentActivityVirtualList";

export default RecentActivityVirtualList;
