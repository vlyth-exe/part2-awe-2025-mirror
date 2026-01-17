import type { Activity, ActivityType } from './activity';

/**
 * Configuration for activity display
 */
export interface ActivityConfig {
    icon: React.ComponentType<{ className?: string }>;
    variant: "default" | "secondary" | "destructive" | "outline";
    label: string;
}

/**
 * Props for individual activity item component
 */
export interface ActivityItemProps {
    activity: Activity;
    config: ActivityConfig;
    style?: React.CSSProperties;
}

/**
 * Props for virtual list component
 */
export interface VirtualListProps<T> {
    items: T[];
    itemHeight: number;
    containerHeight: number;
    renderItem: (
        item: T,
        index: number,
        style: React.CSSProperties,
    ) => React.ReactNode;
}

/**
 * Props for search component
 */
export interface SearchProps {
    value: string;
    onChange: (value: string) => void;
    onClear: () => void;
    placeholder?: string;
}

/**
 * Props for desktop filters component
 */
export interface FiltersProps {
    selectedTypes: ActivityType[];
    onToggleType: (type: ActivityType) => void;
    onClear: () => void;
    hasActiveFilters: boolean;
}

/**
 * Props for mobile filter sheet component
 */
export interface MobileFilterSheetProps {
    isOpen: boolean;
    onClose: () => void;
    selectedTypes: ActivityType[];
    onToggleType: (type: ActivityType) => void;
    onClear: () => void;
}
