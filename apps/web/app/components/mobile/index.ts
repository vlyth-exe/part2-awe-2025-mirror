/**
 * Mobile Components Module
 *
 * This module provides reusable mobile bottom sheet components and utilities
 * for consistent mobile UI patterns across the dashboard.
 *
 * @example
 * ```tsx
 * import { MobileBottomSheet, useMobileBottomSheet } from '@/components/mobile';
 *
 * function MyComponent() {
 *   const [isOpen, setIsOpen] = useState(false);
 *   return (
 *     <MobileBottomSheet
 *       isOpen={isOpen}
 *       onClose={() => setIsOpen(false)}
 *       title="My Sheet"
 *     >
 *       <p>Content goes here</p>
 *     </MobileBottomSheet>
 *   );
 * }
 * ```
 */

// Hook
export { useMobileBottomSheet, calculateSheetTransform } from './useMobileBottomSheet';
export type {
    UseMobileBottomSheetReturn,
    UseMobileBottomSheetOptions,
} from './useMobileBottomSheet';
export {
    MOBILE_BREAKPOINT,
    DRAG_THRESHOLD,
    BACKDROP_FADE_DISTANCE,
} from './useMobileBottomSheet';

// Components
export { MobileBottomSheet, MobileFilterBottomSheet, MobileFormBottomSheet } from './MobileBottomSheet';
export type {
    MobileBottomSheetProps,
    MobileFilterBottomSheetProps,
    MobileFormBottomSheetProps,
} from './MobileBottomSheet';
